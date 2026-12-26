/* ==========================================================================
   APP — Portafolio Juan David Cano
   Renderiza el sitio a partir de CONTENIDO (contenido.js).
   Para cambiar textos o agregar contenido, editar contenido.js, no este archivo.
   ========================================================================== */

/* ------------------------------------------------- almacenamiento seguro */
const store = {
  get(k){ try { return localStorage.getItem(k); } catch(e){ return null; } },
  set(k,v){ try { localStorage.setItem(k,v); } catch(e){} }
};

/* ?lang en la dirección manda; si no viene, la última elección; si no hay, español.
   El script jdc-pref de index.html ya aplicó el tema y guardó ambas preferencias. */
let LANG = (new URLSearchParams(location.search).get("lang") || store.get("jdc-lang")) === "en" ? "en" : "es";

/* Devuelve el texto en el idioma activo. Acepta string plano u objeto {es,en}. */
const T = v => (v && typeof v === "object") ? (v[LANG] ?? v.es ?? "") : (v ?? "");
/* Atajo para el diccionario de textos sueltos */
const t = k => T(CONTENIDO.t[k]);

const esc = s => String(s).replace(/[&<>"']/g, m =>
  ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]));

/* ---------------------------------------------------------------- ICONOS */
const svg = inner =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
        stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;

const ICONOS = {
  sobre:    svg('<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="M3 6l9 6.5L21 6"/>'),
  pin:      svg('<path d="M20 10.5c0 6-8 11.5-8 11.5S4 16.5 4 10.5a8 8 0 1116 0z"/><circle cx="12" cy="10.5" r="2.8"/>')
};

/* --------------------------------------------------------------- IMÁGENES
   Láminas de imagenes/, por tema e idioma: el tema decide cuál se ve, y la oculta no se descarga (loading="lazy"). */
const foto = (nombre, ancho, alto, { alt = "", extra = "", idioma = LANG } = {}) => ["oscuro", "claro"].map(m =>
  `<img class="solo-${m}" src="imagenes/${nombre}_${m}_${idioma}.webp" width="${ancho}" height="${alto}" alt="${esc(alt)}" loading="lazy" ${extra}>`).join("");
const foto1 = (nombre, ancho, alto) => foto(nombre, ancho, alto).replace(new RegExp(`_${LANG}\\.webp`, "g"), ".webp");   /* la misma en los dos idiomas */
const IMAGENES = {
  presupuesto:  () => foto("presupuesto", 1100, 688),
  panel:        () => foto("panel", 1100, 688),
  matriz:       () => foto("matriz", 800, 500),
  quiebres:     () => foto("quiebres", 800, 500),
  simulador:    () => foto("simulador", 800, 500),
  mando:        () => foto("mando", 800, 500),
  app:          () => foto("finanzas", 800, 500, { idioma: "es" }),   /* la app solo está en español */
  ...Object.fromEntries(["precio", "ubicacion", "campana", "permanencia", "obra", "experimento"].map(k => ["est-" + k, () => foto1("est-" + k, 800, 500)])),
  grafico_pronostico: () => graficoPronostico(),
  consultoria: () => `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
    <rect width="220" height="150" fill="var(--panel-2)"/>
    <rect x="18" y="26" width="46" height="26" rx="6" fill="var(--panel)"/><rect x="18" y="62" width="46" height="26" rx="6" fill="var(--panel)"/><rect x="18" y="98" width="46" height="26" rx="6" fill="var(--panel)"/>
    <path d="M27 36h28M27 43h18M27 72h28M27 79h22M27 108h28M27 115h14" stroke="var(--text-faint)" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <path d="M64 39c16 0 12 36 28 36M64 75h28M64 111c16 0 12-36 28-36" fill="none" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <circle cx="103" cy="75" r="11" fill="var(--panel)" stroke="var(--rose)" stroke-width="2.5"/><circle cx="103" cy="75" r="3.5" fill="var(--rose)"/>
    <path d="M114 75h16" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="3 4"/>
    <rect x="130" y="34" width="74" height="82" rx="8" fill="var(--panel)"/>
    <rect x="139" y="44" width="24" height="5" rx="2.5" fill="var(--text-faint)" opacity=".6"/>
    <rect x="141" y="84" width="9" height="22" rx="2" fill="var(--grad-a)"/><rect x="155" y="72" width="9" height="34" rx="2" fill="var(--grad-a)"/><rect x="169" y="78" width="9" height="28" rx="2" fill="var(--grad-a)"/><rect x="183" y="60" width="9" height="46" rx="2" fill="var(--mint)"/>
  </svg>`,
  norvia: () => `<svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg">
    <rect width="220" height="150" fill="var(--panel-2)"/>
    <rect x="22" y="22" width="76" height="106" rx="8" fill="var(--panel)"/>
    <rect x="34" y="38" width="44" height="6" rx="3" fill="var(--rose)"/>
    <rect x="34" y="54" width="52" height="5" rx="2.5" fill="var(--text-faint)" opacity=".5"/>
    <rect x="34" y="66" width="40" height="5" rx="2.5" fill="var(--text-faint)" opacity=".5"/>
    <rect x="34" y="78" width="48" height="5" rx="2.5" fill="var(--text-faint)" opacity=".5"/>
    <circle cx="74" cy="108" r="11" fill="none" stroke="var(--mint)" stroke-width="2.5"/>
    <path d="M69 108l4 4 7-8" fill="none" stroke="var(--mint)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="140" cy="44" r="9" fill="var(--panel)" stroke="var(--grad-a)" stroke-width="2"/>
    <circle cx="184" cy="64" r="9" fill="var(--panel)" stroke="var(--grad-a)" stroke-width="2"/>
    <circle cx="146" cy="96" r="9" fill="var(--panel)" stroke="var(--grad-a)" stroke-width="2"/>
    <circle cx="188" cy="112" r="9" fill="var(--panel)" stroke="var(--grad-a)" stroke-width="2"/>
    <path d="M98 75L131 46M98 75l77-10M98 75l39 19M98 75l81 35" stroke="var(--line-strong)" stroke-width="1.6" stroke-dasharray="3 4"/>
  </svg>`
};

/* ====================================================== RENDER DE BLOQUES */
const S = CONTENIDO.sitio;

const correoContacto = () => `mailto:${S.email}?subject=${encodeURIComponent(t("mail_subject"))}&amp;body=${encodeURIComponent(t("mail_body"))}`;

function renderHero(){
  return `
  <div class="portada-txt">
    <div class="portada-id"><img src="${S.foto}" alt="" width="64" height="64"><div><b>${esc(S.nombre)}</b><span>${esc(t("hero_position"))}</span></div></div>
    <h1>${t("hero_h1")}</h1>
    <p class="lead">${esc(t("help_text"))}</p>
    <div class="ctas">
      <a class="btn primary" href="#destacados">${esc(t("hero_ver"))}</a>
      <a class="btn" href="${correoContacto()}">${esc(t("link_email"))}</a>
      <a class="btn" href="${S.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </div>
  <a class="cap portada-cap" href="#soluciones">
    <span class="marco">${foto("familia", 1200, 750, { alt: t("hero_alt"), extra: 'fetchpriority="high"' })}${sello("sello_sint")}</span>
    <span class="pie"><b>${esc(t("hero_pie"))}</b>${esc(t("hero_pie2"))}</span>
  </a>`;
}

const renderMetricas = () => CONTENIDO.metricas.map(m => `<div class="kpi"><b>${esc(T(m.valor))}</b><span>${esc(T(m.label))}</span></div>`).join("");

/* Sello sobre cada imagen o cifra: dice de dónde salen los datos */
const sello = clave => clave ? `<span class="sello">${esc(t(clave))}</span>` : "";

/* Piezas del portafolio: misma pestaña, con idioma y tema (data-int). Otros sitios: pestaña nueva; jdc-nav agrega ↗ y el aviso. */
const DOMINIOS = /^https:\/\/(caso-panel-ejecutivo|modelo-presupuesto|matriz-ponderacion|jdc-finanzas-personales|quiebres-inventario|jdc-centro-de-mando|simulador-pronostico|investigacion-[a-z-]+)\.vercel\.app|^proyectos\//;
const destino = url => DOMINIOS.test(url) ? "data-int" : 'target="_blank" rel="noopener noreferrer"';

/* Tarjeta única de todas las rejillas: etiqueta, título (2 líneas), resumen (3 líneas) y acciones abajo.
   Los límites de texto están en contenido.js.                                                       */
function caseCardHTML({ accentVar, pieza, ctaUrl, ctaLabel, detalleKey, columnas = "c-3" }){
  const titulo = T(pieza.titulo);
  const link = ctaUrl
    ? `<a href="${ctaUrl}" ${destino(ctaUrl)} class="case-link">${esc(ctaLabel)}<span class="sr-only">: ${esc(titulo)}</span>${DOMINIOS.test(ctaUrl) ? ' <span aria-hidden="true">→</span>' : ""}</a>`
    : `<span class="case-link case-link-soon">${esc(T(pieza.estado) || t("btn_soon"))}</span>`;
  const vista = pieza.mini ? miniGrafico(pieza.mini) : pieza.clave
    ? `<div class="clave"><b>${esc(T(pieza.clave.valor))}</b><span>${esc(T(pieza.clave.texto))}</span></div>`
    : IMAGENES[pieza.imagen]();
  return `
  <article class="panel case-card ${columnas}" style="--accent:var(${accentVar});--accent-text:var(${accentVar}-text);">
    <div class="case-thumb"${pieza.clave || pieza.mini ? "" : ' aria-hidden="true"'}>${vista}${sello(pieza.sello)}</div>
    <div class="case-body">
      <span class="case-type">${esc(T(pieza.etiqueta))}</span>
      <h3 class="case-title">${esc(titulo)}</h3>
      <p class="case-desc">${esc(T(pieza.desc))}</p>
      <div class="case-actions">
        ${detalleKey ? `<button type="button" class="case-more" data-detalle="${detalleKey}">${esc(t("btn_more"))}<span class="sr-only">: ${esc(titulo)}</span></button>` : ""}
        ${link}
      </div>
    </div>
  </article>`;
}

/* Mini gráfico de las tarjetas de investigación: barras desde cero; en gris, la referencia. Cifras del propio informe. */
const miniGrafico = g => `<div class="mini"><p class="rot">${esc(T(g.titulo))}</p>${g.barras.map(b => `
      <div class="barra"><span>${esc(T(b.nombre))}</span><b>${esc(T(b.texto))}</b><i style="--ancho:${b.ancho}%;--lleno:100%;--c:var(--${b.ref ? "text-faint" : "gold"})"></i></div>`).join("")}</div>`;

/* ------------------------------------------------------- TRABAJO DESTACADO */
function renderDestacados(){
  return CONTENIDO.destacados.map(d => `
  <article class="panel reveal dest" style="--accent:var(--${d.color});--accent-text:var(--${d.color}-text)">
    <div class="dest-img" aria-hidden="true">${IMAGENES[d.imagen]()}${sello(d.sello)}</div>
    <div class="dest-body">
      <div class="dest-top"><span class="rot">${esc(T(d.tipo))}</span><span class="estado ${d.estado.tono}">${esc(T(d.estado))}</span></div>
      <h3>${esc(T(d.titulo))}</h3>
      <dl>
        <dt>${esc(t(d.a.rotulo))}</dt><dd>${esc(T(d.a))}</dd>
        <dt>${esc(t("l_hice"))}</dt><dd>${esc(T(d.b))}</dd>
        <dt>${esc(t("l_resultado"))}</dt><dd class="fuerte">${esc(T(d.c))}</dd>
      </dl>
      <div class="dest-pie">
        <span class="chips">${d.chips.map(x => `<span class="chip">${esc(T(x))}</span>`).join("")}</span>
        <a href="${d.url}" ${destino(d.url)} class="btn dest-cta">${esc(t(d.boton))}<span class="sr-only">: ${esc(T(d.titulo))}</span></a>
      </div>
    </div>
  </article>`).join("");
}

/* Barras en escala de 0 a 7 % de error; la punta clara marca el rango entre el mejor y el peor modelo */
function graficoPronostico(){
  const g = CONTENIDO.grafico_pronostico, TOPE = 7;
  return `<div class="barras">${g.grupos.map(x => `<p class="rot">${esc(T(x.titulo))}</p>${x.barras.map(b => `
    <div class="barra"><span>${esc(T(b.nombre))}</span><b>${esc(T(b.texto))}</b><i style="--ancho:${b.max / TOPE * 100}%;--lleno:${b.min / b.max * 100}%;--c:var(--${b.color})"></i></div>`).join("")}`).join("")}
    <small>${esc(T(g.nota))}</small></div>`;
}

/* ------------------------------------------------------------ MÁS TRABAJOS
   Un solo catálogo con filtro. #soluciones e #iniciativas son los enlaces de las migas de cada pieza; #investigacion es su propia sección. */
const GRUPOS = [
  { id:"soluciones",    grupo:"herramientas",  color:"--cyan", filtro:"f_herramientas" },
  { id:"iniciativas",   grupo:"iniciativas",   color:"--rose", filtro:"f_iniciativas" }
];
const filtroDeLaDireccion = () => (GRUPOS.find(g => "#" + g.id === location.hash) || { id:"todo" }).id;
let FILTRO = filtroDeLaDireccion();

function renderFiltros(){
  const boton = (id, texto, n) => `<button type="button" class="btn filtro" ${id === "todo" ? "" : `id="${id}"`} data-filtro="${id}" aria-pressed="${FILTRO === id}">${esc(t(texto))} <span>${n}</span></button>`;
  return boton("todo", "f_todo", GRUPOS.reduce((s, g) => s + CONTENIDO[g.grupo].length, 0)) + GRUPOS.map(g => boton(g.id, g.filtro, CONTENIDO[g.grupo].length)).join("");
}
const tarjetas = grupo => CONTENIDO[grupo].map((p, i) => caseCardHTML({
  accentVar: DETALLE_CFG[grupo].color, pieza: p,
  ctaUrl: DETALLE_CFG[grupo].url(p),
  ctaLabel: t(etiquetaBoton(grupo, p)),
  detalleKey: p.detalle ? grupo + ":" + i : null,
  columnas: DETALLE_CFG[grupo].columnas
})).join("");
const renderMas = () => GRUPOS.filter(g => FILTRO === "todo" || FILTRO === g.id).map(g => tarjetas(g.grupo)).join("");
function pintarMas(){
  document.getElementById("filtros").innerHTML = renderFiltros();
  document.getElementById("masGrid").innerHTML = renderMas();
  if(window.JDC) JDC.textos();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-filtro]");
  if(!b) return;
  FILTRO = b.dataset.filtro;
  pintarMas();
  document.querySelector(`[data-filtro="${FILTRO}"]`).focus({ preventScroll:true });
});
window.addEventListener("hashchange", () => { const f = filtroDeLaDireccion(); if(f !== "todo" && f !== FILTRO){ FILTRO = f; pintarMas(); } });

/* ------------------------------------------------- HABILIDADES Y SOBRE MÍ */
function renderHabilidades(){
  const prueba = p => `${p.url ? `<a href="${p.url}" ${destino(p.url)}>${esc(T(p.texto))}</a>` : `<b>${esc(T(p.texto))}</b>`}${p.nota ? ": " + esc(T(p.nota)) : ""}`;
  return `<thead><tr><th scope="col">${esc(t("h_hab"))}</th><th scope="col">${esc(t("h_donde"))}</th></tr></thead>
  <tbody>${CONTENIDO.habilidades.map(h => `<tr><th scope="row">${esc(T(h.nombre))}</th><td>${h.pruebas.map(prueba).join(" · ")}</td></tr>`).join("")}</tbody>`;
}
function renderPerfil(){
  const p = CONTENIDO.perfil, lista = v => `<ul>${v.map(x => `<li>${esc(T(x))}</li>`).join("")}</ul>`, color = "--accent:var(--grad-a);--accent-text:var(--grad-a-text)";
  return `
  <div class="panel reveal c-7" style="${color}"><h3 class="rot">${esc(t("k_trayectoria"))}</h3>
    <ol class="linea">${p.trayectoria.map(x => `<li><span>${esc(T(x.cuando))}</span><div><b>${esc(T(x.que))}</b>${x.texto ? `<p>${esc(T(x.texto))}</p>` : ""}</div></li>`).join("")}</ol></div>
  <div class="panel reveal c-5" style="${color}"><h3 class="rot">${esc(t("k_formacion"))}</h3>${lista(p.formacion)}
    <h3 class="rot otro">${esc(t("k_metodo"))}</h3>${lista(p.metodo)}</div>`;
}

function renderFooter(){
  return `
  <div>
    <h2 class="rot">${esc(t("footer_kicker"))}</h2>
    <p class="footer-text">${esc(t("footer_text"))}</p>
  </div>
  <div class="footer-mid">
    <a href="${correoContacto()}" class="footer-item">${ICONOS.sobre}${esc(S.email)}</a>
    <span class="footer-item">${ICONOS.pin}${esc(t("footer_place"))}</span>
  </div>
  <div class="acciones">
    <a href="${correoContacto()}" class="btn primary">${esc(t("link_email"))}</a>
    <a href="mailto:${S.email}?subject=${encodeURIComponent(t("cv_mail_subject"))}&amp;body=${encodeURIComponent(t("cv_mail_body"))}" class="btn">${esc(t("cv_btn"))}</a>
  </div>`;
}

/* ------------------------------------------------------- RENDER GENERAL */
function render(){
  document.documentElement.lang = LANG;
  document.title = t("seo_title");
  document.querySelector('meta[name="description"]').content = t("seo_desc");

  const set = (id, html) => { const el = document.getElementById(id); if(el) el.innerHTML = html; };
  set("heroGrid",    renderHero());
  set("kpis",        renderMetricas());
  set("destGrid",    renderDestacados());
  set("estGrid",     tarjetas("estadistica"));
  set("invGrid",     tarjetas("investigacion"));
  pintarMas();
  set("habTabla",    renderHabilidades());
  set("aboutGrid",   renderPerfil());
  set("footerPanel", renderFooter());

  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.getElementById("filtros").setAttribute("aria-label", t("filtro"));

  document.querySelectorAll("#langToggle button")
    .forEach(b => b.classList.toggle("active", b.dataset.lang === LANG));

  closeDetalle(false);
  initReveal();
  document.body.classList.add("listo");   /* estilos.css reserva el alto hasta aquí: la página no salta */
}

/* ------------------------------------------------ RECUADRO «MÁS INFORMACIÓN»
   Un solo recuadro para herramientas, investigación e iniciativas. El contenido sale
   del campo `detalle` de cada pieza en contenido.js.                     */
const DETALLE_CFG = {
  herramientas: { color:"--cyan", kicker:"f_herramientas",  url:p => p.estado === "live" && p.url ? T(p.url) : null },
  estadistica:  { color:"--violet", kicker:"sec_est", columnas:"c-4", url:p => p.url },
  investigacion:{ color:"--gold", kicker:"f_investigacion", url:p => p.cta ? T(p.cta.url) : null },
  iniciativas:  { color:"--rose", kicker:"f_iniciativas",   url:p => p.url }
};
const etiquetaBoton = (grupo, p) => grupo === "estadistica" ? "btn_view_analysis" : grupo === "investigacion" ? "btn_view_report" : grupo === "iniciativas" ? "btn_view_demo" : p.interactiva ? "btn_view_project" : "btn_view_solution";
let detalleOrigen = null;

function openDetalle(key, origen){
  const [grupo, idx] = key.split(":");
  const cfg = DETALLE_CFG[grupo];
  const p = (CONTENIDO[grupo] || [])[+idx];
  if(!cfg || !p || !p.detalle) return;
  const url = cfg.url(p);
  const box = document.getElementById("detalleBox");
  box.style.setProperty("--accent", `var(${cfg.color})`);
  box.style.setProperty("--accent-text", `var(${cfg.color}-text)`);
  box.innerHTML = `
    <button type="button" class="modal-close" id="detalleClose" aria-label="${esc(t("btn_close"))}">✕</button>
    <span class="rot">${esc(t(cfg.kicker))}</span>
    <h3 class="modal-title" id="detalleTitulo">${esc(T(p.titulo))}</h3>
    <p class="modal-sub">${esc(T(p.etiqueta))}</p>
    ${p.detalle.map(b => `
      <div class="modal-block">
        <h4 class="rot">${esc(T(b.titulo))}</h4>
        <ul>${b.items.map(x => `<li>${esc(T(x))}</li>`).join("")}</ul>
      </div>`).join("")}
    <div class="modal-foot">
      ${url ? `<a href="${url}" ${destino(url)} class="btn primary">${esc(t(etiquetaBoton(grupo, p)))}</a>` : ""}
      <button type="button" class="btn" id="detalleCerrar">${esc(t("btn_close"))}</button>
    </div>`;
  if(window.JDC) JDC.textos();   /* flecha ↗ y aviso en los enlaces a otros sitios */
  const back = document.getElementById("detalleBack");
  back.classList.add("open");
  back.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  detalleOrigen = origen || null;
  document.getElementById("detalleClose").focus();
}

function closeDetalle(devolverFoco = true){
  const back = document.getElementById("detalleBack");
  if(!back || !back.classList.contains("open")) return;
  back.classList.remove("open");
  back.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if(devolverFoco && detalleOrigen && document.body.contains(detalleOrigen)) detalleOrigen.focus();
  detalleOrigen = null;
}

document.addEventListener("click", e => {
  const more = e.target.closest(".case-more");
  if(more){ openDetalle(more.dataset.detalle, more); return; }
  if(e.target.id === "detalleBack" || e.target.closest("#detalleClose, #detalleCerrar")) closeDetalle();
});
document.addEventListener("keydown", e => { if(e.key === "Escape") closeDetalle(); });

/* ------------------------------------------------------------- IDIOMA */
document.getElementById("langToggle").addEventListener("click", e => {
  const b = e.target.closest("button[data-lang]");
  if(!b || b.dataset.lang === LANG) return;
  LANG = b.dataset.lang;
  store.set("jdc-lang", LANG);
  render();
});

/* --------------------------------------------------------------- TEMA */
const themeBtn = document.getElementById("themeToggle");
function applyTheme(dark){
  document.body.classList.toggle("theme-dark", dark);   /* el ícono lo cambia jdc-nav */
}
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("theme-dark");
  applyTheme(dark);
  store.set("jdc-theme", dark ? "dark" : "light");
});

/* ------------------------------------------------------- MENÚ MÓVIL */
(function(){
  const burger = document.getElementById("navBurger");
  const links  = document.querySelector(".nav-links");
  if(!burger || !links) return;
  burger.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.addEventListener("click", e => {
    if(e.target.tagName === "A"){
      links.classList.remove("open");
      burger.setAttribute("aria-expanded","false");
    }
  });
})();

/* ------------------------------------------- BARRA DE PROGRESO DE SCROLL */
(function(){
  const bar = document.getElementById("scrollProgress");
  if(!bar) return;
  const upd = () => {
    const h = document.documentElement;
    const s = h.scrollHeight - h.clientHeight;
    bar.style.width = (s > 0 ? (h.scrollTop / s) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", upd, { passive:true });
  window.addEventListener("resize", upd);
  upd();
})();

/* -------------------------------------------- APARICIÓN AL HACER SCROLL */
let revealObserver = null;
function initReveal(){
  const items = Array.from(document.querySelectorAll(".reveal"));
  if(!("IntersectionObserver" in window)){
    items.forEach(el => el.classList.add("visible")); return;
  }
  if(revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if(en.isIntersecting){
        const sib = Array.from(en.target.parentElement.children)
                         .filter(x => x.classList.contains("reveal"));
        en.target.style.transitionDelay =
          Math.min(Math.max(0, sib.indexOf(en.target)) * 70, 280) + "ms";
        en.target.classList.add("visible");
        revealObserver.unobserve(en.target);   /* aparece una sola vez: lo ya visto no se vuelve a ocultar */
      }
    });
  }, { rootMargin:"0px 0px -8% 0px", threshold:0.08 });
  items.forEach(el => revealObserver.observe(el));
}

/* --------------------------------------------------- HALO DEL CURSOR */
(function(){
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let raf = null, lx = 50, ly = 50;
  window.addEventListener("pointermove", e => {
    lx = (e.clientX / window.innerWidth) * 100;
    ly = (e.clientY / window.innerHeight) * 100;
    if(raf) return;
    raf = requestAnimationFrame(() => {
      document.body.style.setProperty("--mx", lx + "%");
      document.body.style.setProperty("--my", ly + "%");
      raf = null;
    });
  }, { passive:true });
})();

/* --------------------------------------------- FONDO DE PARTÍCULAS */
(function(){
  const canvas = document.getElementById("particles-bg");
  if(!canvas) return;
  const ctx = canvas.getContext && canvas.getContext("2d");
  if(!ctx) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, parts = [], mouse = { x:null, y:null };

  const colors = () => document.body.classList.contains("theme-dark")
    ? { line:"143,168,255", dot:"127,212,242" }
    : { line:"110,140,245", dot:"95,193,232" };
  const rand = (a,b) => a + Math.random() * (b - a);

  function resize(){
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = reduced ? 0 : Math.round(Math.min(80, Math.max(28, (w * h) / 26000)));
    parts = Array.from({ length:count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: rand(-0.13, 0.13), vy: rand(-0.13, 0.13), r: rand(1, 2.1)
    }));
  }

  function step(){
    ctx.clearRect(0, 0, w, h);
    const { line, dot } = colors();
    for(const p of parts){
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > w) p.vx *= -1;
      if(p.y < 0 || p.y > h) p.vy *= -1;
      if(mouse.x !== null){
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        if(dx*dx + dy*dy < 16000){ p.x += dx * 0.0022; p.y += dy * 0.0022; }
      }
    }
    for(let i = 0; i < parts.length; i++){
      for(let j = i + 1; j < parts.length; j++){
        const a = parts[i], b = parts[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 128){
          ctx.strokeStyle = `rgba(${line},${(1 - dist/128) * 0.14})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    for(const p of parts){
      ctx.beginPath();
      ctx.fillStyle = `rgba(${dot},0.55)`;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(step);
  }

  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive:true });
  window.addEventListener("pointerleave", () => { mouse.x = mouse.y = null; });
  if(!reduced) step();
})();

/* ------------------------------------------------------------ ARRANQUE */
render();

/* Si se llega con #sección (por ejemplo, desde el botón Inicio de una pieza), se ubica cuando el contenido ya está pintado
   y otra vez cuando cargan las letras. Al volver con «Atrás» manda la posición que recuerda el navegador.              */
(function(){
  const nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
  const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if(!el || (nav && nav.type === "back_forward")) return;
  let movio = false;
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach(e => window.addEventListener(e, () => { movio = true; }, { once:true, passive:true }));
  const ir = () => { if(!movio) (el.closest(".section-block") || el).scrollIntoView({ behavior:"instant", block:"start" }); };
  ir();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(ir);
  window.addEventListener("load", ir, { once:true });
})();
