"""¿Cuándo termina la obra y cuánto cuesta? Simulación de Monte Carlo de plazo y costo.
Obra inventada: edificio de 10 pisos, 24 actividades. Cada una tiene un mínimo, un valor probable y un máximo, más seis riesgos que pueden ocurrir o no.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import json, pathlib
import numpy as np
N = 20000; r = np.random.default_rng(20261226)
# clave, español, inglés, (mín, probable, máx) en semanas, costo fijo, costo por semana (millones), antecesoras, grupo de productividad
ACT = [('dis', 'Diseños y estudios', 'Design and studies', (7, 8, 13), 380, 12, [], 'T'), ('lic', 'Licencia', 'Permit', (8, 10, 20), 90, 6, ['dis'], 'T'), ('pre', 'Preliminares', 'Site setup', (2, 3, 5), 160, 18, ['lic'], 'E'),
 ('exc', 'Excavación', 'Excavation', (4, 5, 10), 420, 40, ['pre'], 'E'), ('cim', 'Cimentación', 'Foundations', (6, 7, 12), 1150, 46, ['exc'], 'E'), ('es1', 'Estructura, pisos 1 a 5', 'Structure, floors 1–5', (10, 12, 17), 1900, 62, ['cim'], 'E'),
 ('es2', 'Estructura, pisos 6 a 10', 'Structure, floors 6–10', (10, 12, 18), 1880, 62, ['es1'], 'E'), ('cub', 'Cubierta', 'Roof', (2, 3, 6), 310, 24, ['es2'], 'E'), ('mu1', 'Muros, pisos 1 a 5', 'Walls, floors 1–5', (7, 8, 12), 640, 30, ['es1'], 'A'),
 ('mu2', 'Muros, pisos 6 a 10', 'Walls, floors 6–10', (7, 8, 12), 630, 30, ['es2', 'mu1'], 'A'), ('hi1', 'Redes de agua, 1 a 5', 'Plumbing, floors 1–5', (5, 6, 9), 420, 20, ['mu1'], 'R'), ('hi2', 'Redes de agua, 6 a 10', 'Plumbing, floors 6–10', (5, 6, 9), 410, 20, ['mu2', 'hi1'], 'R'),
 ('el1', 'Redes eléctricas, 1 a 5', 'Electrical, floors 1–5', (5, 6, 10), 520, 22, ['mu1'], 'R'), ('el2', 'Redes eléctricas, 6 a 10', 'Electrical, floors 6–10', (5, 6, 10), 510, 22, ['mu2', 'el1'], 'R'), ('asc', 'Ascensores', 'Elevators', (9, 12, 22), 980, 8, ['es2'], 'R'),
 ('fac', 'Fachada', 'Facade', (9, 11, 17), 1240, 38, ['es2', 'mu1'], 'E'), ('ven', 'Ventanas', 'Windows', (5, 6, 10), 720, 18, ['fac'], 'A'), ('re1', 'Interiores, 1 a 5', 'Interiors, floors 1–5', (8, 9, 13), 980, 36, ['hi1', 'el1'], 'A'),
 ('re2', 'Interiores, 6 a 10', 'Interiors, floors 6–10', (8, 9, 14), 970, 36, ['hi2', 'el2', 're1', 'cub'], 'A'), ('car', 'Carpintería', 'Joinery', (6, 7, 11), 760, 22, ['re1', 'ven'], 'A'), ('com', 'Zonas comunes', 'Common areas', (5, 6, 10), 540, 24, ['asc', 're2'], 'A'),
 ('urb', 'Exteriores', 'Outdoor works', (4, 5, 9), 430, 26, ['fac', 'cub'], 'E'), ('pru', 'Pruebas', 'Testing', (2, 3, 5), 120, 14, ['com', 'car', 'urb'], 'T'), ('ent', 'Entrega', 'Handover', (2, 3, 6), 80, 10, ['pru'], 'T')]
# clave, español, inglés, probabilidad, (mín, probable, máx) semanas que suma, a qué actividades, costo directo
RIESGO = [('llu', 'Temporada de lluvias fuerte', 'Heavy rainy season', .35, (2, 4, 8), ['exc', 'cim'], 140), ('tra', 'Observaciones a la licencia', 'Permit comments', .40, (3, 5, 10), ['lic'], 40), ('sue', 'Suelo distinto al del estudio', 'Unexpected soil', .15, (3, 5, 9), ['cim'], 520),
 ('ace', 'Demora en el acero', 'Steel delay', .25, (1, 3, 6), ['es1'], 180), ('imp', 'Demora en los ascensores', 'Elevator delay', .30, (3, 6, 12), ['asc'], 90), ('cam', 'Cambio de diseño en interiores', 'Interior design change', .30, (2, 3, 6), ['re2'], 310)]
IX = {a[0]: i for i, a in enumerate(ACT)}

def pert(u, a, m, b):
    """Beta-PERT por su inversa, en una malla: respeta el mínimo, el probable y el máximo."""
    A, B = 1 + 4 * (m - a) / (b - a), 1 + 4 * (b - m) / (b - a); x = np.linspace(0, 1, 2001); d = x ** (A - 1) * (1 - x) ** (B - 1); c = np.concatenate([[0], np.cumsum((d[1:] + d[:-1]) / 2)]); return a + (b - a) * np.interp(u, c / c[-1], x)
def Fi(z): return .5 * (1 + np.sign(z) * np.sqrt(1 - np.exp(-2 * z * z / np.pi)))                      # normal acumulada, aproximada (error menor de 0,002)

def red(D):
    """Fechas de inicio y fin y holgura de cada actividad. D: actividades × escenarios."""
    n = len(ACT); ini, fin = np.zeros_like(D), np.zeros_like(D)
    for i, a in enumerate(ACT): ini[i] = np.max([fin[IX[p]] for p in a[6]], axis=0) if a[6] else 0; fin[i] = ini[i] + D[i]
    tot = fin.max(0); tarde = np.repeat(tot[None], n, 0)
    for i in reversed(range(n)):
        for p in ACT[i][6]: tarde[IX[p]] = np.minimum(tarde[IX[p]], tarde[i] - D[i])
    return ini, fin, tot, tarde - fin

def simular(rho=.45):
    g = {k: r.normal(size=N) for k in 'TEAR'}; D = np.zeros((len(ACT), N))
    for i, a in enumerate(ACT): D[i] = pert(Fi(np.sqrt(rho) * g[a[7]] + np.sqrt(1 - rho) * r.normal(size=N)), *a[3])   # si una cuadrilla rinde poco, rinde poco en todo lo suyo
    oc = np.zeros((len(RIESGO), N), bool); extra = np.zeros(N)
    for j, k in enumerate(RIESGO):
        oc[j] = r.random(N) < k[3]; s = pert(r.random(N), *k[4])
        for x in k[5]: D[IX[x]] += oc[j] * s / len(k[5])
        extra += oc[j] * k[6]
    insumos = np.exp(r.normal(.0, .045, N)); I, F, tot, H = red(D)
    fijo = np.array([a[4] for a in ACT])[:, None] * insumos; sem = np.array([a[5] for a in ACT])[:, None]; costo = (fijo + sem * D).sum(0) + extra + 34 * tot
    return D, I, F, tot, H, costo, oc, insumos

def rangos(x, y): a, b = x.argsort().argsort(), y.argsort().argsort(); return float(np.corrcoef(a, b)[0, 1])

if __name__ == '__main__':
    d0 = np.array([[a[3][1]] for a in ACT], float); I0, F0, T0, H0 = red(d0); C0 = float((np.array([a[4] for a in ACT]) + np.array([a[5] for a in ACT]) * d0[:, 0]).sum() + 34 * T0[0])
    D, I, F, tot, H, costo, oc, ins = simular(); T0 = float(T0[0]); q = lambda x, *p: [round(float(v), 2) for v in np.quantile(x, p)]
    crit = (H < 1e-9).mean(1); _, _, sinr, _ = red(D - 0); malla = np.arange(0, 171, 1.0); av = np.zeros((400, len(malla)))
    for s in range(400):                                                                                   # curva S: gasto acumulado en 400 escenarios
        for i, a in enumerate(ACT): av[s] += (a[4] * ins[s] + a[5] * D[i, s]) * np.clip((malla - I[i, s]) / D[i, s], 0, 1)
        av[s] += 34 * np.minimum(malla, tot[s])
    acts = []; bi = np.arange(0, 171, 1.0)
    for i, a in enumerate(ACT):
        h, _ = np.histogram(F[i], bi); acts.append(dict(es=a[1], en=a[2], ini0=round(float(I0[i, 0]), 1), fin0=round(float(F0[i, 0]), 1), ini=q(I[i], .1, .5, .9), fin=q(F[i], .1, .5, .8, .9), crit=round(float(crit[i]), 3), imp=round(rangos(D[i], tot), 3), dens=[int(v) for v in h]))
    x, y = np.linspace(q(tot, .001)[0], q(tot, .998)[0], 45), np.linspace(q(costo, .001)[0], q(costo, .998)[0], 33); hh, _, _ = np.histogram2d(tot, costo, [x, y])
    ries = [dict(es=k[1], en=k[2], p=k[3], con=round(float(tot[oc[j]].mean() - tot[~oc[j]].mean()), 2), tarde=round(float((tot[oc[j]] > np.quantile(tot, .8)).mean()), 3)) for j, k in enumerate(RIESGO)]
    o = np.sort(tot); c = np.sort(costo); ps = np.arange(1, 100); conj = {}
    for p in range(5, 100, 5):                                                                             # misma confianza en plazo y costo a la vez: se busca el cuantil común
        a, b = .0, 1.
        for _ in range(30): m = (a + b) / 2; v = ((tot <= np.quantile(tot, m)) & (costo <= np.quantile(costo, m))).mean(); a, b = (m, b) if v < p / 100 else (a, m)
        conj[p] = [round(float(np.quantile(tot, b)), 1), round(float(np.quantile(costo, b)))]
    res = dict(plan=dict(semanas=T0, costo=round(C0)), n=N, tot=[round(float(v), 2) for v in np.quantile(tot, ps / 100)], costo=[round(float(v)) for v in np.quantile(costo, ps / 100)], cumple=dict(plazo=round(float((tot <= T0).mean()), 4), costo=round(float((costo <= C0).mean()), 4), ambos=round(float(((tot <= T0) & (costo <= C0)).mean()), 4)), media=[round(float(tot.mean()), 1), round(float(costo.mean()))],
               actividades=acts, riesgos=ries, conjunto=conj, nube=dict(x=[round(float(v), 2) for v in x], y=[round(float(v)) for v in y], z=hh.astype(int).tolist()), curva=dict(p=[[round(float(v)) for v in np.quantile(av, k, axis=0)[::2]] for k in (.1, .25, .5, .75, .9)], hilos=[[round(float(v)) for v in av[s][::4]] for s in range(60)]), corr=round(float(np.corrcoef(tot, costo)[0, 1]), 2))
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print('plan', T0, round(C0), 'P50/P80/P90', q(tot, .5, .8, .9), q(costo, .5, .8, .9), res['cumple'], 'corr', res['corr'], 'media', res['media'])
    for a in sorted(acts, key=lambda a: -a['crit'])[:12]: print(a['es'].ljust(28), 'crit', a['crit'], 'imp', a['imp'])
    print(ries); print(conj[50], conj[80])
