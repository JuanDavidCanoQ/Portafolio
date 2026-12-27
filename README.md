# Juan David Cano · Portafolio profesional

**Español** · [English](#english)

Sitio personal: proyectos, herramientas propias, iniciativas e investigación en inteligencia comercial, planeación de ventas y Business Intelligence.

**En línea:** https://jdc-portafolio.vercel.app

## Cómo está hecho
- HTML, CSS y JavaScript sin frameworks ni proceso de compilación.
- Todo el texto vive en `contenido.js`, con su versión en español e inglés; `app.js` construye la página a partir de ese archivo.
- Selector de idioma (ES/EN) y de tema (oscuro por defecto), guardados en el navegador.

| Archivo | Qué contiene |
|---|---|
| `index.html` | Estructura de la página y metadatos |
| `contenido.js` | Textos y datos del sitio (ES/EN) |
| `app.js` | Arma la página y maneja el idioma y el tema |
| `graficos.js` | Dibujos de las tarjetas, hechos con los datos de cada proyecto |
| `estilos.css` | Sistema de diseño |
| `imagenes/` | Capturas de los trabajos, con datos sintéticos |
| `proyectos/` | Seis proyectos de estadística, con página y código |
| `pronostico/` | Pronóstico mensual de las ventas del comercio y su historial en CSV |
| `demanda/` | Libro de Excel para planear la demanda y la rutina en Python que lo arma |

## Estadística aplicada
Seis preguntas de negocio en `proyectos/`. Cada carpeta tiene la página y `modelo.py`, que simula los datos, ajusta el modelo y lo compara con la respuesta real. Solo necesita Python y numpy.

| Proyecto | Método |
|---|---|
| [`precio`](proyectos/precio/modelo.py) | Elasticidad con un modelo bayesiano jerárquico (muestreo de Gibbs) |
| [`ubicacion`](proyectos/ubicacion/modelo.py) | Dónde abrir una tienda: modelo de gravedad de Huff y rutas más cortas |
| [`campana`](proyectos/campana/modelo.py) | Efecto de una campaña: control sintético con placebos |
| [`permanencia`](proyectos/permanencia/modelo.py) | Cuánto dura un cliente: Kaplan-Meier, Weibull y prueba de rangos logarítmicos |
| [`obra`](proyectos/obra/modelo.py) | Plazo y costo de una obra: simulación de Monte Carlo |
| [`experimento`](proyectos/experimento/modelo.py) | Cuándo parar una prueba A/B: análisis secuencial |

```
pip install numpy
python proyectos/precio/modelo.py
```

## Pronóstico de cada mes
[`pronostico/pronosticos.csv`](pronostico/pronosticos.csv) guarda un renglón por mes, escrito antes de que el DANE publique la cifra. Lo publicado no se cambia: la fecha queda en el historial de este repositorio.

## Planeación de la demanda en Excel
[`demanda/planeacion-demanda.xlsx`](demanda/planeacion-demanda.xlsx) clasifica 120 productos, compara cuatro métodos, mide el error y dice cuánto pedir. Los datos son sintéticos. Para volver a armarlo:

```
pip install openpyxl
cd demanda/codigo
python planear.py
```

## Confidencialidad
Dos proyectos nacieron en mi trabajo. Aquí están rehechos desde cero con una empresa ficticia y datos sintéticos: no hay información de ninguna empresa real.

## Derechos
© 2026 Juan David Cano. Todos los derechos reservados (ver `LICENSE`).

---

## English

Personal website: projects, tools of my own, initiatives and research in commercial intelligence, sales planning and Business Intelligence.

**Live:** https://jdc-portafolio.vercel.app

### How it's built
- Plain HTML, CSS and JavaScript, with no frameworks or build step.
- All text lives in `contenido.js`, in Spanish and English; `app.js` renders the page from that file.
- Language (ES/EN) and theme (dark by default) switches, saved in the browser.

### Applied statistics
Six business questions in `proyectos/`. Each folder has the page and `modelo.py`, which simulates the data, fits the model and compares it with the true answer. It only needs Python and numpy: hierarchical Bayesian price elasticity, Huff gravity model for store location, synthetic control for a campaign, survival analysis for customers, Monte Carlo for a construction project, and sequential analysis for A/B tests.

### Monthly forecast
[`pronostico/pronosticos.csv`](pronostico/pronosticos.csv) keeps one row per month, written before Colombia's statistics office reports the figure. Published rows do not change: the date stays in this repository's history.

### Demand planning in Excel
[`demanda/demand-planning.xlsx`](demanda/demand-planning.xlsx) classifies 120 products, compares four methods, measures the error and says how much to order. The data is synthetic. `demanda/codigo/planear.py` rebuilds it (`python planear.py en`).

### Confidentiality
Two projects started in my job. Here they are rebuilt from scratch with a fictional company and synthetic data: there is no information from any real company.

### Rights
© 2026 Juan David Cano. All rights reserved (see `LICENSE`).
