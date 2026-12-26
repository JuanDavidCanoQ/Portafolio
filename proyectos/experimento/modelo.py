"""¿Cuándo se puede parar una prueba A/B? Mirar los resultados todos los días y parar en el primero «significativo» infla los falsos positivos.
Se simulan 40.000 pruebas sin ninguna diferencia y 40.000 con una diferencia real, y se comparan cuatro reglas para decidir.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import json, pathlib
import numpy as np
r = np.random.default_rng(20261226); N, DIAS, POR_DIA, BASE, SUBE = 40000, 28, 520, .080, .0118

def pruebas(dif, n=N):
    """z de cada día: diferencia de conversión acumulada entre A y B, dividida por su error estándar."""
    a = r.binomial(POR_DIA, BASE, (n, DIAS)).cumsum(1); b = r.binomial(POR_DIA, BASE + dif, (n, DIAS)).cumsum(1); m = POR_DIA * np.arange(1, DIAS + 1); p = (a + b) / (2 * m); return (b - a) / m / np.sqrt(np.maximum(p * (1 - p) * 2 / m, 1e-12))
def miradas(k): return np.unique(np.round(np.linspace(DIAS / k, DIAS, k)).astype(int)) - 1
def alguna(z, dias, lim): return (abs(z[:, dias]) >= lim).any(1)
def limite(z, dias, tipo):
    """Busca la constante c que deja 5 % de falsos positivos en total. Pocock: igual en cada mirada. O'Brien-Fleming: exige mucho al principio."""
    f = np.ones(len(dias)) if tipo == 'poc' else np.sqrt(DIAS / (dias + 1)); a, b = 1.5, 5.
    for _ in range(40): c = (a + b) / 2; a, b = (c, b) if alguna(z, dias, c * f).mean() > .05 else (a, c)
    return b * f
def siempre(tau=1.0):
    """Límite válido a cualquier hora (mezcla normal, mSPRT): se puede mirar todos los días. n = información acumulada relativa."""
    n = np.arange(1, DIAS + 1) / DIAS * 12; v = n * tau; return np.sqrt((1 + v) / v * (2 * np.log(1 / .05) + np.log(1 + v)))

if __name__ == '__main__':
    z0, z1, zc = pruebas(0), pruebas(SUBE), pruebas(0); todos = np.arange(DIAS); D5 = miradas(4)                      # zc: simulación aparte para fijar los límites
    ks = [1, 2, 4, 7, 14, 28]; infla = [[k, round(100 * float(alguna(z0, miradas(k), 1.96).mean()), 1)] for k in ks]; cada = [round(100 * float(alguna(z0, miradas(k), 1.96).mean()), 1) for k in range(1, 29)]
    reglas = []
    for clave, es, en, dias, lim in [('fijo', 'Mirar una sola vez, al final', 'Look once, at the end', np.array([DIAS - 1]), np.array([1.96])), ('diario', 'Mirar cada día y parar si da', 'Look daily and stop if it shows', todos, np.full(DIAS, 1.96)), ('obf', 'Cuatro miradas, límite exigente al inicio', 'Four looks, strict early limit', D5, limite(zc, D5, 'obf')), ('siempre', 'Límite válido todos los días', 'Limit valid every day', todos, siempre())]:
        c0, c1 = abs(z0[:, dias]) >= lim, abs(z1[:, dias]) >= lim; h = c1.any(1); dia = np.where(h, dias[c1.argmax(1)] + 1, DIAS); acierta = h & (np.take_along_axis(z1[:, dias], c1.argmax(1)[:, None], 1)[:, 0] > 0); est = np.take_along_axis(z1, (dia - 1)[:, None], 1)[:, 0]
        reglas.append(dict(k=clave, es=es, en=en, falsos=round(100 * float(c0.any(1).mean()), 1), detecta=round(100 * float(acierta.mean()), 1), dias=round(float(dia.mean()), 1), hist=np.bincount(dia[h], minlength=DIAS + 1)[1:].tolist(), lim=[[int(x) + 1, round(float(y), 3)] for x, y in zip(dias, lim)]))
    res = dict(n=N, dias=DIAS, por_dia=POR_DIA, base=BASE, sube=SUBE, infla=infla, cada=cada, miradas=[(miradas(k) + 1).tolist() for k in range(1, 29)], reglas=reglas, hilos=[[round(float(v), 2) for v in x] for x in z0[:260]], hilos1=[[round(float(v), 2) for v in x] for x in z1[:120]])
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print(infla); [print({k: v for k, v in q.items() if k not in ('hist',)} if len(q['lim']) < 5 else {k: v for k, v in q.items() if k not in ('hist', 'lim')}) for q in reglas]
