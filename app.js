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
  demanda:      () => foto("demanda", 800, 500),
  mando:        () => foto("mando", 800, 500),
  app:          () => foto("finanzas", 800, 500, { idioma: "es" }),   /* la app solo está en español */
  ...Object.fromEntries(["precio", "ubicacion", "campana", "permanencia", "obra", "experimento"].map(k => ["est-" + k, () => foto1("est-" + k, 800, 500)])),
};

/* ====================================================== RENDER DE BLOQUES */
const S = CONTENIDO.sitio;

const correoContacto = () => `mailto:${S.email}?subject=${encodeURIComponent(t("mail_subject"))}&amp;body=${encodeURIComponent(t("mail_body"))}`;

function renderHero(){
  return `
  <div class="portada-txt">
    <div class="portada-id"><img src="${S.foto}" alt="${esc(S.nombre)}" width="88" height="88"><div><b>${esc(S.nombre)}</b><span>${esc(t("hero_position"))}</span></div></div>
    <h1>${esc(t("hero_h1"))}</h1>
    <p class="lead">${esc(t("hero_texto"))}</p>
    <div class="ctas">
      <a class="btn primary" href="#destacados">${esc(t("hero_ver"))}</a>
      <a class="btn" href="${correoContacto()}">${esc(t("link_email"))}</a>
      <a class="btn" href="${S.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </div>
  <a class="cap portada-cap" href="#destacados">
    ${foto("familia", 1200, 750, { alt: t("hero_alt"), extra: 'fetchpriority="high"' })}
    <span class="pie"><b>${esc(t("hero_pie"))}</b>${esc(t("hero_pie2"))}</span>
  </a>`;
}
const renderHechos = () => CONTENIDO.hechos.map(x => `<p>${esc(T(x))}</p>`).join("") + `<small>${esc(t("hechos_nota"))}</small>`;

/* De dónde salen los datos: va al pie de cada tarjeta */
const origen = clave => clave ? `<span class="origen">${esc(t(clave))}</span>` : "";

/* Piezas del portafolio: misma pestaña, con idioma y tema (data-int). Otros sitios: pestaña nueva; jdc-nav agrega el aviso. */
const DOMINIOS = /^https:\/\/(caso-panel-ejecutivo|modelo-presupuesto|matriz-ponderacion|jdc-finanzas-personales|quiebres-inventario|jdc-centro-de-mando|simulador-pronostico|investigacion-[a-z-]+)\.vercel\.app|^(proyectos|pronostico|demanda)\//;
const destino = url => DOMINIOS.test(url) ? "data-int" : 'target="_blank" rel="noopener noreferrer"';

/* Dibujo hecho con datos (graficos.js) y la línea que dice cómo leerlo. `corto`: texto para la tarjeta angosta del celular. */
const lectura = x => x.corto ? `<span class="largo">${esc(T(x))}</span><span class="corto">${esc(T(x.corto))}</span>` : esc(T(x));
const grafico = g => `<div class="graf"><div class="lienzo" aria-hidden="true">${GRAFICOS[g.dibujo]()}</div>${
  g.rotulos ? g.rotulos.map(x => `<span class="rotulo">${lectura(x)}</span>`).join("") : `<p>${lectura(g)}</p>`}</div>`;

/* Tarjeta única de todas las rejillas. Toda la tarjeta lleva a la pieza; «Detalles» abre el recuadro de lo que no tiene página propia. */
const tarjetas = grupo => CONTENIDO[grupo].map((p, i) => {
  const titulo = T(p.titulo), para = `<span class="sr-only">: ${esc(titulo)}</span>`;
  const ir = p.url ? `<a href="${p.url}" ${destino(p.url)} class="case-link">${esc(t(etiquetaBoton(grupo, p)))}${para}</a>` : "";
  const ver = p.detalle ? `<button type="button" class="case-link${p.url ? " aparte" : ""}" data-detalle="${grupo}:${i}">${esc(t("btn_more"))}${para}</button>` : "";
  return `
  <article class="panel case-card ${COLUMNAS[grupo] || "c-3"}">
    <div class="case-thumb"${p.grafico ? "" : ' aria-hidden="true"'}>${p.grafico ? grafico(p.grafico) : IMAGENES[p.imagen]()}</div>
    <div class="case-body">
      <span class="case-type">${esc(T(p.etiqueta))}</span>
      <h3 class="case-title">${esc(titulo)}</h3>
      <p class="case-desc">${esc(T(p.desc))}</p>
      <div class="case-actions">${ir}${ver}${p.estado ? `<span class="origen">${esc(T(p.estado))}</span>` : origen(p.sello)}</div>
    </div>
  </article>`;
}).join("");
const COLUMNAS = { estadistica:"c-4", herramientas:"c-4", iniciativas:"c-4" };
const etiquetaBoton = (grupo, p) => grupo === "estadistica" ? "btn_view_analysis" : grupo === "investigacion" ? "btn_view_report" : grupo === "iniciativas" ? "btn_view_demo" : "btn_view_project";

/* ------------------------------------------------------- TRABAJO DESTACADO */
const renderDestacados = () => CONTENIDO.destacados.map(d => `
  <article class="panel dest">
    <div class="dest-img"${d.grafico ? "" : ' aria-hidden="true"'}>${d.grafico ? grafico(d.grafico) : IMAGENES[d.imagen]()}</div>
    <div class="dest-body">
      <h3>${esc(T(d.titulo))}</h3>
      <p>${esc(T(d.a))}</p>
      <p class="fuerte">${esc(T(d.c))}</p>
      <div class="dest-pie">
        <div><span class="chips">${d.chips.map(x => `<span class="chip">${esc(T(x))}</span>`).join("")}</span>${origen(d.sello)}</div>
        <a href="${d.url}" ${destino(d.url)} class="btn dest-cta">${esc(t(d.boton))}<span class="sr-only">: ${esc(T(d.titulo))}</span></a>
      </div>
    </div>
  </article>`).join("");

/* ------------------------------------------------------------ MÁS TRABAJOS
   Un solo catálogo con filtro. #soluciones e #iniciativas son los enlaces de las migas de cada pieza; #investigacion es su propia sección. */
const GRUPOS = [
  { id:"soluciones",  grupo:"herramientas", filtro:"f_herramientas" },
  { id:"iniciativas", grupo:"iniciativas",  filtro:"f_iniciativas" }
];
const filtroDeLaDireccion = () => (GRUPOS.find(g => "#" + g.id === location.hash) || { id:"todo" }).id;
let FILTRO = filtroDeLaDireccion();

function renderFiltros(){
  const boton = (id, texto, n) => `<button type="button" class="btn filtro" ${id === "todo" ? "" : `id="${id}"`} data-filtro="${id}" aria-pressed="${FILTRO === id}">${esc(t(texto))} <span>${n}</span></button>`;
  return boton("todo", "f_todo", GRUPOS.reduce((s, g) => s + CONTENIDO[g.grupo].length, 0)) + GRUPOS.map(g => boton(g.id, g.filtro, CONTENIDO[g.grupo].length)).join("");
}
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
  <tbody>${CONTENIDO.habilidades.map(h => `<tr><th scope="row">${esc(T(h.nombre))}</th><td><ul class="pruebas">${h.pruebas.map(x => `<li>${prueba(x)}</li>`).join("")}</ul></td></tr>`).join("")}</tbody>`;
}
function renderPerfil(){
  const p = CONTENIDO.perfil, lista = v => `<ul>${v.map(x => `<li>${esc(T(x))}</li>`).join("")}</ul>`;
  return `
  <div class="panel c-7"><h3 class="rot">${esc(t("k_trayectoria"))}</h3>
    <ol class="linea">${p.trayectoria.map(x => `<li><span>${esc(T(x.cuando))}</span><div><b>${esc(T(x.que))}</b>${x.texto ? `<p>${esc(T(x.texto))}</p>` : ""}</div></li>`).join("")}</ol></div>
  <div class="panel c-5"><h3 class="rot">${esc(t("k_formacion"))}</h3>${lista(p.formacion)}
    <h3 class="rot otro">${esc(t("k_metodo"))}</h3>${lista(p.metodo)}</div>`;
}

function renderFooter(){
  return `
  <div>
    <h2>${esc(t("footer_kicker"))}</h2>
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
  set("hechos",      renderHechos());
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
  document.body.classList.add("listo");   /* estilos.css reserva el alto hasta aquí: la página no salta */
}

/* ------------------------------------------------ FONDO DE LA PORTADA
   Ventas reales del comercio minorista en Colombia, sin combustibles ni vehículos (DANE, EMC, serie empalmada, promedio 2019 = 100).
   Una línea por año, de 2013 a 2026. Un punto recorre los meses de cada una. */
const COMERCIO = [
  [70,65,72,68,72,73,75,74,71,73,77,107],
  [74,70,78,75,79,78,79,80,76,82,84,117],
  [82,76,83,77,84,82,85,88,83,86,88,121],
  [86,81,82,81,84,83,87,86,82,87,90,125],
  [85,76,84,81,83,83,89,85,84,86,91,123],
  [88,80,89,85,89,89,91,90,90,91,98,130],
  [92,86,96,89,96,97,99,101,97,99,107,141],
  [98,98,98,66,82,91,96,91,99,106,119,137],
  [95,99,108,90,93,103,112,112,108,120,122,162],
  [111,105,123,110,115,125,121,119,115,120,123,160],
  [114,106,114,108,112,111,117,112,111,111,120,155],
  [110,105,111,104,111,112,115,118,112,118,130,167],
  [122,113,124,117,127,126,131,135,125,130,145,181],
  [132,126,137,129,141,136,137,138,130,136]];
function pintarFondo(){
  const c = document.getElementById("fondo"), W = c.clientWidth, H = c.clientHeight, todo = COMERCIO.flat();
  const a = Math.log(Math.min(...todo)), b = Math.log(Math.max(...todo));
  const x = m => Math.round(-16 + (W + 32) * m / 11), y = v => Math.round(H - 30 - (H - 70) * (Math.log(v) - a) / (b - a));
  const linea = L => L.map((v, m) => { if(!m) return `M${x(0)} ${y(v)}`; const k = (x(m - 1) + x(m)) / 2; return `C${k} ${y(L[m - 1])} ${k} ${y(v)} ${x(m)} ${y(v)}`; }).join("");
  const L = COMERCIO.map(linea), n = L.length - 1;
  c.innerHTML = `<svg width="${W}" height="${H}">` + L.map((d, i) => `<path d="${d}"${i === n ? ' class="hoy"' : ""}/>`).join("")
    + L.map((d, i) => `<circle r="${i === n ? 4 : 2.5}"${i === n ? ' class="hoy"' : ""} style="offset-path:path('${d}');animation-duration:${54 + i * 7 % 30}s;animation-delay:-${i * 17 % 54}s"/>`).join("") + "</svg>";
}
(function(){
  const c = document.getElementById("fondo"); let ancho = 0, q = 0;
  const mide = () => { q = 0; if(c.clientWidth !== ancho){ ancho = c.clientWidth; pintarFondo(); } };
  mide(); addEventListener("resize", () => { if(!q) q = requestAnimationFrame(mide); });
  if("IntersectionObserver" in window) new IntersectionObserver(e => c.classList.toggle("quieto", !e[0].isIntersecting)).observe(c);
})();

/* ------------------------------------------------ RECUADRO «DETALLES»
   Para lo que no tiene página propia. Sale del campo `detalle` de la pieza en contenido.js. */
let detalleOrigen = null;

function openDetalle(key, origen){
  const [grupo, idx] = key.split(":");
  const p = (CONTENIDO[grupo] || [])[+idx];
  if(!p || !p.detalle) return;
  const box = document.getElementById("detalleBox");
  box.innerHTML = `
    <button type="button" class="modal-close" id="detalleClose" aria-label="${esc(t("btn_close"))}">✕</button>
    <h3 class="modal-title" id="detalleTitulo">${esc(T(p.titulo))}</h3>
    <p class="modal-sub">${esc(T(p.etiqueta))}</p>
    ${p.detalle.map(b => `
      <div class="modal-block">
        <h4 class="rot">${esc(T(b.titulo))}</h4>
        <ul>${b.items.map(x => `<li>${esc(T(x))}</li>`).join("")}</ul>
      </div>`).join("")}
    <div class="modal-foot">
      ${p.url ? `<a href="${p.url}" ${destino(p.url)} class="btn primary">${esc(t(etiquetaBoton(grupo, p)))}</a>` : ""}
      <button type="button" class="btn" id="detalleCerrar">${esc(t("btn_close"))}</button>
    </div>`;
  if(window.JDC) JDC.textos();   /* aviso en los enlaces a otros sitios */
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
  const more = e.target.closest("[data-detalle]");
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
