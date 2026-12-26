"""¿La campaña vendió más o habría pasado igual? Control sintético con placebos.
Datos simulados: 18 ciudades, 78 semanas antes y 13 durante la campaña, que solo ocurrió en una. El efecto real se conoce.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import json, pathlib
import numpy as np
r = np.random.default_rng(20261231); J, T0, T1 = 18, 78, 13; T = T0 + T1; t = np.arange(T)
CIUDADES = ['Alborada', 'Brisas', 'Cañaveral', 'Dos Ríos', 'Encinas', 'Floral', 'Granada del Sur', 'Hatoviejo', 'Isla Clara', 'Jardines', 'La Loma', 'Mirador', 'Nogales', 'Olivares', 'Puerto Sol', 'Quebradas', 'Robledal', 'San Telmo']

def simular():
    camina = lambda s: np.cumsum(r.normal(0, s, T)); f = np.stack([.0025 * t + camina(.008), np.sin(2 * np.pi * t / 52), np.cos(2 * np.pi * t / 26), camina(.022)])
    carga = np.column_stack([r.uniform(.4, 1.7, J), r.uniform(.02, .16, J), r.uniform(-.05, .05, J), r.uniform(-.2, 1.3, J)]); mezcla = np.array([.42, .33, .25]); quien = [4, 9, 13]
    carga[0] = mezcla @ carga[quien]; nivel = np.log(r.uniform(260, 620, J)); nivel[0] = mezcla @ nivel[quien]
    y = np.exp(nivel[:, None] + carga @ f + r.normal(0, .014, (J, T))); efecto = np.zeros(T); efecto[T0:] = .085 * (1 - np.exp(-(np.arange(T1) + 1) / 3)); sin = y[0].copy(); y[0] = y[0] * (1 + efecto); return y, sin

def pesos(a, B, giros=6000):
    """Pesos ≥ 0 que suman 1 y acercan B @ w a la ciudad a. Gradiente proyectado con impulso."""
    L = np.linalg.norm(B, 2) ** 2; w = np.full(B.shape[1], 1 / B.shape[1]); z, m = w.copy(), 1.
    for _ in range(giros):
        v = z - B.T @ (B @ z - a) / L; u = np.sort(v)[::-1]; c = (np.cumsum(u) - 1) / np.arange(1, len(u) + 1); n = np.maximum(v - c[np.nonzero(u > c)[0][-1]], 0); k = (1 + np.sqrt(1 + 4 * m * m)) / 2; z = n + (m - 1) / k * (n - w); w, m = n, k
    return w

if __name__ == '__main__':
    Y, sin = simular(); ajuste, brecha, W = [], [], []
    for j in range(J):                                                                                     # cada ciudad hace de «tratada»; la que tuvo campaña no se usa para las demás
        d = [k for k in range(J) if k != j and k != 0]; w = pesos(Y[j, :T0], Y[d, :T0].T); s = w @ Y[d]; ajuste.append(s); brecha.append((Y[j] - s) / s); W.append((d, w))
    brecha = np.array(brecha); e0, e1 = np.sqrt((brecha[:, :T0] ** 2).mean(1)), np.sqrt((brecha[:, T0:] ** 2).mean(1)); razon = e1 / e0; puesto = int((razon >= razon[0]).sum()); ef = brecha[:, T0:].mean(1)
    # otras tres formas de responder, para comparar
    antes = Y[0, T0:].mean() / Y[0, T0 - 13:T0].mean() - 1; anio = Y[0, T0:].mean() / Y[0, T0 - 52:T0 - 39].mean() - 1; dd = (Y[0, T0:].mean() / Y[0, T0 - 13:T0].mean()) / (Y[1:, T0:].mean() / Y[1:, T0 - 13:T0].mean()) - 1
    real = Y[0, T0:].sum() / sin[T0:].sum() - 1; est = Y[0, T0:].sum() / ajuste[0][T0:].sum() - 1; ruido = np.quantile(abs(ef[1:] / e0[1:] * e0[0]), .9)
    corte = T0 - 26; d0, _ = W[0]; w2 = pesos(Y[0, :corte], Y[d0, :corte].T); falso = float(((Y[0] - w2 @ Y[d0]) / (w2 @ Y[d0]))[corte:T0].mean())     # placebo en el tiempo: fingir que empezó 26 semanas antes
    red = lambda a, n=1: [round(float(x), n) for x in a]
    res = dict(ciudades=CIUDADES, T0=T0, T=T, y=[red(x) for x in Y], sint=red(ajuste[0]), sin=red(sin), brecha=[red(100 * x, 2) for x in brecha], pesos=[dict(c=CIUDADES[k], w=round(float(x), 3)) for k, x in sorted(zip(*W[0]), key=lambda a: -a[1]) if x > .004], e0=red(100 * e0, 2), razon=red(razon, 2), puesto=puesto, efecto=dict(real=round(100 * real, 1), est=round(100 * est, 1), ruido=round(100 * float(ruido), 1), unidades=round(float((Y[0] - ajuste[0])[T0:].sum())), unidades_real=round(float((Y[0] - sin)[T0:].sum()))),
               otras=dict(antes=round(100 * antes, 1), anio=round(100 * anio, 1), dd=round(100 * dd, 1)), falso=round(100 * falso, 2))
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8'); print({k: res[k] for k in ('pesos', 'puesto', 'efecto', 'otras', 'falso', 'razon', 'e0')})
