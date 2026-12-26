"""¿Cuánto dura un cliente? Análisis de supervivencia de un club de compras inventado.
2.400 clientes entran durante 30 meses; al cierre, muchos siguen activos y todavía no se sabe cuánto durarán. Contar solo a los que se fueron engaña.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import json, pathlib
import numpy as np
r = np.random.default_rng(20261226); N, FIN = 2400, 30.; GR = [('Tienda', 'Store', 11.5, .30), ('En línea', 'Online', 6.8, .45), ('Referido', 'Referral', 23., .25)]; FORMA = .82; MARGEN = 38   # miles de pesos al mes

def km(t, d):
    """Kaplan-Meier con banda de Greenwood en escala log(−log). Devuelve tiempos, S y límites al 95 %."""
    u = np.unique(t[d]); n = (t[None] >= u[:, None]).sum(1); m = ((t[None] == u[:, None]) & d[None]).sum(1); S = np.cumprod(1 - m / n); v = np.cumsum(m / (n * np.maximum(n - m, 1))); L = np.log(np.maximum(S, 1e-9)); e = 1.96 * np.sqrt(v) / np.abs(np.minimum(L, -1e-9)); return u, S, S ** np.exp(e), S ** np.exp(-e)
def en(u, S, x): i = np.searchsorted(u, x, 'right') - 1; return np.where(i >= 0, S[np.maximum(i, 0)], 1.)
def rmst(t, d, h): u, S, _, _ = km(t, d); k = u < h; g = np.concatenate([[0], u[k], [h]]); return float((np.diff(g) * np.concatenate([[1], S[k]])).sum())   # meses esperados hasta el horizonte h
def logrank(t, d, g):
    u = np.unique(t[d]); O, E, V = np.zeros(3), np.zeros(3), np.zeros((3, 3))
    for x in u:
        n = np.array([((t >= x) & (g == k)).sum() for k in range(3)]); m = np.array([((t == x) & d & (g == k)).sum() for k in range(3)]); a, b = n.sum(), m.sum(); O += m; E += b * n / a
        if a > 1: V += b * (a - b) / (a - 1) * (np.diag(n / a) - np.outer(n, n) / a ** 2)
    z = (O - E)[:2]; x2 = float(z @ np.linalg.solve(V[:2, :2], z)); return x2, float(np.exp(-x2 / 2))       # con 2 grados de libertad, p = exp(−x²/2)
def weibull(t, d):
    """Máxima verosimilitud: S(t) = exp(−(t/a)^k)."""
    k = 1.
    for _ in range(100): tk = t ** k; l = np.log(t); f = (tk * l).sum() / tk.sum() - 1 / k - l[d].mean(); g = (tk * l * l).sum() / tk.sum() - ((tk * l).sum() / tk.sum()) ** 2 + 1 / k ** 2; k -= f / g
    return float((((t ** k).sum() / d.sum()) ** (1 / k))), float(k)

if __name__ == '__main__':
    g = r.choice(3, N, p=[x[3] for x in GR]); ent = np.sort(r.uniform(0, FIN - .5, N)); vida = np.array([x[2] for x in GR])[g] * r.weibull(FORMA, N); fin = np.minimum(ent + vida, FIN); t = np.maximum(np.round(fin - ent, 2), .03); d = ent + vida < FIN
    malla = np.arange(0, 28.1, .5); H = 24.; from math import gamma; grupos = []
    for k, x in enumerate(GR):
        m = g == k; u, S, a, b = km(t[m], d[m]); i = np.where(m)[0]; bt = np.array([rmst(t[j], d[j], H) for j in (r.choice(i, len(i)) for _ in range(400))]); esc, frm = weibull(t[m], d[m]); med = u[S <= .5]; fino = np.linspace(0, H, 4001); real = float(np.exp(-(fino / x[2]) ** FORMA).mean() * H)
        riesgo = [round(100 * float(((t[m] >= c) & (t[m] < c + 3) & d[m]).sum() / np.clip(t[m] - c, 0, 3).sum()), 2) for c in range(0, 24, 3)]
        grupos.append(dict(es=x[0], en=x[1], n=int(m.sum()), activos=int((~d[m]).sum()), S=[round(float(v), 4) for v in en(u, S, malla)], lo=[round(float(v), 4) for v in en(u, b, malla)], hi=[round(float(v), 4) for v in en(u, a, malla)], W=[round(float(np.exp(-(v / esc) ** frm)), 4) for v in malla], mediana=round(float(med[0]), 1) if len(med) else None, meses=round(rmst(t[m], d[m], H), 2), rango=[round(float(v), 2) for v in np.quantile(bt, [.05, .95])], real=round(real, 2), boot=[round(float(v), 2) for v in np.sort(bt)[4::8]], solo_idos=round(float(t[m & d].mean()), 2), forma=round(frm, 2), riesgo=riesgo, enriesgo=[int((t[m] >= v).sum()) for v in range(29)]))
    x2, p = logrank(t, d, g); idx = np.sort(r.choice(N, 90, replace=False))
    res = dict(malla=malla.tolist(), H=H, margen=MARGEN, grupos=grupos, n=N, activos=int((~d).sum()), solo_idos=round(float(t[d].mean()), 2), meses=round(rmst(t, d, H), 2), x2=round(x2, 1), p=p, vidas=[[round(float(ent[i]), 2), round(float(ent[i] + t[i]), 2), int(d[i]), int(g[i])] for i in idx])
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print({k: res[k] for k in ('activos', 'solo_idos', 'meses', 'x2', 'p')}); [print({k: v for k, v in q.items() if k not in ('S', 'lo', 'hi', 'W', 'boot')}) for q in grupos]
