"""Planeación de la demanda en Excel.

Lee las ventas y la ficha de productos, revisa los datos, corrige lo que se puede y arma un libro donde cada resultado es una
fórmula: clasificación ABC y XYZ, pronóstico, error, sesgo, inventario de seguridad y pedido sugerido.

    python planear.py                      libro en español
    python planear.py en                   libro en inglés
    python planear.py es carpeta salida    otra carpeta de entrada y otro archivo de salida

Solo necesita openpyxl. Los datos de ejemplo son de Andarela, una empresa ficticia: todo es inventado.
"""
import calendar
import csv
import datetime as dt
import pathlib
import re
import statistics
import sys

from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.chart.shapes import GraphicalProperties
from openpyxl.chart.text import RichText
from openpyxl.drawing.line import LineProperties
from openpyxl.drawing.text import CharacterProperties, Paragraph, ParagraphProperties
from openpyxl.formatting.rule import FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as col
from openpyxl.workbook.defined_name import DefinedName
from openpyxl.worksheet.datavalidation import DataValidation

AQUI = pathlib.Path(__file__).resolve().parent
UMBRAL = 5        # veces que un mes se aleja de sus vecinos, sin la temporada, para tratarlo como error de digitación
FUTURO = 6        # meses que se pronostican
PRUEBA = 12       # meses que se usan para medir el error


# ---------------------------------------------------------------- 1. Revisión de los datos

def siguiente(mes):
    a, m = map(int, mes.split('-'))
    return f'{a + m // 12}-{m % 12 + 1:02d}'


def dias(mes):
    return calendar.monthrange(*map(int, mes.split('-')))[1]


def revisar(carpeta):
    """Devuelve la ficha, los meses, la demanda de cada producto, las celdas corregidas y la lista de hallazgos."""
    ficha = {f['producto']: f for f in csv.DictReader(open(carpeta / 'productos.csv', encoding='utf-8'))}
    filas = list(csv.DictReader(open(carpeta / 'ventas.csv', encoding='utf-8')))
    hallazgos, ventas, sin = [], {}, {}

    def nota(tipo, producto, mes, antes, despues):
        hallazgos.append((tipo, producto, mes, antes, despues))

    for f in filas:
        codigo, mes, texto = f['producto'].strip().upper(), f['mes'].strip(), f['unidades'].strip()
        if codigo not in ficha:
            nota('sin_ficha', codigo, mes, texto, None)
            continue
        if codigo != f['producto']:
            nota('codigo', codigo, mes, repr(f['producto']).strip("'"), codigo)
        numero = re.fullmatch(r'(-?\d+)', texto)
        if not numero:
            numero = re.match(r'(-?\d+)', texto)
            nota('texto', codigo, mes, texto, int(numero.group(1)) if numero else None)
        if (codigo, mes) in ventas:
            nota('repetido', codigo, mes, texto, ventas[codigo, mes])
            continue
        ventas[codigo, mes] = int(numero.group(1)) if numero else None
        sin[codigo, mes] = int(f['dias_sin_inventario'])

    ultimo, mes = max(m for _, m in ventas), min(m for _, m in ventas)
    meses = [mes]
    while meses[-1] < ultimo:
        meses.append(siguiente(meses[-1]))

    # Con días sin inventario la venta queda corta: se lleva al mes completo, sin suponer más de cinco veces lo vendido.
    demanda, celdas = {}, {}
    for (c, m), v in ventas.items():
        falta = sin[c, m] / dias(m)
        demanda[c, m] = v
        if v and v > 0 and 0 < falta < 0.8:
            demanda[c, m] = round(v / (1 - falta))
            celdas[c, m] = 'agotado'

    # Temporada de cada línea, para no confundir diciembre con un error
    indice = {}
    for linea in {f['linea'] for f in ficha.values()}:
        por_mes = {k: [] for k in range(1, 13)}
        for m in meses:
            valores = [demanda[c, m] for c in ficha if ficha[c]['linea'] == linea and demanda.get((c, m))]
            por_mes[int(m[5:])].append(statistics.median(valores))
        medias = {k: statistics.mean(v) for k, v in por_mes.items()}
        total = statistics.mean(medias.values())
        indice[linea] = {k: v / total for k, v in medias.items()}

    def estimar(c, m):
        """Mediana de los cuatro meses vecinos, sin temporada, llevada a la temporada del mes."""
        i, s = meses.index(m), indice[ficha[c]['linea']]
        cerca = [demanda[c, x] / s[int(x[5:])] for x in meses[max(0, i - 2):i] + meses[i + 1:i + 3] if (demanda.get((c, x)) or 0) > 0]
        return statistics.median(cerca) * s[int(m[5:])] if len(cerca) > 1 else None

    for c in ficha:
        propios = [m for m in meses if (c, m) in ventas]
        if not propios:
            continue
        for m in meses[meses.index(propios[0]):]:
            v, e = demanda.get((c, m)), estimar(c, m)
            tipo = ('falta' if (c, m) not in ventas else 'negativo' if v is not None and v < 0 else
                    'atipico' if v and e and v > 30 and v / e > UMBRAL else 'texto' if v is None else None)
            if tipo:
                demanda[c, m] = max(0, round(e or 0))
                celdas[c, m] = tipo
                nota(tipo, c, m, ventas.get((c, m)), demanda[c, m])
    return ficha, meses, demanda, celdas, hallazgos, len(filas)


# ---------------------------------------------------------------- 2. Libro

AZUL, TINTA, GRIS, LINEA, CLARO, ENTRADA, AVISO = '3F5BC4', '1B2440', '5C6784', 'D9DEEA', 'EEF1FA', 'FFF6DC', 'FBE3C0'
F = lambda **k: Font(name='Calibri', **{'size': 11, 'color': TINTA, **k})
RELLENO = lambda c: PatternFill('solid', start_color=c, end_color=c)
RAYA = Border(bottom=Side('thin', color=LINEA))
INI = 6           # primera fila de productos en todas las hojas


class Libro:
    def __init__(self, idioma, carpeta):
        self.en = idioma == 'en'
        self.ficha, self.meses, self.demanda, self.celdas, self.hallazgos, self.leidas = revisar(carpeta)
        self.prod = list(self.ficha)
        self.n, self.M = len(self.prod), len(self.meses)
        self.fin = INI + self.n - 1
        self.wb = Workbook()
        t = self.t
        self.h = {k: t(*v) for k, v in dict(
            resumen=('Resumen', 'Summary'), pedido=('Pedido', 'Orders'), producto=('Producto', 'Product'), pron=('Pronóstico', 'Forecast'),
            exac=('Error', 'Accuracy'), clas=('Clasificación', 'Classes'), sup=('Supuestos', 'Assumptions'), datos=('Demanda', 'Demand'),
            temp=('Temporada', 'Seasonality'), prueba=('Prueba', 'Backtest'), rev=('Revisión', 'Data checks'), guia=('Guía', 'Guide')).items()}
        self.acc = [t('Pedir primero', 'Order first'), t('Pedir', 'Order'), t('Al día', 'On track'), t('Sobra inventario', 'Overstock'), t('No reponer', 'Do not reorder')]

        self.mes = '[$-409]mmm yy' if self.en else '[$-240A]mmm yy'   # el nombre del mes sale en el idioma del libro, no en el del equipo

    def t(self, es, en):
        return en if self.en else es

    # Referencias: hoja, rangos de productos y columnas de meses
    def ref(self, hoja, a, b=None):
        return f"'{self.h[hoja]}'!{a}" + (f':{b}' if b else '')

    def rango(self, hoja, c, d=None):
        return self.ref(hoja, f'${c}${INI}', f'${d or c}${self.fin}')

    def cm(self, m):
        """Columna del mes m en la hoja de demanda."""
        return col(11 + m)

    def fecha(self, m):
        a, k = map(int, self.meses[0].split('-'))
        return dt.date(a + (k - 1 + m) // 12, (k - 1 + m) % 12 + 1, 1)

    def hoja(self, clave, titulo, nota, anchos, congela=None, zoom=100):
        w = self.wb.create_sheet(self.h[clave])
        w.sheet_view.showGridLines = False
        w.sheet_view.zoomScale = zoom
        w['A1'], w['A2'] = titulo, nota
        w['A1'].font, w['A2'].font = F(size=16, bold=True), F(color=GRIS)
        w.row_dimensions[1].height = 26
        for i, a in enumerate(anchos, 1):
            w.column_dimensions[col(i)].width = a
        if congela:
            w.freeze_panes = congela
        w.page_setup.orientation, w.page_setup.fitToWidth, w.page_setup.fitToHeight = 'landscape', 1, 0
        w.sheet_properties.pageSetUpPr.fitToPage = True
        return w

    def cabeza(self, w, fila, c, textos, formato=None):
        for i, x in enumerate(textos):
            q = w.cell(fila, c + i, x)
            q.font, q.fill = F(bold=True, color='FFFFFF'), RELLENO(TINTA)
            numero = x in (self.t('Error', 'Error'), self.t('Vendido', 'Sold'), self.t('Demanda', 'Demand'), self.t('Valor', 'Value'))
            izquierda = x == self.t('Producto', 'Product') or i + c <= 2 and not numero
            q.alignment = Alignment(horizontal='left' if izquierda else 'center', vertical='center', wrap_text=True)
            if formato:
                q.number_format = formato

    def pon(self, w, fila, c, v, formato=None, fuerte=False, fondo=None, centro=False):
        q = w.cell(fila, c, v)
        q.font, q.border = F(bold=fuerte), RAYA
        if formato:
            q.number_format = formato
        if fondo:
            q.fill = RELLENO(fondo)
        if centro:
            q.alignment = Alignment(horizontal='center')
        return q

    def nombre(self, clave, celda):
        self.wb.defined_names[clave] = DefinedName(clave, attr_text=self.ref('sup', '$' + celda[0] + '$' + celda[1:]))

    # ---- Entradas
    def supuestos(self):
        t = self.t
        w = self.hoja('sup', t('Supuestos', 'Assumptions'), t('Cambia las celdas amarillas y todo el libro se recalcula.', 'Change the yellow cells and the whole workbook recalculates.'), [46, 16, 74])
        self.cabeza(w, 4, 1, [t('Supuesto', 'Assumption'), t('Valor', 'Value'), t('Para qué sirve', 'What it does')])
        metodos = [t('Mismo mes del año anterior', 'Same month last year'), t('Promedio de 3 meses', '3-month average'), t('Temporada de la línea', 'Line seasonality'), t('El mejor de cada producto', 'Best for each product')]
        medidas = [t('Error del pronóstico', 'Forecast error'), t('Variación de la demanda', 'Demand variation')]
        L = [('nivel_A', t('Nivel de servicio, clase A', 'Service level, class A'), .95, '0%', t('Probabilidad de no agotarse mientras llega el pedido.', 'Chance of not running out while the order arrives.')),
             ('nivel_B', t('Nivel de servicio, clase B', 'Service level, class B'), .90, '0%', ''), ('nivel_C', t('Nivel de servicio, clase C', 'Service level, class C'), .85, '0%', ''),
             ('revision', t('Días entre pedidos', 'Days between orders'), 30, '0', t('Cada cuánto se revisa el inventario y se pide.', 'How often stock is reviewed and orders are placed.')),
             ('corte_A', t('Clase A hasta', 'Class A up to'), .8, '0%', t('Participación acumulada en la venta de 12 meses.', 'Cumulative share of 12-month sales.')), ('corte_B', t('Clase B hasta', 'Class B up to'), .95, '0%', ''),
             ('corte_X', t('Clase X hasta', 'Class X up to'), .15, '0%', t('Por debajo de este valor el producto es fácil de pronosticar.', 'Below this value the product is easy to forecast.')), ('corte_Y', t('Clase Y hasta', 'Class Y up to'), .25, '0%', t('Por encima, es difícil (Z).', 'Above it, the product is hard to forecast (Z).')),
             ('medida', t('XYZ se mide con', 'XYZ is measured by'), medidas[0], None, t('El error dice si se puede pronosticar. La variación castiga a los productos de temporada aunque sean predecibles.', 'Error shows whether it can be forecast. Variation penalizes seasonal products even when they are predictable.')),
             ('metodo', t('Método de pronóstico', 'Forecasting method'), metodos[2], None, t('La hoja Error compara los cuatro.', 'The Accuracy sheet compares all four.')),
             ('exponente', t('Cómo crece la falla con el plazo', 'How the miss grows with lead time'), .65, '0.00', t('0,50 si la falla de un mes no se parece a la del siguiente. 1,00 si se repite igual. Con estos datos se midió 0,64.', '0.50 if one month\'s miss is unrelated to the next. 1.00 if it repeats in full. With this data it measured 0.64.'))]
        for i, (k, a, v, f, x) in enumerate(L, 5):
            self.pon(w, i, 1, a).alignment = Alignment(vertical='center')
            q = self.pon(w, i, 2, v, f, True, ENTRADA, True)
            q.font = F(bold=True, color='1F3FA8')
            q.alignment = Alignment(horizontal='center', vertical='center', wrap_text=True)
            self.pon(w, i, 3, x).alignment = Alignment(wrap_text=True, vertical='center')
            self.nombre(k, f'B{i}')
        w.row_dimensions[13].height = w.row_dimensions[14].height = w.row_dimensions[15].height = 32
        for i, x in enumerate(metodos, 5):
            w.cell(i, 6, x).font = F(color=GRIS)
        for i, x in enumerate(medidas, 5):
            w.cell(i, 7, x).font = F(color=GRIS)
        w.column_dimensions['F'].hidden = w.column_dimensions['G'].hidden = True
        for celda, r in (('B14', '$F$5:$F$8'), ('B13', '$G$5:$G$6')):
            v = DataValidation(type='list', formula1='=' + r, allow_blank=False)
            w.add_data_validation(v)
            v.add(celda)
        v = DataValidation(type='decimal', operator='between', formula1='0.5', formula2='0.999', showErrorMessage=True, error=t('Usa un valor entre 50 % y 99,9 %.', 'Use a value between 50% and 99.9%.'))
        w.add_data_validation(v)
        v.add('B5:B7')
        v = DataValidation(type='decimal', operator='between', formula1='0.5', formula2='1', showErrorMessage=True, error=t('Usa un valor entre 0,5 y 1.', 'Use a value between 0.5 and 1.'))
        w.add_data_validation(v)
        v.add('B15')
        self.metodos = metodos
        self.num_metodo = f"MATCH(metodo,{self.ref('sup', '$F$5', '$F$8')},0)"
        self.num_medida = f"MATCH(medida,{self.ref('sup', '$G$5', '$G$6')},0)"

    def datos(self):
        t = self.t
        w = self.hoja('datos', t('Demanda por producto y mes', 'Demand by product and month'), t('Unidades, después de la revisión. Las celdas de color se ajustaron: amarillo, meses con días sin inventario; naranja, errores corregidos.', 'Units, after the checks. Coloured cells were adjusted: yellow, months with days out of stock; orange, corrected errors.'),
                      [10, 34, 11, 11, 8, 11, 11, 11, 11, 3] + [8] * self.M, f'C{INI}')
        self.cabeza(w, 5, 1, [t('Código', 'Code'), t('Producto', 'Product'), t('Línea', 'Line'), t('Estado', 'Status'), t('Plazo, días', 'Lead time, days'), t('Precio', 'Price'), t('Costo', 'Cost'), t('Inventario', 'In stock'), t('En camino', 'On order'), ''])
        self.cabeza(w, 5, 11, [self.fecha(m) for m in range(self.M)], self.mes)
        w.row_dimensions[5].height = 32
        for i, c in enumerate(self.prod, INI):
            f = self.ficha[c]
            for j, v in enumerate([c, f[t('nombre', 'name')], self.linea(f['linea']), self.estado(f['estado']), int(f['plazo_dias']), int(f['precio']), int(f['costo']), int(f['inventario']), int(f['en_camino'])], 1):
                self.pon(w, i, j, v, '#,##0' if j > 5 else None)
            for m, k in enumerate(self.meses):
                if (c, k) in self.demanda:
                    e = self.celdas.get((c, k))
                    self.pon(w, i, 11 + m, self.demanda[c, k], '#,##0', fondo=None if not e else ENTRADA if e == 'agotado' else AVISO)
        w.auto_filter.ref = f'A5:I{self.fin}'

    LINEAS = {'Dormir': 'Sleep', 'Cargar': 'Carry', 'Cocinar': 'Cook', 'Iluminar': 'Light', 'Vestir': 'Wear'}
    ESTADOS = {'Vigente': 'Active', 'En salida': 'Phasing out', 'Nuevo': 'New'}

    def linea(self, x):
        return self.LINEAS.get(x, x) if self.en else x

    def estado(self, x):
        return self.ESTADOS.get(x, x) if self.en else x

    # ---- Cálculo
    def temporada(self):
        t, M = self.t, self.M
        lineas = [self.linea(x) for x in dict.fromkeys(f['linea'] for f in self.ficha.values())]
        k, self.nl = len(lineas), len(lineas)
        w = self.hoja('temp', t('Temporada de cada línea', 'Seasonality of each line'), t('Un índice de 1,20 significa un mes 20 % por encima del promedio de la línea.', 'An index of 1.20 means a month 20% above the line average.'), [3, 16] + [8.5] * M, 'C4')
        mes1 = self.fecha(0).month

        def bloque(fila, titulo, cab, formato, formula, ncol, f2='0.00'):
            w.cell(fila, 2, titulo).font = F(bold=True, color=AZUL)
            self.cabeza(w, fila + 1, 2, [t('Línea', 'Line')])
            self.cabeza(w, fila + 1, 3, cab, formato)
            for i, x in enumerate(lineas):
                self.pon(w, fila + 2 + i, 2, x, fuerte=True)
                for j in range(ncol):
                    self.pon(w, fila + 2 + i, 3 + j, formula(fila + 2 + i, i, j), f2, centro=True)
            return fila + 2
        self.f_tot = bloque(4, t('Unidades por mes', 'Units by month'), [self.fecha(m) for m in range(M)], self.mes, lambda r, i, m: f"=SUMIF({self.rango('datos', 'C')},$B{r},{self.rango('datos', self.cm(m))})", M, '#,##0')

        # Primero se saca el crecimiento. Si se deja, los meses recientes parecen de temporada alta y el pronóstico queda corto.
        def indice(desde):
            def f(r, i, j):   # j: enero = 0; la columna 13 es el crecimiento de un mes a otro
                fila, crece = self.f_tot + i, f'$O{r}'
                c = lambda m: f'{col(3 + m)}{fila}'
                if j == 12:
                    return f'=(SUM({c(desde + 12)}:{c(desde + 23)})/SUM({c(desde)}:{c(desde + 11)}))^(1/12)'
                q = [m for m in range(desde, desde + 24) if (mes1 - 1 + m) % 12 == j]
                todo = f'{c(desde)}:{c(desde + 23)}'
                return f'=({c(q[0])}/{crece}^{q[0] - desde}+{c(q[1])}/{crece}^{q[1] - desde})*12/SUMPRODUCT({todo}/{crece}^(COLUMN({todo})-{3 + desde}))'
            return f
        nombres = [dt.date(2026, m, 1) for m in range(1, 13)]
        crecimiento = t('Crece al mes', 'Growth')
        s = k + 4
        a = bloque(4 + s, t('Índice para la prueba: los 24 meses anteriores a ella', 'Index for the backtest: the 24 months before it'), nombres, self.mes[:-3], indice(M - PRUEBA - 24), 13)
        b = bloque(4 + 2 * s, t('Índice para el pronóstico: los últimos 24 meses', 'Index for the forecast: the latest 24 months'), nombres, self.mes[:-3], indice(M - 24), 13)
        for y in (a, b):
            self.cabeza(w, y - 1, 15, [crecimiento])
            for i in range(k):
                w.cell(y + i, 15).number_format = '0.0000'

        def factor(base, objetivo, seis):
            def f(r, i, j):
                o, x = objetivo(j), lambda m: f'{col(3 + (mes1 - 1 + m) % 12)}{base + i}'
                return f'={x(o)}/(' + '+'.join(f'{x(m)}/$O{base + i}^{o - m}' for m in seis(j)) + ')'
            return f
        self.f_prueba = bloque(4 + 3 * s, t('Factor de la prueba: índice del mes sobre los seis anteriores, con el crecimiento', 'Backtest factor: month index over the previous six, with growth'), [self.fecha(M - PRUEBA + j) for j in range(PRUEBA)], self.mes,
                               factor(a, lambda j: M - PRUEBA + j, lambda j: range(M - PRUEBA + j - 6, M - PRUEBA + j)), PRUEBA, '0.000')
        self.f_futuro = bloque(4 + 4 * s, t('Factor del pronóstico', 'Forecast factor'), [self.fecha(M + j) for j in range(FUTURO)], self.mes, factor(b, lambda j: M + j, lambda j: range(M - 6, M)), FUTURO, '0.000')

    def factor(self, fila, j, r):
        """Factor de temporada de la línea del producto de la fila r."""
        a, b = self.ref('temp', f'{col(3 + j)}${fila}', f'{col(3 + j)}${fila + self.nl - 1}'), self.ref('temp', f'$B${fila}', f'$B${fila + self.nl - 1}')
        return f'INDEX({a},MATCH($C{r},{b},0))'

    def prueba(self):
        t, M = self.t, self.M
        w = self.hoja('prueba', t('Prueba de los últimos 12 meses', 'Backtest over the latest 12 months'), t('Lo que cada método habría dicho un mes antes. Entran los productos con 27 meses seguidos de datos.', 'What each method would have said one month ahead. It covers products with 27 straight months of data.'), [10, 34, 11, 9] + [8] * (3 * PRUEBA), f'E{INI}')
        self.cabeza(w, 5, 1, [t('Código', 'Code'), t('Producto', 'Product'), t('Línea', 'Line'), t('Entra', 'Included')])
        for b in range(3):
            w.cell(4, 5 + b * PRUEBA, self.metodos[b]).font = F(bold=True, color=AZUL)
            self.cabeza(w, 5, 5 + b * PRUEBA, [self.fecha(M - PRUEBA + j) for j in range(PRUEBA)], self.mes)
        for r in range(INI, self.fin + 1):
            for j, c in enumerate('ABC', 1):
                self.pon(w, r, j, '=' + self.ref('datos', f'{c}{r}'))
            self.pon(w, r, 4, f"=IF(COUNT({self.ref('datos', f'{self.cm(M - 27)}{r}', f'{self.cm(M - 1)}{r}')})=27,1,0)", centro=True)
            for j in range(PRUEBA):
                m = M - PRUEBA + j
                d = lambda a, b=None: self.ref('datos', f'{self.cm(a)}{r}', None if b is None else f'{self.cm(b)}{r}')
                for b, f in enumerate((d(m - 12), f'AVERAGE({d(m - 3, m - 1)})', f'SUM({d(m - 6, m - 1)})*{self.factor(self.f_prueba, j, r)}')):
                    self.pon(w, r, 5 + b * PRUEBA + j, f'=IF($D{r}=1,{f},"")', '#,##0')

    def bloque_prueba(self, r, desde=0, hasta=PRUEBA - 1, fijo=False):
        """Los tres rangos de la prueba en la fila r (o en todos los productos)."""
        if fijo:
            return [self.ref('prueba', f'${col(5 + b * PRUEBA + desde)}${INI}', f'${col(5 + b * PRUEBA + hasta)}${self.fin}') for b in range(3)]
        return [self.ref('prueba', f'{col(5 + b * PRUEBA + desde)}{r}', f'{col(5 + b * PRUEBA + hasta)}{r}') for b in range(3)]

    def clasificacion(self):
        t, M = self.t, self.M
        w = self.hoja('clas', t('Clasificación y error de cada producto', 'Class and error of each product'), t('ABC: cuánto pesa en la venta. XYZ: qué tan fácil es de pronosticar.', 'ABC: how much it weighs in sales. XYZ: how easy it is to forecast.'),
                      [10, 34, 11, 11, 15, 12, 7, 7, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11], f'C{INI}')
        me = [t('Año anterior', 'Last year'), t('Promedio', 'Average'), t('Temporada', 'Seasonal')]
        self.cabeza(w, 5, 1, [t('Código', 'Code'), t('Producto', 'Product'), t('Línea', 'Line'), t('Unidades, 12 meses', 'Units, 12 months'), t('Venta, 12 meses', 'Sales, 12 months'), t('Acumulado', 'Cumulative'), 'ABC', 'XYZ', t('Error', 'Error'), t('Sesgo', 'Bias'), t('Variación', 'Variation'), t('Falla típica, unidades', 'Typical miss, units'), t('Método', 'Method')]
                    + [f'{x}, {y}' for y in (t('meses 1 a 6', 'months 1–6'), t('meses 7 a 12', 'months 7–12')) for x in me] + [t('Mejor en 1 a 6', 'Best in 1–6'), t('Venta, meses 7 a 12', 'Units, months 7–12'), t('Mejor de cada producto', 'Best for each product')])
        w.row_dimensions[5].height = 48
        w.cell(4, 14, t('Unidades de error', 'Units of error')).font = F(bold=True, color=AZUL)
        for r in range(INI, self.fin + 1):
            d = lambda a, b: self.ref('datos', f'{self.cm(a)}{r}', f'{self.cm(b)}{r}')
            ano, uno, dos = d(M - 12, M - 1), d(M - 12, M - 7), d(M - 6, M - 1)
            todo = f"CHOOSE(M{r},{','.join(self.bloque_prueba(r))})"
            si = lambda f, n='""': f"=IF({self.ref('prueba', f'$D{r}')}=1,{f},{n})"
            L = ['=' + self.ref('datos', f'{c}{r}') for c in 'ABC'] + [f'=SUM({ano})', f"=D{r}*{self.ref('datos', f'F{r}')}", f'=SUMIF($E${INI}:$E${self.fin},">="&E{r})/SUM($E${INI}:$E${self.fin})',
                 f'=IF(F{r}<=corte_A,"A",IF(F{r}<=corte_B,"B","C"))', si(f'IF(IF({self.num_medida}=1,I{r},K{r})<=corte_X,"X",IF(IF({self.num_medida}=1,I{r},K{r})<=corte_Y,"Y","Z"))', f'"{t("Nuevo", "New")}"'),
                 si(f'SUMPRODUCT(ABS({todo}-{ano}))/SUM({ano})'), si(f'(SUM({todo})-SUM({ano}))/SUM({ano})'), f'=IF(COUNT({ano})>2,STDEV({ano})/AVERAGE({ano}),"")',
                 si(f'SQRT(SUMXMY2({todo},{ano})/{PRUEBA})', f'IF(COUNT({ano})>2,STDEV({ano}),0)'), f"=IF({self.num_metodo}<4,{self.num_metodo},IF({self.ref('prueba', f'$D{r}')}=1,T{r},3))"]
            L += [si(f'SUMPRODUCT(ABS({x}-{uno}))') for x in self.bloque_prueba(r, 0, 5)] + [si(f'SUMPRODUCT(ABS({x}-{dos}))') for x in self.bloque_prueba(r, 6, 11)]
            L += [si(f'MATCH(MIN(N{r}:P{r}),N{r}:P{r},0)'), si(f'SUM({dos})'), si(f'CHOOSE(T{r},Q{r},R{r},S{r})')]
            form = [None, None, None, '#,##0', '$ #,##0', '0%', None, None, '0%', '+0%;-0%;0%', '0%', '#,##0', '0'] + ['#,##0'] * 6 + ['0', '#,##0', '#,##0']
            for j, (v, f) in enumerate(zip(L, form), 1):
                self.pon(w, r, j, v, f, j in (7, 8), centro=j in (7, 8, 13, 20))
        w.auto_filter.ref = f'A5:V{self.fin}'

    def pronostico(self):
        t, M = self.t, self.M
        w = self.hoja('pron', t('Pronóstico de seis meses', 'Six-month forecast'), t('A la izquierda, lo que pasó en los últimos 12 meses. A la derecha, lo que se espera.', 'On the left, the latest 12 months. On the right, what is expected.'), [10, 34, 11] + [8] * 12 + [3] + [9] * FUTURO + [11, 3] + [8] * FUTURO, f'D{INI}')
        self.cabeza(w, 5, 1, [t('Código', 'Code'), t('Producto', 'Product'), t('Línea', 'Line')])
        self.cabeza(w, 5, 4, [self.fecha(M - 12 + j) for j in range(12)], self.mes)
        self.cabeza(w, 5, 17, [self.fecha(M + j) for j in range(FUTURO)], self.mes)
        self.cabeza(w, 5, 17 + FUTURO, ['Total'])
        c0 = 19 + FUTURO      # parte de cada mes que hay que cubrir
        self.cabeza(w, 5, c0, [self.fecha(M + j) for j in range(FUTURO)], self.mes)
        w.cell(4, 4, t('Demanda', 'Demand')).font = w.cell(4, 17, t('Pronóstico', 'Forecast')).font = w.cell(4, c0, t('Parte del mes que cubre el pedido', 'Share of the month the order covers')).font = F(bold=True, color=AZUL)
        dd = [calendar.monthrange(self.fecha(M + j).year, self.fecha(M + j).month)[1] for j in range(FUTURO)]
        for r in range(INI, self.fin + 1):
            for j, c in enumerate('ABC', 1):
                self.pon(w, r, j, '=' + self.ref('datos', f'{c}{r}'))
            d = lambda a, b=None: self.ref('datos', f'{self.cm(a)}{r}', None if b is None else f'{self.cm(b)}{r}')
            for j in range(12):
                q = d(M - 12 + j)
                self.pon(w, r, 4 + j, f'=IF({q}="","",{q})', '#,##0')
            for j in range(FUTURO):
                prom = f'AVERAGE({d(M - 3, M - 1)})'
                self.pon(w, r, 17 + j, f"=CHOOSE({self.ref('clas', f'$M{r}')},IF({d(M - 12 + j)}=\"\",{prom},{d(M - 12 + j)}),{prom},AVERAGE({d(M - 6, M - 1)})*6*{self.factor(self.f_futuro, j, r)})", '#,##0', fondo=CLARO)
                self.pon(w, r, c0 + j, f"=MAX(0,MIN(1,({self.ref('datos', f'$E{r}')}+revision-{sum(dd[:j])})/{dd[j]}))", '0%')
            self.pon(w, r, 17 + FUTURO, f'=SUM({col(17)}{r}:{col(16 + FUTURO)}{r})', '#,##0', True)
        self.c_cubre = c0

    def pedido(self):
        t = self.t
        w = self.hoja('pedido', t('Pedido sugerido', 'Suggested orders'), t('Lo que se espera vender mientras llega el pedido y hasta el siguiente, más una reserva, menos lo que hay y lo que viene en camino.', 'Expected sales while the order arrives and until the next one, plus a reserve, minus what is in stock and on order.'),
                      [10, 34, 7, 7, 12, 9, 13, 13, 13, 11, 11, 13, 15, 12, 20], f'C{INI}')
        self.cabeza(w, 5, 1, [t('Código', 'Code'), t('Producto', 'Product'), 'ABC', 'XYZ', t('Estado', 'Status'), t('Plazo, días', 'Lead time, days'), t('Demanda por cubrir', 'Demand to cover'), t('Inventario de seguridad', 'Safety stock'), t('Nivel objetivo', 'Target level'), t('Inventario', 'In stock'), t('En camino', 'On order'), t('Pedir', 'Order'), t('Valor del pedido', 'Order value'), t('Días cubiertos', 'Days covered'), t('Qué hacer', 'What to do')])
        w.row_dimensions[5].height = 50
        a, b = col(17), col(16 + FUTURO)
        for r in range(INI, self.fin + 1):
            d = lambda c: self.ref('datos', f'{c}{r}')
            sale = f'E{r}="{self.estado("En salida")}"'
            L = [f'={d("A")}', f'={d("B")}', '=' + self.ref('clas', f'G{r}'), '=' + self.ref('clas', f'H{r}'), f'={d("D")}', f'={d("E")}',
                 f"=SUMPRODUCT({self.ref('pron', f'{a}{r}', f'{b}{r}')},{self.ref('pron', f'{col(self.c_cubre)}{r}', f'{col(self.c_cubre + FUTURO - 1)}{r}')})",
                 f"=IF({sale},0,ROUNDUP(NORMSINV(CHOOSE(CODE(C{r})-64,nivel_A,nivel_B,nivel_C))*{self.ref('clas', f'L{r}')}*((F{r}+revision)/30)^exponente,0))", f'=ROUNDUP(G{r},0)+H{r}', f'={d("H")}', f'={d("I")}',
                 f'=IF({sale},0,MAX(0,I{r}-J{r}-K{r}))', f'=L{r}*{d("G")}', f'=IF(G{r}>0,(J{r}+K{r})/(G{r}/(F{r}+revision)),0)',
                 f'=IF({sale},"{self.acc[4]}",IF(N{r}<F{r},"{self.acc[0]}",IF(L{r}>0,"{self.acc[1]}",IF(J{r}+K{r}>1.5*I{r},"{self.acc[3]}","{self.acc[2]}"))))']
            for j, (v, f) in enumerate(zip(L, [None] * 5 + ['0'] + ['#,##0'] * 6 + ['$ #,##0', '#,##0', None]), 1):
                q = self.pon(w, r, j, v, f, j in (12, 15), CLARO if j == 12 else None, j in (3, 4))
                if j == 15:
                    q.alignment = Alignment(indent=1)
        x = f'O{INI}:O{self.fin}'
        for k, c in ((0, 'B3261E'), (3, '9A6200'), (4, GRIS)):
            w.conditional_formatting.add(x, FormulaRule(formula=[f'$O{INI}="{self.acc[k]}"'], font=Font(color=c, bold=True)))
        w.auto_filter.ref = f'A5:O{self.fin}'

    # ---- Resultados
    def exactitud(self):
        t, M = self.t, self.M
        w = self.hoja('exac', t('Qué tan bueno es el pronóstico', 'How good the forecast is'), t('Los cuatro métodos se califican con los últimos seis meses. El mejor de cada producto se elige con los seis anteriores, para no hacer trampa.', 'All four methods are graded on the latest six months. The best for each product is chosen on the six months before, so the grade is fair.'), [34] + [14] * 6)
        self.cabeza(w, 4, 1, [t('Método', 'Method'), t('Error', 'Error'), t('Sesgo', 'Bias')])
        real = f"SUM({self.rango('clas', 'U')})"
        seis = self.bloque_prueba(0, 6, 11, True)
        for i, x in enumerate(self.metodos):
            c = 'QRSV'[i]
            self.pon(w, 5 + i, 1, x)
            self.pon(w, 5 + i, 2, f"=SUM({self.rango('clas', c)})/{real}", '0.0%', centro=True)
            suma = f'SUM({seis[i]})' if i < 3 else f'SUM($P${INI}:$P${self.fin})'
            self.pon(w, 5 + i, 3, f'={suma}/{real}-1', '+0.0%;-0.0%', centro=True)
        # Pronóstico del método elegido por producto, para su sesgo (columna auxiliar)
        w.column_dimensions['P'].hidden = True
        for r in range(INI, self.fin + 1):
            w.cell(r, 16, f"=IF({self.ref('prueba', f'$D{r}')}=1,SUM(CHOOSE({self.ref('clas', f'T{r}')},{','.join(self.bloque_prueba(r, 6, 11))})),0)")
        w.conditional_formatting.add('A5:C8', FormulaRule(formula=['$B5=MIN($B$5:$B$8)'], font=Font(bold=True, color=AZUL), fill=RELLENO(CLARO)))
        w['A10'] = t('Error: unidades que faltaron o sobraron, sumadas, sobre lo vendido. Sesgo: si el método se queda corto (−) o se pasa (+).', 'Error: units over or under, added up, divided by units sold. Bias: whether the method runs short (−) or long (+).')
        w['A10'].font = F(color=GRIS)
        w['A10'].alignment = Alignment(wrap_text=True, vertical='top')
        w.merge_cells('A10:D10')
        w.row_dimensions[10].height = 48
        # Mes a mes, con el método vigente
        w['A12'] = t('Mes a mes, con el método elegido en Supuestos', 'Month by month, with the method chosen in Assumptions')
        w['A12'].font = F(bold=True, color=AZUL)
        self.cabeza(w, 13, 1, [t('Mes', 'Month'), t('Vendido', 'Sold'), t('Pronóstico', 'Forecast'), t('Diferencia', 'Difference')])
        todo = self.bloque_prueba(0, 0, 11, True)
        for j in range(PRUEBA + FUTURO):
            r, m = 14 + j, M - PRUEBA + j
            q = self.pon(w, r, 1, self.fecha(m), self.mes)
            q.alignment = Alignment(horizontal='left')
            if j < PRUEBA:
                self.pon(w, r, 2, f"=SUMPRODUCT({self.rango('prueba', 'D')},{self.rango('datos', self.cm(m))})", '#,##0', centro=True)
                pz = '+'.join(f"SUMIF({self.rango('clas', 'M')},{b + 1},{self.rango('prueba', col(5 + b * PRUEBA + j))})" for b in range(3))
                self.pon(w, r, 3, '=' + pz, '#,##0', centro=True)
                self.pon(w, r, 4, f'=C{r}/B{r}-1', '+0.0%;-0.0%', centro=True)
            else:
                self.pon(w, r, 2, None)
                self.pon(w, r, 3, f"=SUMPRODUCT({self.rango('prueba', 'D')},{self.rango('pron', col(17 + j - PRUEBA))})", '#,##0', centro=True)
                self.pon(w, r, 4, None)
        g = BarChart()
        g.type, g.style, g.legend, g.height, g.width, g.gapWidth = 'bar', 2, None, 6.2, 16, 60
        g.title = t('Error de cada método', 'Error of each method')
        g.add_data(Reference(w, min_col=2, min_row=5, max_row=8))
        g.set_categories(Reference(w, min_col=1, min_row=5, max_row=8))
        self.pinta(g, [AZUL], '0%')
        g.x_axis.scaling.orientation = 'maxMin'
        w.add_chart(g, 'F4')
        w.add_chart(self.linea_mes(w, 16, 8.2), 'F17')

    def linea_mes(self, w, ancho, alto):
        g = LineChart()
        g.height, g.width, g.style = alto, ancho, 2
        g.title = self.t('Unidades por mes, productos con historia completa', 'Units by month, products with a full history')
        g.add_data(Reference(w, min_col=2, max_col=3, min_row=13, max_row=13 + PRUEBA + FUTURO), titles_from_data=True)
        g.set_categories(Reference(w, min_col=1, min_row=14, max_row=13 + PRUEBA + FUTURO))
        self.pinta(g, [TINTA, AZUL], '#,##0')
        return g

    def pinta(self, g, colores, formato):
        """Título y leyenda fuera del dibujo, rejilla tenue y sin marco."""
        linea = isinstance(g, LineChart)
        letra = lambda n, c, b=False: RichText(p=[Paragraph(pPr=ParagraphProperties(defRPr=CharacterProperties(sz=n, b=b, solidFill=c)), endParaRPr=CharacterProperties(sz=n))])
        g.y_axis.number_format = formato
        g.y_axis.majorGridlines.spPr = GraphicalProperties(ln=LineProperties(solidFill=LINEA, w=6350))
        g.x_axis.delete = g.y_axis.delete = False
        g.x_axis.txPr, g.y_axis.txPr = letra(900, GRIS), letra(900, GRIS)
        g.x_axis.graphicalProperties = GraphicalProperties(ln=LineProperties(solidFill=LINEA, w=9525))
        g.y_axis.graphicalProperties = GraphicalProperties(ln=LineProperties(noFill=True))
        g.x_axis.majorTickMark = g.y_axis.majorTickMark = 'none'
        g.graphical_properties = GraphicalProperties(ln=LineProperties(noFill=True))
        g.roundedCorners = False
        g.title.overlay = False
        for p in g.title.tx.rich.p:
            p.pPr = ParagraphProperties(defRPr=CharacterProperties(sz=1100, b=True, solidFill=TINTA))
        if linea:
            g.legend.position, g.legend.overlay, g.legend.txPr = 't', False, letra(900, GRIS)
            g.x_axis.number_format, g.x_axis.tickLblSkip = self.mes, 2
        for s, c in zip(g.series, colores):
            if linea:
                s.graphicalProperties.line.solidFill, s.graphicalProperties.line.width, s.smooth = c, 28000, False
            else:
                s.graphicalProperties.solidFill = c

    def producto(self):
        t, M = self.t, self.M
        w = self.hoja('producto', t('Un producto', 'One product'), t('Elige un código en la celda amarilla.', 'Choose a code in the yellow cell.'), [24, 34, 14, 14, 4, 14, 14, 14, 14])
        self.pon(w, 4, 1, t('Código', 'Code'), fuerte=True)
        q = self.pon(w, 4, 2, self.prod[45], fuerte=True, fondo=ENTRADA)
        q.font = F(bold=True, color='1F3FA8', size=13)
        v = DataValidation(type='list', formula1='=' + self.rango('datos', 'A'), allow_blank=False)
        w.add_data_validation(v)
        v.add('B4')
        fila = f"MATCH($B$4,{self.rango('datos', 'A')},0)"
        trae = lambda hoja, c: f"=INDEX({self.rango(hoja, c)},{fila})"
        L = [(t('Producto', 'Product'), 'datos', 'B', None), (t('Línea', 'Line'), 'datos', 'C', None), (t('Clase ABC', 'ABC class'), 'clas', 'G', None), (t('Clase XYZ', 'XYZ class'), 'clas', 'H', None), (t('Error del pronóstico', 'Forecast error'), 'clas', 'I', '0%'), (t('Sesgo', 'Bias'), 'clas', 'J', '+0%;-0%;0%'),
             (t('Inventario de seguridad', 'Safety stock'), 'pedido', 'H', '#,##0'), (t('Inventario', 'In stock'), 'pedido', 'J', '#,##0'), (t('En camino', 'On order'), 'pedido', 'K', '#,##0'), (t('Pedir', 'Order'), 'pedido', 'L', '#,##0'), (t('Qué hacer', 'What to do'), 'pedido', 'O', None)]
        for i, (a, h, c, f) in enumerate(L, 5):
            self.pon(w, i, 1, a)
            self.pon(w, i, 2, trae(h, c), f, True).alignment = Alignment(horizontal='left')
        self.cabeza(w, 18, 1, [t('Mes', 'Month'), t('Demanda', 'Demand'), t('Pronóstico', 'Forecast')])
        for j in range(24 + FUTURO):
            r, m = 19 + j, M - 24 + j
            self.pon(w, r, 1, self.fecha(m), self.mes).alignment = Alignment(horizontal='left')
            if m < M:
                x = f"INDEX({self.rango('datos', self.cm(m))},{fila})"
                self.pon(w, r, 2, f'=IF({x}="",NA(),{x})', '#,##0', centro=True)
            if m >= M - 1:
                self.pon(w, r, 3, f'=B{r}' if m == M - 1 else trae('pron', col(17 + m - M)), '#,##0', centro=True)
        g = LineChart()
        g.height, g.width, g.style, g.title = 9.6, 21, 2, t('Demanda y pronóstico, unidades', 'Demand and forecast, units')
        g.add_data(Reference(w, min_col=2, max_col=3, min_row=18, max_row=18 + 24 + FUTURO), titles_from_data=True)
        g.set_categories(Reference(w, min_col=1, min_row=19, max_row=18 + 24 + FUTURO))
        self.pinta(g, [TINTA, AZUL], '#,##0')
        w.add_chart(g, 'D4')

    def resumen(self):
        t, M = self.t, self.M
        w = self.hoja('resumen', t('Planeación de la demanda', 'Demand planning'), t(f'Andarela, empresa ficticia. Datos sintéticos a noviembre de 2026.', 'Andarela, a fictional company. Synthetic data to November 2026.'), [3] + [15] * 6 + [17, 17, 15, 15])
        w['A1'].alignment = w['A2'].alignment = Alignment(indent=0)
        P, C = (lambda c: self.rango('pedido', c)), (lambda c: self.rango('clas', c))
        K = [(t('Pronóstico de diciembre', 'December forecast'), f"=SUM({self.rango('pron', col(17))})", '#,##0', t('unidades', 'units')),
             (t('Error', 'Error'), f"=INDEX({self.ref('exac', '$B$5', '$B$8')},{self.num_metodo})", '0.0%', f"=\"{t('Repetir el año anterior: ', 'Repeating last year: ')}\"&SUBSTITUTE(FIXED(100*{self.ref('exac', '$B$5')},1),\"{t('.', ',')}\",\"{t(',', '.')}\")&\"%\""),
             (t('Sesgo', 'Bias'), f"=INDEX({self.ref('exac', '$C$5', '$C$8')},{self.num_metodo})", '+0.0%;-0.0%', t('− se queda corto, + se pasa', '− runs short, + runs long')),
             (t('Pedido sugerido', 'Suggested order'), f"=SUM({P('M')})/1000000", '$ #,##0 "M"', f'=COUNTIF({P("L")},">0")&"{t(" productos", " products")}"'),
             (t('Reserva a costo', 'Reserve at cost'), f"=SUMPRODUCT({P('H')},{self.rango('datos', 'G')})/1000000", '$ #,##0 "M"', t('inventario de seguridad', 'safety stock'))]
        for i, (a, v, f, s) in enumerate(K):
            c = 2 + 2 * i
            for r, x, fu, h in ((4, a, F(color=GRIS), 20), (5, v, F(size=20, bold=True), 32), (6, s, F(color=GRIS, size=10), 18)):
                w.merge_cells(start_row=r, start_column=c, end_row=r, end_column=c + 1)
                q = w.cell(r, c, x)
                q.font, q.alignment = fu, Alignment(horizontal='left', vertical='center', indent=1)
                w.row_dimensions[r].height = h
                for k in (c, c + 1):
                    w.cell(r, k).fill = RELLENO(CLARO)
                    w.cell(r, k).border = Border(left=Side('thick', color='FFFFFF') if k == c else None)
            w.cell(5, c).number_format = f
        w['B8'] = t('Cuántos productos hay en cada clase', 'How many products are in each class')
        w['H8'] = t('Los diez pedidos de mayor valor', 'The ten largest orders by value')
        w['B8'].font = w['H8'].font = F(bold=True, color=AZUL)
        nuevo = t('Nuevo', 'New')
        self.cabeza(w, 9, 2, ['', t('X, fácil', 'X, easy'), t('Y, media', 'Y, medium'), t('Z, difícil', 'Z, hard'), nuevo])
        for i, a in enumerate('ABC'):
            self.pon(w, 10 + i, 2, a + [t(', mucha venta', ', high sales'), t(', media', ', medium'), t(', poca', ', low')][i], fuerte=True)
            for j, x in enumerate(['X', 'Y', 'Z', nuevo]):
                q = self.pon(w, 10 + i, 3 + j, f'=COUNTIFS({C("G")},"{a}",{C("H")},"{x}")', '0', centro=True)
        self.pon(w, 13, 2, t('Venta', 'Sales'), fuerte=True)
        for j, x in enumerate(['X', 'Y', 'Z', nuevo]):
            self.pon(w, 13, 3 + j, f'=SUMIF({C("H")},"{x}",{C("E")})/SUM({C("E")})', '0%', centro=True)
        w['B15'] = t('Qué hacer hoy', 'What to do today')
        w['B15'].font = F(bold=True, color=AZUL)
        for i, a in enumerate(self.acc):
            self.pon(w, 16 + i, 2, a)
            self.pon(w, 16 + i, 3, f'=COUNTIF({P("O")},B{16 + i})', '0', True, centro=True)
        self.cabeza(w, 9, 8, [t('Producto', 'Product'), '', t('Unidades', 'Units'), t('Valor', 'Value')])
        w.merge_cells('H9:I9')
        # Desempate por posición: dos pedidos del mismo valor no repiten el mismo producto
        for r in range(INI, self.fin + 1):
            w.cell(r + 100, 20, f"={self.ref('pedido', f'M{r}')}+ROW()/1000000")
        w.column_dimensions['T'].hidden = True
        aux = f'$T${INI + 100}:$T${self.fin + 100}'
        for i in range(10):
            r = 10 + i
            f = f'MATCH(LARGE({aux},{i + 1}),{aux},0)'
            w.merge_cells(start_row=r, start_column=8, end_row=r, end_column=9)
            self.pon(w, r, 8, f"=INDEX({P('B')},{f})")
            self.pon(w, r, 9, None)
            self.pon(w, r, 10, f"=INDEX({P('L')},{f})", '#,##0', centro=True)
            self.pon(w, r, 11, f"=INDEX({P('M')},{f})", '$ #,##0', centro=True)
        w.add_chart(self.linea_mes(self.wb[self.h['exac']], 29.5, 8), 'B23')
        w.print_area = 'A1:K39'
        w.page_setup.fitToHeight = 1

    def revision(self):
        t = self.t
        nombres = {'codigo': (t('Código con espacios o minúsculas', 'Code with spaces or lower case'), t('Se escribe igual que en la ficha', 'Written as in the product list')), 'texto': (t('Texto en una columna de números', 'Text in a number column'), t('Se toma el número', 'The number is kept')),
                   'repetido': (t('Fila repetida', 'Duplicate row'), t('Se cuenta una sola vez', 'Counted once')), 'sin_ficha': (t('Producto que no está en la ficha', 'Product missing from the list'), t('Se deja por fuera y se avisa', 'Left out and reported')), 'negativo': (t('Venta negativa', 'Negative sales'), t('Se estima con los meses vecinos', 'Estimated from nearby months')),
                   'falta': (t('Mes sin dato', 'Missing month'), t('Se estima con los meses vecinos', 'Estimated from nearby months')), 'atipico': (t(f'Valor más de {UMBRAL} veces lo esperado', f'Value over {UMBRAL} times what is expected'), t('Se estima con los meses vecinos', 'Estimated from nearby months'))}
        agotados = sum(v == 'agotado' for v in self.celdas.values())
        w = self.hoja('rev', t('Revisión de los datos', 'Data checks'), t(f'Se leyeron {self.leidas:,} filas.'.replace(',', '.') + f' Se encontraron {len(self.hallazgos)} errores y {agotados:,} meses con días sin inventario.'.replace(',', '.'), f'{self.leidas:,} rows were read. The routine found {len(self.hallazgos)} errors and {agotados:,} months with days out of stock.'), [44, 12, 11, 14, 14, 40], 'A5')
        self.cabeza(w, 4, 1, [t('Qué se encontró', 'What was found'), t('Producto', 'Product'), t('Mes', 'Month'), t('Decía', 'It said'), t('Quedó', 'Now'), t('Qué se hizo', 'What was done')])
        for i, (k, c, m, a, b) in enumerate(sorted(self.hallazgos), 5):
            for j, v in enumerate([nombres[k][0], c, dt.date(*map(int, m.split('-')), 1), '' if a is None else a, '' if b is None else b, nombres[k][1]], 1):
                q = self.pon(w, i, j, v, self.mes if j == 3 else '@' if j == 4 else '#,##0' if j == 5 else None, centro=j in (3, 4, 5))
        r = 6 + len(self.hallazgos)
        self.pon(w, r, 1, t('Meses con días sin inventario', 'Months with days out of stock'), fuerte=True)
        self.pon(w, r, 4, agotados, '#,##0', True, centro=True)
        self.pon(w, r, 6, t('La venta se lleva al mes completo', 'Sales are scaled to the full month'))

    def guia(self):
        t = self.t
        w = self.hoja('guia', t('Guía', 'Guide'), t('Qué hay en cada hoja y qué no resuelve el libro.', 'What each sheet holds and what the workbook does not solve.'), [18, 110])
        L = [('resumen', 'Lo que hay que saber este mes: pronóstico, error, pedido y clases.', 'What you need this month: forecast, error, orders and classes.'), ('pedido', 'Cuánto pedir de cada producto y por cuál empezar.', 'How much to order of each product and where to start.'), ('producto', 'La historia y el pronóstico de un producto.', 'History and forecast of one product.'),
             ('pron', 'Los próximos seis meses de cada producto.', 'The next six months of each product.'), ('exac', 'Cuánto fallaron los cuatro métodos.', 'How far off the four methods were.'), ('clas', 'Las clases ABC y XYZ, con el error de cada producto.', 'ABC and XYZ classes, with the error of each product.'), ('sup', 'Lo único que se cambia a mano.', 'The only sheet you edit by hand.'),
             ('datos', 'La demanda mensual después de la revisión.', 'Monthly demand after the checks.'), ('temp', 'Qué meses venden más en cada línea.', 'Which months sell more in each line.'), ('prueba', 'Lo que habría dicho cada método en los últimos 12 meses.', 'What each method would have said over the latest 12 months.'), ('rev', 'Los errores que encontró la rutina y qué hizo con cada uno.', 'The errors the routine found and what it did with each one.')]
        self.cabeza(w, 4, 1, [t('Hoja', 'Sheet'), t('Para qué sirve', 'What it is for')])
        for i, (k, es, en) in enumerate(L, 5):
            q = self.pon(w, i, 1, self.h[k], fuerte=True)
            q.hyperlink = f"#'{self.h[k]}'!A1"
            q.font = F(bold=True, color=AZUL, underline='single')
            self.pon(w, i, 2, t(es, en))
        X = [(t('Pronóstico', 'Forecast'), t('Temporada de la línea: promedio de los últimos seis meses, llevado a la temporada y al crecimiento de cada mes. Los dos se calculan con toda la línea porque un solo producto vende poco y su patrón es ruidoso.', 'Line seasonality: average of the latest six months, scaled to the season and growth of each month. Both come from the whole line because a single product sells little and its pattern is noisy.')),
             (t('Reserva', 'Reserve'), t('Inventario de seguridad = Z del nivel de servicio × falla típica de un mes × ((plazo + días entre pedidos) ÷ 30) elevado a 0,65. La fórmula de libro usa raíz (0,50), pero aquí la falla de un mes se parece a la del siguiente.', 'Safety stock = Z of the service level × typical one-month miss × ((lead time + days between orders) ÷ 30) to the power of 0.65. The textbook uses a square root (0.50), but here one month\'s miss resembles the next.')),
             (t('Límites', 'Limits'), t('El nivel de servicio es una meta, no una garantía. No incluye promociones futuras, cantidades mínimas del proveedor ni cambios de precio.', 'The service level is a target, not a guarantee. It does not include future promotions, supplier minimums or price changes.')),
             (t('Datos', 'Data'), t('Andarela no existe. Ventas, productos, precios e inventarios son inventados.', 'Andarela does not exist. Sales, products, prices and stock are made up.'))]
        for i, (a, b) in enumerate(X, 18):
            self.pon(w, i, 1, a, fuerte=True).alignment = Alignment(vertical='top')
            self.pon(w, i, 2, b).alignment = Alignment(wrap_text=True, vertical='top')
            w.row_dimensions[i].height = 34

    def armar(self, salida):
        for paso in (self.supuestos, self.datos, self.temporada, self.prueba, self.clasificacion, self.pronostico, self.pedido, self.exactitud, self.producto, self.resumen, self.revision, self.guia):
            paso()
        orden = ['resumen', 'pedido', 'producto', 'pron', 'exac', 'clas', 'sup', 'datos', 'temp', 'prueba', 'rev', 'guia']
        self.wb.remove(self.wb['Sheet'])
        self.wb._sheets = [self.wb[self.h[k]] for k in orden]
        for k, c in zip(orden, [AZUL] * 5 + [GRIS] + ['E0A526'] + [GRIS] * 5):
            self.wb[self.h[k]].sheet_properties.tabColor = c
        self.wb.active = 0
        for w in self.wb:
            w.sheet_view.tabSelected = w.title == self.h['resumen']
        self.wb.properties.creator = self.wb.properties.lastModifiedBy = 'Juan David Cano'
        self.wb.properties.title = self.t('Planeación de la demanda. Datos sintéticos', 'Demand planning. Synthetic data')
        self.wb.calculation.fullCalcOnLoad = True
        self.wb.save(salida)


if __name__ == '__main__':
    a = sys.argv[1:]
    idioma = 'en' if a[:1] == ['en'] else 'es'
    salida = pathlib.Path(a[2]) if len(a) > 2 else AQUI / {'es': 'planeacion-demanda.xlsx', 'en': 'demand-planning.xlsx'}[idioma]
    libro = Libro(idioma, pathlib.Path(a[1]) if len(a) > 1 else AQUI / 'entrada')
    libro.armar(salida)
    cuenta = {}
    for k, *_ in libro.hallazgos:
        cuenta[k] = cuenta.get(k, 0) + 1
    print(f'{salida.name}: {libro.leidas} filas, {libro.n} productos, {libro.M} meses. Errores encontrados: {cuenta}')
