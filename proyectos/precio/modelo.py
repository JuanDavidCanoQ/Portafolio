"""¿Cuánto se deja de vender si sube el precio? Elasticidad por producto con un modelo bayesiano jerárquico.
Datos simulados: 24 productos de consumo masivo, 104 semanas. Como la verdad se conoce, se puede medir si el método la recupera.
Uso: python modelo.py  →  resultados.json. Solo necesita numpy."""
import json, pathlib
import numpy as np
SEM = 104
FAMILIAS = [('Café', 'Coffee', -1.35, 9200), ('Galletas', 'Cookies', -2.35, 3400), ('Jugos', 'Juices', -1.95, 4100), ('Detergente', 'Detergent', -1.65, 12800)]
NOMBRES = [[('Molido 250 g', 'Ground 250 g'), ('Molido 500 g', 'Ground 500 g'), ('Instantáneo', 'Instant'), ('Descafeinado', 'Decaf'), ('Tostado oscuro', 'Dark roast'), ('Cápsulas', 'Capsules')],
           [('Vainilla', 'Vanilla'), ('Chocolate', 'Chocolate'), ('Avena', 'Oat'), ('Integral', 'Wholegrain'), ('Rellena', 'Filled'), ('Sal marina', 'Sea salt')],
           [('Naranja 1 L', 'Orange 1 L'), ('Mora 1 L', 'Blackberry 1 L'), ('Mango 1 L', 'Mango 1 L'), ('Naranja 200 ml', 'Orange 200 ml'), ('Mora 200 ml', 'Blackberry 200 ml'), ('Sin azúcar', 'Sugar-free')],
           [('Polvo 1 kg', 'Powder 1 kg'), ('Polvo 3 kg', 'Powder 3 kg'), ('Líquido 1 L', 'Liquid 1 L'), ('Líquido 3 L', 'Liquid 3 L'), ('Ropa delicada', 'Delicates'), ('Barra', 'Bar')]]

# ---------- 1. Datos simulados ----------
def simular(AZAR):
    P = []
    for f, (es, en, mu, precio) in enumerate(FAMILIAS):
        for j in range(6):
            beta = AZAR.normal(mu, .38); base = precio * AZAR.uniform(.7, 1.6); costo = base * AZAR.uniform(.52, .68)
            cambios = AZAR.choice([2, 3, 5, 9, 14]); amplitud = AZAR.uniform(.02, .10)               # unos productos casi no mueven el precio: ahí se aprende poco
            cortes = np.sort(AZAR.choice(np.arange(4, SEM - 3), cambios, replace=False)); lp = np.zeros(SEM); nivel = 0
            for t in range(SEM):
                if t in cortes: nivel = AZAR.normal(0, amplitud)
                lp[t] = nivel
            promo = (AZAR.random(SEM) < .10).astype(float); fase = AZAR.uniform(0, 2 * np.pi); s = 2 * np.pi * np.arange(SEM) / 52
            lq = np.log(AZAR.uniform(350, 2600)) + beta * lp + .24 * promo + .10 * np.sin(s + fase) + AZAR.normal(0, AZAR.uniform(.09, .20), SEM)
            X = np.column_stack([np.ones(SEM), lp - lp.mean(), promo - promo.mean(), np.sin(s), np.cos(s)])
            P.append(dict(f=f, nom=NOMBRES[f][j], beta=beta, base=base * float(np.exp(lp.mean())), costo=costo, X=X, y=lq, cambios=int(cambios)))
    return P

# ---------- 2. Un producto a la vez: mínimos cuadrados ----------
def ols(d):
    X, y = d['X'], d['y']; V = np.linalg.inv(X.T @ X); b = V @ X.T @ y; e = y - X @ b; s2 = e @ e / (SEM - X.shape[1]); return b[1], float(np.sqrt(s2 * V[1, 1]))

# ---------- 3. Todos a la vez: muestreo de Gibbs ----------
def gibbs(P, giros=12000, quema=2000, paso=2, semilla=0):
    """y_i ~ N(X_i b_i, s_i²) · elasticidad b_i1 ~ N(mu_f, tau²) · mu_f ~ N(-1.5, 1) · tau ~ media Cauchy(0,5) · s_i² ~ GI(2; 0,02)"""
    r = np.random.default_rng(1000 + semilla); n, k, F = len(P), 5, len(FAMILIAS); fam = np.array([d['f'] for d in P])
    XtX = np.stack([d['X'].T @ d['X'] for d in P]); Xty = np.stack([d['X'].T @ d['y'] for d in P]); yy = np.array([d['y'] @ d['y'] for d in P])
    mu, tau2, a, s2 = r.normal(-1.5, 1, F), r.uniform(.05, .8), 1.0, np.full(n, .03); plano = np.array([1e-4, 0, .25, 1, 1])
    G = {x: [] for x in ('b', 'mu', 'tau', 's')}; C = []
    for g in range(giros):
        prec = np.zeros((n, k, k)); i = np.arange(k); prec[:, i, i] = plano; prec[:, 1, 1] = 1 / tau2; med = np.zeros((n, k)); med[:, 1] = mu[fam]
        Q = XtX / s2[:, None, None] + prec; h = Xty / s2[:, None] + np.einsum('nij,nj->ni', prec, med); L = np.linalg.cholesky(Q)
        m = np.linalg.solve(Q, h[:, :, None]); b = (m + np.linalg.solve(np.transpose(L, (0, 2, 1)), r.normal(size=(n, k, 1))))[:, :, 0]
        sse = yy - 2 * np.einsum('ni,ni->n', b, Xty) + np.einsum('ni,nij,nj->n', b, XtX, b); s2 = 1 / r.gamma(2 + SEM / 2, 1 / (.02 + sse / 2))
        for f in range(F): e = b[fam == f, 1]; v = 1 / (len(e) / tau2 + 1); mu[f] = r.normal(v * (e.sum() / tau2 - 1.5), np.sqrt(v))
        tau2 = 1 / r.gamma((n + 1) / 2, 1 / (1 / a + ((b[:, 1] - mu[fam]) ** 2).sum() / 2)); a = 1 / r.gamma(1, 1 / (1 / .25 + 1 / tau2))
        if g >= quema and g % paso == 0: G['b'].append(b[:, 1].copy()); G['mu'].append(mu.copy()); G['tau'].append(np.sqrt(tau2)); G['s'].append(np.sqrt(s2)); C.append(b)
    return {x: np.array(v) for x, v in G.items()} | {'todo': np.array(C)}

def rhat(c):
    """c: cadenas × muestras. R-hat partido: cerca de 1 significa que las cadenas llegaron a lo mismo."""
    m = c.shape[1] // 2; c = np.concatenate([c[:, :m], c[:, m:2 * m]]); W = c.var(1, ddof=1).mean(); return float(np.sqrt(((m - 1) / m * W + c.mean(1).var(ddof=1)) / W))
def efectivas(c):
    n = c.shape[1]; z = c - c.mean(1, keepdims=True); f = np.fft.rfft(z, 2 * n, axis=1); ac = np.fft.irfft(f * np.conj(f), axis=1)[:, :n].mean(0); ac /= ac[0]; s = 0
    for t in range(1, n - 1, 2):
        if ac[t] + ac[t + 1] < 0: break
        s += ac[t] + ac[t + 1]
    return float(c.size / (1 + 2 * s))
def densidad(x, malla):
    h = 1.06 * x.std() * len(x) ** -.2; return np.exp(-.5 * ((malla[:, None] - x[None, ::4]) / h) ** 2).mean(1) / (h * np.sqrt(2 * np.pi))

def repetir(veces=60):
    """Todo otra vez con mercados nuevos: ¿el rango del 90 % contiene la elasticidad real 9 de cada 10 veces? ¿Cuánto falla cada método?"""
    d, do, eb, eo = [], [], [], []
    for k in range(veces):
        P = simular(np.random.default_rng(500 + k)); x = np.concatenate([gibbs(P, 2500, 700, 1, 10 * k + s)['b'] for s in (0, 1)]); re = np.array([p['beta'] for p in P]); o = np.array([ols(p) for p in P]); lo, hi = np.quantile(x, [.05, .95], axis=0)
        d.append(((re >= lo) & (re <= hi)).mean()); do.append((abs(o[:, 0] - re) <= 1.66 * o[:, 1]).mean()); eb.append(np.sqrt(((x.mean(0) - re) ** 2).mean())); eo.append(np.sqrt(((o[:, 0] - re) ** 2).mean()))
    return dict(veces=veces, dentro_bayes=round(100 * float(np.mean(d)), 1), dentro_ols=round(100 * float(np.mean(do)), 1), error_bayes=round(float(np.median(eb)), 3), error_ols=round(float(np.median(eo)), 3), gana=int((np.array(eb) < np.array(eo)).sum()), pares=[[round(float(a), 3), round(float(b), 3)] for a, b in zip(eo, eb)])

if __name__ == '__main__':
    P = simular(np.random.default_rng(20261226)); C = [gibbs(P, semilla=s) for s in range(4)]; B = np.stack([c['b'] for c in C]); T = np.stack([c['tau'] for c in C]); mu = np.stack([c['mu'] for c in C])
    todo = B.reshape(-1, B.shape[2]); malla = np.linspace(-4.2, .6, 121); sal = []; R = np.random.default_rng(7)
    coef = np.concatenate([c['todo'] for c in C]); sig = np.concatenate([c['s'] for c in C]); elegidas = R.choice(len(coef), 1000, replace=False)
    dentro = {q: [] for q in (50, 60, 70, 80, 90, 95)}                                                # calibración: ¿el rango del 80 % contiene el 80 % de las semanas?
    for i, d in enumerate(P):
        o, se = ols(d); x = todo[:, i]; q = np.quantile(x, [.05, .25, .5, .75, .95]); pred = coef[elegidas, i] @ d['X'].T + sig[elegidas, i][:, None] * R.normal(size=(1000, SEM))
        for n in dentro: a, b = np.quantile(pred, [(1 - n / 100) / 2, (1 + n / 100) / 2], axis=0); dentro[n].append(((d['y'] >= a) & (d['y'] <= b)).mean())
        sal.append(dict(f=d['f'], es=d['nom'][0], en=d['nom'][1], real=round(d['beta'], 3), ols=round(o, 3), se=round(se, 3), q=[round(v, 3) for v in q], media=round(x.mean(), 3), cambios=d['cambios'], base=round(d['base'], -1), costo=round(d['costo'], -1), unid=round(float(np.exp(d['y'].mean()))),
                        dens=[round(v, 3) for v in densidad(x, malla)], m=[round(v, 2) for v in np.sort(x[R.choice(len(x), 200, replace=False)])]))
    real, eo, eb = (np.array([s[k] for s in sal]) for k in ('real', 'ols', 'media')); lo, hi = np.array([s['q'][0] for s in sal]), np.array([s['q'][4] for s in sal]); so = np.array([s['se'] for s in sal])
    res = dict(familias=[f[:2] for f in FAMILIAS], malla=[round(v, 3) for v in malla], productos=sal, mu=[[round(v, 3) for v in np.quantile(mu[:, :, f], [.05, .5, .95])] for f in range(4)], tau=[round(v, 3) for v in np.quantile(T, [.05, .5, .95])],
               calidad=dict(error_ols=round(float(np.sqrt(((eo - real) ** 2).mean())), 3), error_bayes=round(float(np.sqrt(((eb - real) ** 2).mean())), 3), dentro90=int(((real >= lo) & (real <= hi)).sum()), dentro90_ols=int((abs(eo - real) <= 1.66 * so).sum()), signo_malo_ols=int((eo > 0).sum()), ancho_bayes=round(float((hi - lo).mean()), 2), ancho_ols=round(float((2 * 1.66 * so).mean()), 2),
                            rhat=round(max([rhat(B[:, :, i]) for i in range(24)] + [rhat(T)] + [rhat(mu[:, :, f]) for f in range(4)]), 4), efectivas=round(min([efectivas(B[:, :, i]) for i in range(24)] + [efectivas(T)])), muestras=int(todo.shape[0])),
               repeticion=repetir(), calibracion=[[n, round(100 * float(np.mean(v)), 1)] for n, v in dentro.items()])
    (pathlib.Path(__file__).parent / 'resultados.json').write_text(json.dumps(res, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(res['repeticion'] | {'pares': 0}); print(res['calidad'], 'calibración', res['calibracion'], 'mu', res['mu'], 'tau', res['tau'])
    for s in sal: print(s['f'], s['es'].ljust(16), 'real', s['real'], 'ols', s['ols'], '±', s['se'], 'bayes', s['media'], s['q'][0], s['q'][4], 'cambios', s['cambios'])
