"""¿Dónde abrir la próxima tienda? Modelo de gravedad (Huff) sobre una ciudad inventada.
El caso: una cadena de tiendas para mascotas, también inventada, con tres tiendas propias y seis de la competencia.
La ciudad es una malla de hexágonos con un río, tres puentes y un parque. Los viajes se miden por la ruta más corta, no en línea recta.
El modelo se estima con una encuesta simulada y después se prueba la apertura en cada zona.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import heapq, json, pathlib
import numpy as np
r = np.random.default_rng(20261226); RAD = 13; LADO = .5                       # radio de la malla y kilómetros entre centros de hexágonos vecinos
VEC = [(1, 0), (-1, 0), (0, 1), (0, -1), (1, -1), (-1, 1)]
Q = [(q, s) for q in range(-RAD, RAD + 1) for s in range(-RAD, RAD + 1) if abs(q + s) <= RAD]; IX = {c: i for i, c in enumerate(Q)}
XY = np.array([(LADO * (q + s / 2), LADO * s * np.sqrt(3) / 2) for q, s in Q])
rio = np.array([abs(y - (.9 * np.sin(x * .75 + .4) - 1.1)) < .27 for x, y in XY]); parque = np.array([(x + 2.6) ** 2 + (y - 2.5) ** 2 < .62 for x, y in XY])
puente = np.zeros(len(Q), bool)
for bx in (-3.6, .2, 3.7): j = np.where(rio)[0]; puente[j[abs(XY[j, 0] - bx) < .30]] = True
AGUA = rio & ~puente; VIVE = ~rio & ~parque
CENTROS = [(-.6, 1.2, 1.35, 9500), (3.3, 2.0, 1.0, 6800), (-3.9, .4, .9, 6200), (1.6, -3.2, 1.25, 7600), (-2.6, -3.6, 1.0, 5600), (4.4, -1.6, .8, 4300), (.6, 4.3, .9, 3900)]
pob = sum(c * np.exp(-((XY[:, 0] - a) ** 2 + (XY[:, 1] - b) ** 2) / (2 * d * d)) for a, b, d, c in CENTROS); pob = np.round((pob * .42 + 260) * r.lognormal(0, .28, len(Q)) * VIVE)
gasto = np.clip(62 + 26 * np.tanh((XY[:, 0] + .5 * XY[:, 1]) / 3) + r.normal(0, 6, len(Q)), 25, 120) / 6  # miles de pesos al mes por persona en productos para mascotas
MER = pob * gasto / 1000                                                                               # millones de pesos al mes en cada zona
def cerca(x, y): d = ((XY - [x, y]) ** 2).sum(1) + 99 * ~VIVE; return int(d.argmin())
TIENDAS = [('P1', cerca(-.8, 1.7), 900, 1), ('P2', cerca(3.0, 2.3), 700, 1), ('P3', cerca(-3.8, -.1), 800, 1), ('C1', cerca(.5, .6), 1800, 0), ('C2', cerca(3.7, 1.3), 1200, 0), ('C3', cerca(-4.3, 1.0), 900, 0), ('C4', cerca(-2.4, -3.3), 1500, 0), ('C5', cerca(1.0, 4.4), 700, 0), ('C6', cerca(4.6, -1.4), 1100, 0)]

def minutos(o):
    """Minutos desde la zona o a todas las demás por la ruta más corta. El río solo se cruza por los puentes y el puente demora."""
    d = np.full(len(Q), np.inf); d[o] = 0; h = [(0., o)]
    while h:
        a, i = heapq.heappop(h)
        if a > d[i]: continue
        for v in VEC:
            j = IX.get((Q[i][0] + v[0], Q[i][1] + v[1]))
            if j is None or AGUA[j]: continue
            c = a + 1.5 + (2.2 if puente[j] else 0) + (.6 if pob[j] > 2600 else 0)
            if c < d[j]: d[j] = c; heapq.heappush(h, (c, j))
    return d + 1.2

def partes(th, T, S, prop):
    """Probabilidad de comprar en cada tienda desde cada zona. th = (tamaño, viaje, cadena propia, base). La alternativa de no ir a ninguna vale 1."""
    v = np.exp(th[3] + th[0] * np.log(S / 1000)[None] - th[1] * T + th[2] * prop[None]); return v / (1 + v.sum(1, keepdims=True))
VERDAD = np.array([.85, .235, .30, 1.65])

def estimar(z, eleccion, T, S, prop):
    """Máxima verosimilitud por Newton. eleccion: 0 = ninguna, 1..J = tienda."""
    X = np.stack([np.repeat(np.log(S / 1000)[None], len(T), 0), -T, np.repeat(prop[None], len(T), 0).astype(float), np.ones_like(T)], 2); th = np.array([.5, .1, 0., 0.])
    for _ in range(40):
        p = partes(th, T, S, prop)[z]; x = X[z]; m = np.einsum('nj,njk->nk', p, x); obs = np.where(eleccion[:, None] > 0, x[np.arange(len(z)), np.maximum(eleccion - 1, 0)], 0); g = (obs - m).sum(0)
        H = np.einsum('nj,njk,njl->kl', p, x, x) - m.T @ m; paso = np.linalg.solve(H, g); th = th + paso
        if abs(paso).max() < 1e-9: break
    return th, np.linalg.inv(H)

def perfil(a, b, th, z, eleccion, T, S, prop):
    """Verosimilitud perfilada: fija el peso del tamaño y del viaje y vuelve a estimar los otros dos parámetros."""
    t2 = np.array([a, b, th[2], th[3]]); X = np.stack([np.repeat(prop[None], len(T), 0).astype(float), np.ones_like(T)], 2)[z]; n = np.arange(len(z)); si = eleccion > 0
    for _ in range(8):
        p = partes(t2, T, S, prop)[z]; m = np.einsum('nj,njk->nk', p, X); obs = np.where(si[:, None], X[n, np.maximum(eleccion - 1, 0)], 0); H = np.einsum('nj,njk,njl->kl', p, X, X) - m.T @ m
        paso = np.linalg.solve(H, (obs - m).sum(0)); t2[2:] += paso
        if abs(paso).max() < 1e-7: break
    p = partes(t2, T, S, prop)[z]; return float(np.log(np.where(si, p[n, np.maximum(eleccion - 1, 0)], 1 - p.sum(1))).sum())

if __name__ == '__main__':
    S = np.array([t[2] for t in TIENDAS], float); prop = np.array([t[3] for t in TIENDAS]); M = np.stack([minutos(i) for i in range(len(Q))]); T = np.where(np.isfinite(M), M, 99)[:, [t[1] for t in TIENDAS]]
    n = 2400; z = r.choice(len(Q), n, p=pob / pob.sum()); p = partes(VERDAD, T, S, prop)[z]; p = np.column_stack([1 - p.sum(1), p]); e = (p.cumsum(1) < r.random(n)[:, None]).sum(1)
    th, V = estimar(z, e, T, S, prop); se = np.sqrt(np.diag(V)); L = np.linalg.cholesky(V); sorteos = th + r.normal(size=(200, 4)) @ L.T
    def venta(th, T, S, prop): return MER @ partes(th, T, S, prop)
    hoy = venta(th, T, S, prop); NUEVA = 800; val = np.where(VIVE)[0]; neto, gana, quita = (np.zeros(len(Q)) for _ in range(3))
    def abrir(i, th): t = np.column_stack([T, M[:, i]]); v = venta(th, t, np.append(S, NUEVA), np.append(prop, 1)); h = venta(th, T, S, prop); return v[-1], (h - v[:-1])[prop == 1].sum(), (h - v[:-1])[prop == 0].sum()
    for i in val: a, b, c = abrir(i, th); neto[i], gana[i], quita[i] = a - b, a, b
    orden = val[np.argsort(-neto[val])]; top = []                                                       # cinco mejores sitios separados entre sí
    for i in orden:
        if all(((XY[i] - XY[j]) ** 2).sum() > 1.6 ** 2 for j in top): top.append(int(i))
        if len(top) == 5: break
    denso = int(val[np.argmax(pob[val])]); rival = int(TIENDAS[3][1]); sitios = []
    for i in top + [denso]:
        s = np.array([(lambda a: a[0] - a[1])(abrir(i, k)) for k in sorteos]); a, b, c = abrir(i, th); v = abrir(i, VERDAD); sitios.append(dict(i=i, venta=round(a, 1), propia=round(b, 1), rival=round(c, 1), neto=round(a - b, 1), rango=[round(float(x), 1) for x in np.quantile(s, [.05, .5, .95])], real=round(v[0] - v[1], 1), m=[round(float(x), 1) for x in np.sort(s)[2::5]]))
    primero = np.array([np.argmax([(lambda a: a[0] - a[1])(abrir(i, k)) for i in top]) for k in sorteos])
    ll = lambda a, b: perfil(a, b, th, z, e, T, S, prop); ga, gb = np.linspace(th[0] - 4 * se[0], th[0] + 4 * se[0], 21), np.linspace(th[1] - 4 * se[1], th[1] + 4 * se[1], 21); l0 = ll(th[0], th[1])
    real_neto = np.array([(lambda a: a[0] - a[1])(abrir(i, VERDAD)) for i in val]); cor = float(np.corrcoef(real_neto, neto[val])[0, 1])
    res = dict(q=[list(c) for c in Q], tipo=[('P' if puente[i] else 'R' if rio[i] else 'V' if parque[i] else '') for i in range(len(Q))], pob=pob.astype(int).tolist(), gasto=[round(float(g), 2) for g in gasto], tiendas=[dict(id=a, i=b, m2=c, propia=d) for a, b, c, d in TIENDAS], nueva=NUEVA, th=[round(float(x), 5) for x in th], se=[round(float(x), 5) for x in se], verdad=VERDAD.tolist(), sorteos=[[round(float(x), 4) for x in k] for k in sorteos[:60]],
               neto=[round(float(x), 1) for x in neto], hoy=[round(float(x), 1) for x in hoy], mercado=round(float(MER.sum()), 1), top=top, denso=denso, sitios=sitios, primero=[round(float((primero == k).mean()), 3) for k in range(5)], vero=dict(a=[round(float(x), 4) for x in ga], b=[round(float(x), 5) for x in gb], z=[[round(ll(a, b) - l0, 2) for a in ga] for b in gb]), encuesta=n, corr=round(cor, 4))
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('zonas', len(Q), 'mercado', res['mercado'], 'hoy', res['hoy'], 'propia', round(hoy[prop == 1].sum(), 1)); print('th', res['th'], '±', res['se'], 'real', VERDAD, 'corr', res['corr']); print('sin ruta', int((~np.isfinite(M[val][:, val])).sum()))
    for s in sitios: print(s['i'], XY[s['i']].round(1), 'pob', int(pob[s['i']]), {k: s[k] for k in ('venta', 'propia', 'rival', 'neto', 'rango', 'real')}); print('primero', res['primero'])
