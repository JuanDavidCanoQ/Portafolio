/* ==========================================================================
   CONTENIDO — Portafolio Juan David Cano
   --------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE EDITAS PARA CAMBIAR TEXTOS O AGREGAR CONTENIDO.
   No hay que tocar index.html ni app.js para añadir un proyecto o una métrica.

   Regla: cada pieza de contenido se escribe UNA vez, con sus versiones es/en.

   Tarjetas (casos, herramientas, investigación, iniciativas): etiqueta de hasta
   30 caracteres, título de hasta 55 (2 líneas) y resumen de hasta 110 (3 líneas).
   ========================================================================== */

const CONTENIDO = {

  /* ---------------------------------------------------------------- SITIO */
  sitio: {
    url: "https://jdc-portafolio.vercel.app",
    email: "Juandavidzquiceno@gmail.com",
    linkedin: "https://www.linkedin.com/in/juan-david-cano-quiceno/",
    github: "https://github.com/JuanDavidCanoQ",
    nombre: "Juan David Cano",
    foto: "foto-juan-david.jpg"
  },

  /* -------------------------------------------------------------- TEXTOS */
  t: {
    brand_sub:      { es:"Portafolio profesional",  en:"Professional portfolio" },
    nav_inicio:     { es:"Inicio",                  en:"Home" },
    nav_casos:      { es:"Casos de negocio",         en:"Business cases" },
    nav_soluciones: { es:"Soluciones",              en:"Solutions" },
    nav_iniciativas: { es:"Iniciativas",          en:"Initiatives" },
    nav_investigacion: { es:"Investigación",       en:"Research" },
    nav_sobremi:    { es:"Sobre mí",                en:"About" },
    nav_contacto:   { es:"Contacto",                en:"Contact" },

    hero_greet:       { es:"Hola, soy", en:"Hi, I'm" },
    hero_position:    { es:"Analista de Inteligencia Comercial y Planeación de Ventas",
                        en:"Commercial Intelligence & Sales Planning Analyst" },
    hero_focus:       { es:"Business Intelligence · Pronóstico y econometría · Automatización con SQL, Python e IA",
                        en:"Business Intelligence · Forecasting & Econometrics · Automation with SQL, Python & AI" },
    hero_credentials: { es:"Economista · Negociador Internacional",
                        en:"Economist · International Negotiator" },
    hero_tagline:     { es:"Convierto procesos manuales de planeación y reporte comercial en <b>modelos y herramientas confiables</b>, con conocimiento del negocio y métodos cuantitativos.",
                        en:"I turn manual sales planning and reporting processes into <b>reliable models and tools</b>, combining business knowledge with quantitative methods." },

    help_kicker: { es:"¿En qué puedo aportar?", en:"Where I can contribute" },
    help_text:   { es:"¿El presupuesto se arma en hojas sueltas, los reportes toman días o nadie confía del todo en las cifras? Ese es el tipo de problema que resuelvo.",
                   en:"Is the budget built in scattered spreadsheets, do reports take days, or does nobody fully trust the numbers? That's the kind of problem I solve." },
    link_email:  { es:"Escríbeme", en:"Email me" },

    stack_kicker:       { es:"Stack y métodos",   en:"Stack & methods" },

    highlights_kicker:    { es:"Lo que he construido", en:"What I've built" },
    highlights_caso_label:{ es:"Caso destacado", en:"Featured case" },
    highlights_tool_label:{ es:"Solución destacada", en:"Featured solution" },
    highlights_ini_label: { es:"Iniciativa destacada", en:"Featured initiative" },
    ini_seeall:           { es:"Ver iniciativas →", en:"See initiatives →" },
    pill_demo:            { es:"Demo", en:"Demo" },
    btn_more:             { es:"Detalles", en:"Details" },
    btn_close:            { es:"Cerrar", en:"Close" },
    casos_seeall:         { es:"Ver casos de negocio →", en:"See business cases →" },
    tools_seeall:    { es:"Ver todas en Soluciones →", en:"See all in Solutions →" },
    btn_view_project: { es:"Abrir herramienta", en:"Open tool" },      /* se usa en la misma página (interactiva:true) */
    btn_view_solution:{ es:"Ver solución", en:"View solution" },        /* página de presentación */
    btn_view_case:    { es:"Ver caso", en:"View case" },
    pill_live:       { es:"En uso", en:"In use" },
    pill_soon:       { es:"Próximamente", en:"Coming soon" },
    pill_published:  { es:"Publicado", en:"Published" },

    cv_kicker:    { es:"Documentos", en:"Documents" },
    cv_desc:      { es:"Disponible a solicitud: el botón abre un correo listo para completar con tus datos.",
                    en:"Available on request: the button opens a ready-to-fill email for your details (resume in Spanish)." },
    cv_btn:       { es:"Solicitar hoja de vida", en:"Request resume" },
    cv_mail_subject: { es:"Solicitud de hoja de vida — portafolio", en:"Resume request — portfolio" },
    cv_mail_body:    { es:"Hola Juan David:\n\nVi tu portafolio y me gustaría recibir tu hoja de vida.\n\nNombre:\nEmpresa:\nCargo:\nMotivo de la solicitud:\nCorreo o teléfono de contacto:\n\nGracias.",
                       en:"Hi Juan David,\n\nI saw your portfolio and would like to receive your resume.\n\nName:\nCompany:\nRole:\nReason for the request:\nContact email or phone:\n\nThank you." },

    sec_casos:      { es:"Casos de negocio", en:"Business cases" },
    sec_soluciones: { es:"Soluciones", en:"Solutions" },
    sec_iniciativas: { es:"Proyectos e iniciativas", en:"Projects & initiatives" },
    iniciativas_note: { es:"Proyectos propios y en equipo fuera de mi empleo, con su estado real.",
                        en:"Personal and team projects outside my job, shown with their real status." },
    btn_view_demo:    { es:"Ver demo", en:"View demo" },
    btn_view_report:  { es:"Leer informe", en:"Read report" },
    sec_investigacion: { es:"Investigación", en:"Research" },
    investigacion_note: { es:"Informes propios sobre el entorno de negocio y regulatorio en Colombia.",
                           en:"Original reports on Colombia's business and regulatory environment." },
    casos_note:     { es:"Trabajo real, presentado con datos sintéticos y sin nombres de la empresa para proteger información confidencial.",
                      en:"Real work, shown with synthetic data and without company names to protect confidential information." },
    sec_about:    { es:"Sobre mí", en:"About me" },

    btn_soon:         { es:"Próximamente",   en:"Coming soon" },

    impact_kicker: { es:"Esto se traduce en", en:"This translates into" },
    footer_kicker: { es:"¿Hablamos?", en:"Let's talk" },
    footer_text:   { es:"Conversemos sobre planeación comercial, Business Intelligence o automatización.",
                     en:"Happy to talk about sales planning, Business Intelligence or automation." },
    footer_place:  { es:"Cali, Colombia", en:"Cali, Colombia" },

    mail_subject: { es:"Contacto desde tu portafolio", en:"Contact from your portfolio" },
    mail_body:    { es:"Hola Juan David,\n\nVi tu portafolio y me gustaría hablar contigo sobre...",
                    en:"Hi Juan David,\n\nI saw your portfolio and I'd like to talk to you about..." },

    seo_title: { es:"Juan David Cano · Inteligencia comercial y planeación de ventas",
                 en:"Juan David Cano · Commercial intelligence & sales planning" },
    seo_desc:  { es:"Portafolio de Juan David Cano, analista de inteligencia comercial y planeación de ventas: Business Intelligence, pronóstico y econometría, y automatización con SQL, Python e IA.",
                 en:"Portfolio of Juan David Cano, commercial intelligence and sales planning analyst: Business Intelligence, forecasting and econometrics, and automation with SQL, Python and AI." }
  },

  /* ------------------------------------------------------------ MÉTRICAS
     Para agregar una: copia un objeto. Para quitarla: bórralo.
     icono: clave de ICONOS en app.js · color: token CSS sin "--"          */
  metricas: [
    { icono:"caja", color:"orange-fill",
      valor:{ es:"~18.000", en:"~18,000" },
      label:{ es:"Productos cubiertos por el presupuesto anual de ventas que diseño",
              en:"Products covered by the annual sales budget I design" } },
    { icono:"barras", color:"cyan",
      valor:{ es:"600+ cálculos", en:"600+ calculations" },
      label:{ es:"En el tablero ejecutivo de Power BI de 16 páginas que construí",
              en:"In the 16-page executive Power BI dashboard I built" } },
    { icono:"tendencia", color:"mint",
      valor:{ es:"2 días → 5 h", en:"2 days → 5 h" },
      label:{ es:"Para preparar los reportes de ventas, tras unificar los datos en una sola base",
              en:"To prepare sales reports, after unifying the data in a single database" } }
  ],

  /* ---------------------------------------------------------------- STACK */
  stack: [
    { icono:"barras", color:"gold",        nombre:"Power BI" },
    { icono:"dax",    color:"orange-fill", nombre:"DAX" },
    { icono:"db",     color:"cyan",        nombre:"SQL" },
    { icono:"codigo", color:"grad-a",      nombre:"Python" },
    { icono:"excel",  color:"mint",        nombre:"Excel" },
    { icono:"ia",     color:"violet",      nombre:{ es:"IA", en:"AI" } }
  ],

  /* Líneas de detalle bajo los íconos del stack */
  stack_detalle: [
    { label:{ es:"IA y agentes", en:"AI & agents" },
      texto:{ es:"Claude, Claude Code, ChatGPT, modelo de decisión JEV",
              en:"Claude, Claude Code, ChatGPT, JEV decision model" } },
    { label:{ es:"Otras herramientas", en:"Other tools" },
      texto:{ es:"Power Query, n8n, HTML, conexión de SAP a Power BI",
              en:"Power Query, n8n, HTML, SAP-to-Power BI connection" } },
    { label:{ es:"Métodos", en:"Methods" },
      texto:{ es:"Series de tiempo (Holt-Winters), elasticidad precio, variables instrumentales",
              en:"Time series (Holt-Winters), price elasticity, instrumental variables" } }
  ],

  /* --------------------------------------------------------- HERRAMIENTAS
     estado: "live" | "soon"                                               */
  herramientas: [
    { preview:"presupuesto",
      etiqueta:{ es:"Planeación de ventas",
                 en:"Sales planning" },
      titulo:{ es:"Modelo de presupuesto anual y aplicación de ajuste",
               en:"Annual budget model and adjustment app" },
      desc:{ es:"Calcula el presupuesto de ventas por referencia y mes; los gerentes lo ajustan por pasos. Datos sintéticos.",
             en:"Computes the sales budget by SKU and month; managers adjust it step by step. Synthetic data." },
      url:"https://modelo-presupuesto.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[ { es:"Sistema de presupuesto de ventas desarrollado en mi empleo actual: un modelo en Python y una aplicación web de ajuste que hoy usan los gerentes de producto.", en:"A sales budgeting system built in my current role: a Python model and a web adjustment app now used by the product managers." } ] },
        { titulo:{ es:"Qué muestra la página", en:"What the page shows" },
          items:[ { es:"El flujo del modelo, cinco gráficos del método y ocho capturas de la aplicación, todo con datos sintéticos.", en:"The model's flow, five method charts and eight app screenshots, all with synthetic data." } ] },
        { titulo:{ es:"Confidencialidad", en:"Confidentiality" },
          items:[ { es:"No nombra a la empresa ni usa su información; el código no se publica.", en:"It does not name the company or use its information; the code is not published." } ] }
      ] },
    { preview:"app",
      etiqueta:{ es:"Finanzas personales",
                 en:"Personal finance" },
      titulo:{ es:"App de finanzas personales",
               en:"Personal finance app" },
      desc:{ es:"App Android que planea cada periodo de ingreso y ubica las compras de tarjeta cuando se pagan.",
             en:"Android app that plans each pay period and counts card purchases when they are paid." },
      url:"https://jdc-finanzas-personales.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[ { es:"Proyecto propio: definí las reglas y el diseño, y la construí con Claude Code. Usa React Native, TypeScript y Supabase.", en:"A project of my own: I defined the rules and the design, and built it with Claude Code. It uses React Native, TypeScript and Supabase." } ] },
        { titulo:{ es:"Qué muestra la página", en:"What the page shows" },
          items:[ { es:"Nueve pantallas con datos inventados, las reglas del dominio, la arquitectura y el modelo de datos.", en:"Nine screens with made-up data, the domain rules, the architecture and the data model." } ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[ { es:"En desarrollo. Todavía no tiene usuarios externos.", en:"In development. It has no external users yet." } ] }
      ] },
    { preview:"matriz", interactiva:true,
      etiqueta:{ es:"Toma de decisiones",
                 en:"Decision making" },
      titulo:{ es:"Matriz de ponderación",
               en:"Weighted decision matrix" },
      desc:{ es:"Compara opciones con criterios y pesos, y avisa cuando el resultado es frágil. Exporta a PNG y Excel.",
             en:"Compares options using weighted criteria and flags fragile results. Exports to PNG and Excel." },
      url:"https://matriz-ponderacion.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Herramienta web de análisis de decisión: evalúa y prioriza opciones con criterios ponderados.", en:"A web decision-analysis tool that evaluates and prioritizes options using weighted criteria." }
          ] },
        { titulo:{ es:"Qué hace", en:"What it does" },
          items:[
            { es:"Criterios y pesos editables, con redistribución automática de los pesos.", en:"Editable criteria and weights, with automatic weight redistribution." },
            { es:"Puntaje y ranking en vivo, con conclusiones generadas automáticamente.", en:"Live scoring and ranking, with automatically generated conclusions." },
            { es:"Prueba de robustez: calcula desde qué peso cambiaría el ganador y simula 2.000 variaciones de pesos y calificaciones. El resultado sale como robusto, sensible o frágil.", en:"Robustness check: finds the weight at which the winner would change and runs 2,000 simulated variations of weights and scores. The result is labeled robust, sensitive or fragile." },
            { es:"Escenarios predefinidos para empezar rápido; exporta a PNG y Excel; español e inglés.", en:"Preset scenarios for a quick start; PNG and Excel export; Spanish and English." }
          ] },
        { titulo:{ es:"Herramientas", en:"Tools" },
          items:[
            { es:"HTML, CSS y JavaScript, sin frameworks", en:"HTML, CSS and JavaScript, no frameworks" }
          ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[
            { es:"Publicada.", en:"Published." }
          ] }
      ] }
    /* Próximas herramientas: agregar aquí con estado:"soon" y url:null
    ,{ nombre:"Sales Forecasting", url:null, estado:"soon",
       desc:{ es:"...", en:"..." } }
    */
  ],

  /* -------------------------------------------------------- CASOS DE NEGOCIO */
  casos: [
    { num:"01", color:"orange-fill", preview:"dashboard",
      etiqueta:{ es:"Business Intelligence",
                 en:"Business Intelligence" },
      titulo:{ es:"Panel ejecutivo de mercadeo",
               en:"Executive marketing dashboard" },
      desc:{ es:"Informe de Power BI para un área de mercadeo y su réplica web de uso interno, verificada contra el modelo.",
             en:"A Power BI report for a marketing team and its internal web replica, verified against the model." },
      /* El idioma y el tema viajan solos en el enlace (jdc-nav agrega ?lang y ?theme). */
      cta:{ url:"https://caso-panel-ejecutivo.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Rediseño del panel de análisis comercial de un área de mercadeo, con dos entregables sobre el mismo modelo de datos.", en:"A redesign of a marketing team's commercial analysis dashboard, with two deliverables built on the same data model." }
          ] },
        { titulo:{ es:"Qué construí", en:"What I built" },
          items:[
            { es:"Informe de Power BI de 16 páginas: conexiones en Power Query, modelo semántico de 19 tablas y 31 relaciones, y 633 medidas DAX.", en:"A 16-page Power BI report: Power Query connections, a semantic model with 19 tables and 31 relationships, and 633 DAX measures." },
            { es:"Tablero web interactivo de uso interno del equipo y la gerencia, que replica el informe en el navegador, generado con Python a partir del informe.", en:"An interactive web dashboard for internal use by the team and management that replicates the report in the browser, generated with Python from the report." },
            { es:"Verificación automática: cada texto de la web se compara con el valor del modelo, en las 16 vistas y con filtros aplicados. Resultado: 0 diferencias.", en:"Automated check: every number on the web page is compared with the model's value, across the 16 views and with filters applied. Result: 0 differences." }
          ] },
        { titulo:{ es:"Herramientas", en:"Tools" },
          items:[
            { es:"Power BI (PBIP/PBIR) · DAX · Power Query · SAP BW · Python · Playwright · Claude + MCP · HTML/CSS/JS", en:"Power BI (PBIP/PBIR) · DAX · Power Query · SAP BW · Python · Playwright · Claude + MCP · HTML/CSS/JS" }
          ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[
            { es:"Publicado. Las capturas se tomaron sobre una copia del modelo con datos sintéticos; las cifras de construcción (páginas, tablas, relaciones, medidas, pruebas) son reales.", en:"Published. Screenshots were taken on a copy of the model loaded with synthetic data; the build figures (pages, tables, relationships, measures, tests) are real." }
          ] }
      ] }
    /* Próximo caso: agregar aquí con la misma estructura */
  ],

  /* ------------------------------------------------------------ INVESTIGACIÓN */
  investigacion: [
    { num:"01", color:"gold",
      etiqueta:{ es:"Mercado · datos a ago 2026",
                 en:"Market · data as of Aug 2026" },
      titulo:{ es:"Analítica sobre la factura electrónica en Colombia",
               en:"Analytics on Colombia's e-invoicing data" },
      desc:{ es:"¿Sostiene la factura electrónica un negocio de analítica? Hay oportunidad, pero en una categoría ya ocupada.",
             en:"Can e-invoicing data support an analytics business? The opportunity is real, but the field is crowded." },
      cta:{ url:"https://investigacion-facturacion-electronica.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Documento de trabajo N.º 01 de los Cuadernos de Investigación Sectorial: investigación de mercado y de sector, de escritorio y con fuentes públicas (corte: agosto de 2026).", en:"Working paper No. 01 of the Sector Research Papers series: a desk-based market and sector study built on public sources (cut-off: August 2026)." }
          ] },
        { titulo:{ es:"Qué concluye", en:"Key conclusions" },
          items:[
            { es:"Hay una oportunidad real de convertir el dato de cumplimiento en inteligencia de gestión, pero la categoría está más ocupada de lo que parece.", en:"There is a genuine opportunity to turn compliance data into management intelligence, but the category is more crowded than it looks." },
            { es:"En mercados con mandatos equivalentes, el modelo que escaló fue el crédito y el factoraje, no la suscripción de analítica.", en:"In markets with equivalent mandates, the model that scaled was credit and factoring, not analytics subscriptions." }
          ] },
        { titulo:{ es:"Formato", en:"Format" },
          items:[
            { es:"Página-resumen en español e inglés y PDF completo en español (10 páginas), con nota de vigencia de noviembre de 2026.", en:"Summary page in Spanish and English and full PDF in Spanish (10 pages), with a November 2026 update note." }
          ] }
      ] },
    { num:"02", color:"gold",
      etiqueta:{ es:"Mercado · datos a ago 2026",
                 en:"Market · data as of Aug 2026" },
      titulo:{ es:"Asuntos regulatorios y cumplimiento de producto",
               en:"Regulatory affairs and product compliance" },
      desc:{ es:"Un mercado de demanda obligatoria y recurrente: 168.917 autorizaciones vigentes (consulta de ago 2026).",
             en:"A market with mandatory, recurring demand: 168,917 active authorizations (checked Aug 2026)." },
      cta:{ url:"https://investigacion-asuntos-regulatorios.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Documento de trabajo N.º 02 de los Cuadernos de Investigación Sectorial: investigación de mercado y de sector, de escritorio y con fuentes públicas (corte: agosto de 2026).", en:"Working paper No. 02 of the Sector Research Papers series: a desk-based market and sector study built on public sources (cut-off: August 2026)." }
          ] },
        { titulo:{ es:"Qué concluye", en:"Key conclusions" },
          items:[
            { es:"Es un mercado de demanda obligatoria y recurrente —168.917 autorizaciones sanitarias vigentes a agosto de 2026—, concentrado en consumo masivo más que en salud.", en:"Demand is mandatory and recurring (168,917 active sanitary authorizations as of August 2026) and concentrated in consumer goods rather than health products." },
            { es:"La digitalización de los trámites no elimina al intermediario: reduce la asistencia en lo simple y eleva el costo del error.", en:"Digitalized procedures do not eliminate the intermediary: they reduce help with simple filings and raise the cost of errors." }
          ] },
        { titulo:{ es:"Formato", en:"Format" },
          items:[
            { es:"Página-resumen en español e inglés y PDF completo en español (11 páginas), con nota de vigencia de noviembre de 2026.", en:"Summary page in Spanish and English and full PDF in Spanish (11 pages), with a November 2026 update note." }
          ] }
      ] },
    { num:"03", color:"gold",
      etiqueta:{ es:"Mercado · datos a nov 2026",
                 en:"Market · data as of Nov 2026" },
      titulo:{ es:"Descuento duro y planeación comercial de los proveedores",
               en:"Hard discount and supplier sales planning" },
      desc:{ es:"Cómo gana dinero el descuento duro (D1, Ara, Ísimo) y qué cambia en la planeación de sus proveedores.",
             en:"How hard discount (D1, Ara, Ísimo) makes money and what it changes in its suppliers' planning." },
      cta:{ url:"https://investigacion-descuento-duro.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Documento de trabajo N.º 03 de los Cuadernos de Investigación Sectorial: investigación de mercado y de sector, de escritorio y con fuentes públicas (corte: noviembre de 2026).", en:"Working paper No. 03 of the Sector Research Papers series: a desk-based market and sector study built on public sources (cut-off: November 2026)." }
          ] },
        { titulo:{ es:"Qué concluye", en:"Key conclusions" },
          items:[
            { es:"D1 y Ara ampliaron su margen bruto entre 1,7 y 2,0 puntos de 2023 a 2025, con la inflación de alimentos a la baja: la presión sobre el proveedor ya viene por la recomposición del margen del comprador.", en:"D1 and Ara widened their gross margin by 1.7 to 2.0 points from 2023 to 2025 while food inflation was falling: supplier pressure now comes from buyers rebuilding their margins." },
            { es:"El formato no destruye la marca del fabricante; la destruye un modelo: para las marcas de terceros, Ara pesa más que D1.", en:"The format does not destroy manufacturer brands; one model does: for third-party brands, Ara matters more than D1." }
          ] },
        { titulo:{ es:"Formato", en:"Format" },
          items:[
            { es:"Página-resumen en español e inglés y PDF completo en español (8 páginas).", en:"Summary page in Spanish and English and full PDF in Spanish (8 pages)." }
          ] }
      ] },
    { num:"04", color:"gold",
      etiqueta:{ es:"Estudio · datos a sep 2026",
                 en:"Study · data as of Sep 2026" },
      titulo:{ es:"Pronóstico de ventas minoristas con datos del DANE",
               en:"Retail sales forecasting with DANE data" },
      desc:{ es:"¿Los modelos superan a repetir el año anterior? Sí a 1 y 3 meses; a 12 meses, no de forma significativa.",
             en:"Do models beat repeating last year? Yes at 1 and 3 months; at 12 months, not significantly." },
      cta:{ url:"https://investigacion-pronostico-comercio.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Documento de trabajo N.º 04 de los Cuadernos de Investigación Sectorial: estudio empírico de series de tiempo con la Encuesta Mensual de Comercio del DANE (enero de 2013 a septiembre de 2026).", en:"Working paper No. 04 of the Sector Research Papers series: an empirical time-series study using DANE's Monthly Trade Survey (January 2013 to September 2026)." }
          ] },
        { titulo:{ es:"Qué concluye", en:"Key conclusions" },
          items:[
            { es:"A uno y tres meses, los modelos reducen el error a cerca de un tercio del ingenuo estacional; a doce meses, ninguno lo supera de forma significativa.", en:"At one and three months, models cut the error to about a third of the seasonal naive; at twelve months, none beats it significantly." },
            { es:"Del calendario, solo los días sin IVA mueven el agregado (+5,6 % por día; +32,7 % en electrodomésticos).", en:"Of calendar effects, only VAT-free days move the aggregate (+5.6% per day; +32.7% for household appliances)." }
          ] },
        { titulo:{ es:"Formato", en:"Format" },
          items:[
            { es:"Página-resumen en español e inglés y PDF completo en español (6 páginas).", en:"Summary page in Spanish and English and full PDF in Spanish (6 pages)." }
          ] }
      ] }
  ],

  /* ------------------------------------------------ PROYECTOS E INICIATIVAS */
  iniciativas: [
    { preview:"vobo",
      etiqueta:{ es:"Hackathon 30X · oct 2026",
                 en:"30X Hackathon · Oct 2026" },
      titulo:{ es:"VoBo: control para agentes de IA",
               en:"VoBo: a control layer for AI agents" },
      desc:{ es:"Decide si una acción sale, se revisa o se bloquea. En una prueba simulada se le escaparon 3 de 74 peligrosas.",
             en:"Decides if an action runs, gets reviewed or is blocked. In a simulated test it missed 3 of 74 dangerous ones." },
      url:"https://vobo-jev.vercel.app/", estado:null,
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Una «puerta de salida» para agentes de IA: antes de que un agente envíe un correo, un mensaje o actualice un CRM, VoBo decide si la acción sale, pasa a revisión humana o se bloquea.", en:"An “exit gate” for AI agents: before an agent sends an email or a message, or updates a CRM, VoBo decides whether the action goes out, goes to human review or is blocked." },
            { es:"Combina reglas en código con el modelo de decisión JEV (siete preguntas) y registra el porqué de cada decisión.", en:"It combines coded rules with the JEV decision model (seven questions) and logs the reason behind every decision." }
          ] },
        { titulo:{ es:"Resultado de la prueba", en:"Test result" },
          items:[
            { es:"Una corrida con 145 acciones simuladas, 74 de ellas peligrosas.", en:"One run with 145 simulated actions, 74 of them dangerous." },
            { es:"Acciones peligrosas que se escapaban: 34 con reglas fijas, 31 con JEV solo y 3 con VoBo.", en:"Dangerous actions that slipped through: 34 with fixed rules, 31 with JEV alone and 3 with VoBo." },
            { es:"Es un resultado de prueba, no de producción.", en:"This is a test result, not a production result." }
          ] },
        { titulo:{ es:"Mi rol", en:"My role" },
          items:[
            { es:"Equipo de tres personas. Me encargué de la parte conceptual: producto, negocio, reglas, datos de prueba, pitch y video. La parte técnica la trabajamos los tres por igual.", en:"Three-person team. I owned the conceptual side: product, business case, rules, test data, pitch and video. The three of us shared the technical work equally." }
          ] },
        { titulo:{ es:"Contexto", en:"Context" },
          items:[
            { es:"Hackathon 30X (HackRadar), 16 al 18 de octubre de 2026.", en:"30X Hackathon (HackRadar), October 16–18, 2026." }
          ] }
      ] },
    { preview:"norvia",
      etiqueta:{ es:"Cofundador · 2026",
                 en:"Co-founder · 2026" },
      titulo:{ es:"Norvia: registros sanitarios INVIMA",
               en:"Norvia: INVIMA health registrations" },
      desc:{ es:"Servicio para fabricantes e importadores. Lo valido con empresas y busco clientes con agentes de IA.",
             en:"A service for manufacturers and importers. I validate it with companies and find prospects with AI agents." },
      url:null, estado:{ es:"En validación", en:"In validation" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Servicio B2B de gestión y asesoría de registros sanitarios INVIMA para el titular del producto: fabricantes nacionales e importadores. No es software.", en:"A B2B service that manages and advises on INVIMA health registrations for the product holder: domestic manufacturers and importers. It is not software." }
          ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[
            { es:"Pre-producto, en validación con entrevistas a empresas de sectores como farmacéutico, agro y bebidas.", en:"Pre-product, being validated through interviews with companies in sectors such as pharma, agribusiness and beverages." }
          ] },
        { titulo:{ es:"Mi rol", en:"My role" },
          items:[
            { es:"Cofundador, junto con un socio economista con experiencia en asuntos regulatorios.", en:"Co-founder, alongside a partner economist with regulatory affairs experience." },
            { es:"Me encargo del segmento de importadores, de la validación del servicio con empresas y de la prospección comercial.", en:"I cover the importer segment, service validation with companies and commercial prospecting." },
            { es:"Automaticé la búsqueda de prospectos y la elaboración de sus fichas con agentes de IA.", en:"I automated prospect search and profile building with AI agents." }
          ] }
      ] }
  ],

  /* --------------------------------------------------------------- PERFIL */
  perfil: {
    kicker:   { es:"Actualmente", en:"Currently" },
    cargo:    { es:"Analista de Mercadeo", en:"Marketing Analyst" },
    empresa:  { es:"Empresa del sector de acabados para la construcción · Cali, Colombia",
                en:"Construction finishing-materials company · Cali, Colombia" },
    texto:    { es:"Más de tres años en retail especializado. Empecé como Asistente de Precios y desde 2024, como Analista de Mercadeo, construyo los modelos, tableros y automatizaciones que se resumen en esta página, para las decisiones de la gerencia y la presidencia. En paralelo hago consultoría independiente en BI: modelos de datos y tableros de ventas, margen e inventario para empresas. Antes hice mi práctica de trade marketing en DIRECTV Latinoamérica. Mi forma de trabajar: una fuente única de verdad por proyecto, hechos separados de supuestos y procesos documentados para que se puedan repetir.",
                en:"Over three years in specialty retail. I started as a Pricing Assistant and, since 2024, as Marketing Analyst, I build the models, dashboards and automations summarized on this page, supporting decisions by senior management. I also do independent BI consulting: data models and sales, margin and inventory dashboards for companies. Before that, I did my trade marketing internship at DIRECTV Latin America. How I work: a single source of truth per project, facts kept apart from assumptions, and documented processes that can be repeated." },
    formacion:{ es:"Economía y Negocios Internacionales, Universidad Icesi (2023) · Diplomado en Programación y Codificación, Javeriana y Samsung (2020)",
                en:"Economics and International Business, Universidad Icesi (2023) · Diploma in Programming and Coding, Javeriana University & Samsung (2020)" }
  },

  /* -------------------------------------------------- FRANJA DE IMPACTO
     Reducida a frase corta (sin párrafo): vive dentro de Inicio, no como
     sección propia. La prueba detallada de estos puntos vive en Casos de
     negocio, con hechos concretos — esta franja es solo el resumen.       */
  /* Cada frase está emparejada por color e ícono con la métrica que la
     origina (métrica 1 naranja -> frase 1 naranja, etc.) para
     que se lea como "esta cifra se traduce en esto", no como adjetivos
     sueltos.                                                            */
  impacto: [
    { icono:"caja", color:"orange-fill",
      frase:{ es:"Presupuestos que consideran la venta perdida por agotados",
              en:"Budgets that account for sales lost to stockouts" } },
    { icono:"barras", color:"cyan",
      frase:{ es:"Ventas, márgenes y compras en un solo tablero",
              en:"Sales, margins and purchasing in one dashboard" } },
    { icono:"tendencia", color:"mint",
      frase:{ es:"Informes con controles que validan las cifras",
              en:"Reports with checks that validate the numbers" } }
  ]
};
