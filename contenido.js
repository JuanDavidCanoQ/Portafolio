/* ==========================================================================
   CONTENIDO — Portafolio Juan David Cano
   --------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE EDITAS PARA CAMBIAR TEXTOS O AGREGAR CONTENIDO.
   No hay que tocar index.html ni app.js para añadir un proyecto o una métrica.

   Regla: cada pieza de contenido se escribe UNA vez, con sus versiones es/en.

   Tarjetas (herramientas, investigación, iniciativas): etiqueta de hasta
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
    nav_dest:     { es:"Destacados",       en:"Featured" },
    nav_est:      { es:"Estadística",      en:"Statistics" },
    nav_inv:      { es:"Investigación",    en:"Research" },
    nav_mas:      { es:"Más trabajos",     en:"More work" },
    nav_hab:      { es:"Habilidades",      en:"Skills" },
    nav_sobremi:  { es:"Sobre mí",         en:"About" },
    nav_contacto: { es:"Contacto",         en:"Contact" },

    hero_position:{ es:"Analista de Inteligencia Comercial y Planeación de Ventas",
                    en:"Commercial Intelligence & Sales Planning Analyst" },
    hero_h1:      { es:"Convierto la planeación comercial manual en <em>modelos y herramientas confiables</em>",
                    en:"I turn manual sales planning into <em>reliable models and tools</em>" },
    hero_ver:     { es:"Ver mi trabajo", en:"See my work" },
    hero_alt:     { es:"Tres aplicaciones en un monitor, un portátil y un teléfono", en:"Three apps on a monitor, a laptop and a phone" },
    hero_pie:     { es:"Panel, presupuesto y finanzas", en:"Dashboard, budget and finance" },
    hero_pie2:    { es:"Aplicaciones propias, con datos sintéticos.", en:"My own apps, with synthetic data." },
    help_text:   { es:"¿El presupuesto se arma en hojas sueltas, los reportes toman días o nadie confía del todo en las cifras? Ese es el tipo de problema que resuelvo.",
                   en:"Is the budget built in scattered spreadsheets, do reports take days, or does nobody fully trust the numbers? That's the kind of problem I solve." },
    link_email:  { es:"Escríbeme", en:"Email me" },

    btn_more:             { es:"Detalles", en:"Details" },
    btn_close:            { es:"Cerrar", en:"Close" },
    btn_view_project: { es:"Ver herramienta", en:"View tool" },        /* página con la aplicación para usar (interactiva:true) */
    btn_view_solution:{ es:"Ver solución", en:"View solution" },        /* página de presentación */
    btn_view_case:    { es:"Ver caso", en:"View case" },
    cv_btn:       { es:"Solicitar hoja de vida", en:"Request resume" },
    cv_mail_subject: { es:"Solicitud de hoja de vida — portafolio", en:"Resume request — portfolio" },
    cv_mail_body:    { es:"Hola Juan David:\n\nVi tu portafolio y me gustaría recibir tu hoja de vida.\n\nNombre:\nEmpresa:\nCargo:\nMotivo de la solicitud:\nCorreo o teléfono de contacto:\n\nGracias.",
                       en:"Hi Juan David,\n\nI saw your portfolio and would like to receive your resume.\n\nName:\nCompany:\nRole:\nReason for the request:\nContact email or phone:\n\nThank you." },

    sec_dest:     { es:"Trabajo destacado", en:"Featured work" },
    dest_nota:    { es:"Los dos primeros nacieron de proyectos que hice en mi trabajo. Aquí están rehechos desde cero, con una empresa ficticia y datos sintéticos. El tercero es un estudio propio con datos públicos.",
                    en:"The first two started as projects I did at work. Here they are rebuilt from scratch, with a fictional company and synthetic data. The third is my own study, based on public data." },
    sec_est:      { es:"Estadística aplicada", en:"Applied statistics" },
    est_nota:     { es:"Seis preguntas de negocio respondidas con estadística, con gráficos que se pueden mover y el código en Python. Los datos son simulados: así se conoce la respuesta correcta y se puede comprobar si el método acierta.",
                    en:"Six business questions answered with statistics, with interactive charts and the Python code. The data is simulated, so the right answer is known and each method can be checked against it." },
    sec_inv:      { es:"Investigación", en:"Research" },
    inv_nota:     { es:"Cuatro estudios propios con datos públicos. Cada uno tiene una página de resumen, en español e inglés, y el informe completo en PDF.",
                    en:"Four studies of my own, based on public data. Each has a summary page in Spanish and English, and the full report as a PDF in Spanish." },
    sec_mas:      { es:"Más trabajos", en:"More work" },
    sec_hab:      { es:"Qué sé hacer y dónde verlo", en:"What I can do and where to see it" },
    sec_about:    { es:"Sobre mí", en:"About me" },
    kpi_nota:     { es:"Los dos tiempos son de mi experiencia laboral, redondeados. La comprobación es del panel de este portafolio, con datos sintéticos.",
                    en:"The two times come from my work experience, rounded. The check is from the dashboard in this portfolio, with synthetic data." },

    /* Sellos sobre cada imagen: de dónde salen los datos que se ven */
    sello_sint:   { es:"Datos sintéticos", en:"Synthetic data" },
    sello_pub:    { es:"Datos públicos",   en:"Public data" },
    sello_sim:    { es:"Prueba simulada",  en:"Simulated test" },
    sello_simd:   { es:"Datos simulados",  en:"Simulated data" },

    l_problema:   { es:"Problema",  en:"Problem" },
    l_pregunta:   { es:"Pregunta",  en:"Question" },
    l_hice:       { es:"Qué hice",  en:"What I did" },
    l_resultado:  { es:"Resultado", en:"Result" },
    filtro:              { es:"Filtrar por tipo", en:"Filter by type" },
    f_todo:              { es:"Todo",             en:"All" },
    f_herramientas:      { es:"Herramientas",     en:"Tools" },
    f_investigacion:     { es:"Investigación",    en:"Research" },
    f_iniciativas:       { es:"Iniciativas",      en:"Initiatives" },
    h_hab:        { es:"Habilidad",    en:"Skill" },
    h_donde:      { es:"Dónde se ve",  en:"Where to see it" },
    k_trayectoria:{ es:"Trayectoria",  en:"Experience" },
    k_formacion:  { es:"Formación",    en:"Education" },
    k_metodo:     { es:"Cómo trabajo", en:"How I work" },
    btn_view_demo:    { es:"Ver demo", en:"View demo" },
    btn_view_report:  { es:"Leer informe", en:"Read report" },
    btn_view_analysis:{ es:"Ver análisis", en:"View analysis" },

    btn_soon:         { es:"Próximamente",   en:"Coming soon" },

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
     Solo cifras marcadas «Sí» en Perfil-Profesional/04_Logros-y-cifras.md  */
  metricas: [
    { valor:{ es:"4 → 2 días", en:"4 → 2 days" },
      label:{ es:"Para un informe mensual, con un motor en Python que revisa las cifras",
              en:"For a monthly report, with a Python engine that checks the figures" } },
    { valor:{ es:"2 días → 5 h", en:"2 days → 5 h" },
      label:{ es:"Para preparar reportes recurrentes, tras unificar los datos en una sola base",
              en:"To prepare recurring reports, after unifying the data in a single database" } },
    { valor:{ es:"0 diferencias", en:"0 differences" },
      label:{ es:"En 18.866 comparaciones entre mi modelo de Power BI y un cálculo aparte en Python",
              en:"Across 18,866 comparisons between my Power BI model and a separate Python calculation" } }
  ],

  /* ---------------------------------------------------- TRABAJO DESTACADO
     Dos a cuatro piezas. a: problema o pregunta · b: qué hice · c: resultado
     (una o dos frases cada una) · imagen: clave de IMAGENES en app.js
     sello: sello_sint | sello_pub | sello_sim                              */
  destacados: [
    { color:"orange-fill", imagen:"panel", sello:"sello_sint",
      tipo:{ es:"Proyecto · Business Intelligence", en:"Project · Business Intelligence" },
      titulo:{ es:"Panel ejecutivo de ventas", en:"Executive sales dashboard" },
      estado:{ tono:"ok", es:"Publicado", en:"Published" },
      a:{ rotulo:"l_problema", es:"Un tablero suele mostrar cifras, pero no dice por qué cambiaron ni qué revisar primero.",
          en:"A dashboard usually shows figures, but not why they changed or what to review first." },
      b:{ es:"Un modelo en Power BI con tres informes, donde cada página responde una pregunta, y una versión web para usar.",
          en:"A Power BI model with three reports, where each page answers one question, and a web version to try." },
      c:{ es:"Los textos cambian solos con los datos. Un cálculo aparte en Python coincide con el modelo: 0 diferencias en 18.866 comparaciones.",
          en:"The text updates itself with the data. A separate Python calculation matches the model: 0 differences across 18,866 comparisons." },
      chips:["Power BI", "DAX", "Python"],
      url:"https://caso-panel-ejecutivo.vercel.app/", boton:"btn_view_case" },
    { color:"orange-fill", imagen:"presupuesto", sello:"sello_sint",
      tipo:{ es:"Proyecto · Planeación de ventas", en:"Project · Sales planning" },
      titulo:{ es:"Presupuesto de ventas que se puede ajustar", en:"A sales budget you can adjust" },
      estado:{ tono:"ok", es:"Publicado", en:"Published" },
      a:{ rotulo:"l_problema", es:"Cambiar una cifra del presupuesto en Excel puede descuadrar las demás, y después nadie recuerda por qué se cambió.",
          en:"Changing one budget figure in Excel can throw off the rest, and later nobody remembers why it changed." },
      b:{ es:"Una aplicación web que parte de una cifra calculada, muestra de dónde sale cada cambio y pide su motivo.",
          en:"A web app that starts from a calculated figure, shows where each change comes from and asks for its reason." },
      c:{ es:"Los totales siempre cuadran y cada cifra se puede explicar. Se descarga a Excel con fórmulas.",
          en:"Totals always add up and every figure can be explained. It downloads to Excel with formulas." },
      chips:["JavaScript", "Python", "Excel"],
      url:"https://modelo-presupuesto.vercel.app/", boton:"btn_view_case" },
    { color:"gold", imagen:"grafico_pronostico", sello:"sello_pub",
      tipo:{ es:"Investigación · Pronóstico", en:"Research · Forecasting" },
      titulo:{ es:"Pronóstico de ventas minoristas con datos del DANE", en:"Retail sales forecasting with DANE data" },
      estado:{ tono:"ok", es:"Publicado", en:"Published" },
      a:{ rotulo:"l_pregunta", es:"¿Los modelos superan a repetir el año anterior?", en:"Do models beat repeating last year?" },
      b:{ es:"Comparé cinco métodos en tres horizontes, siempre con datos que el modelo no había visto.",
          en:"I compared five methods over three horizons, always on data the model had not seen." },
      c:{ es:"Sí a uno y tres meses. A doce meses ninguno gana de forma significativa: conviene presupuestar con rangos.",
          en:"Yes at one and three months. At twelve months none wins significantly: it is better to budget with ranges." },
      chips:["SARIMA", { es:"Validación fuera de muestra", en:"Out-of-sample testing" }],
      url:"https://investigacion-pronostico-comercio.vercel.app/", boton:"btn_view_report" }
  ],

  /* Gráfico del tercer destacado: error medio (MAPE) sin pandemia, del informe 04 */
  grafico_pronostico: {
    nota:{ es:"Error medio, sin contar la pandemia. Datos del DANE.", en:"Average error, excluding the pandemic. DANE data." },
    grupos:[
      { titulo:{ es:"Error a un mes", en:"One-month error" }, barras:[
        { nombre:{ es:"Modelos", en:"Models" }, min:2.2, max:2.6, texto:{ es:"2,2 a 2,6 %", en:"2.2 to 2.6%" }, color:"gold" },
        { nombre:{ es:"Repetir el año anterior", en:"Repeating last year" }, min:6.2, max:6.2, texto:{ es:"6,2 %", en:"6.2%" }, color:"text-faint" } ] },
      { titulo:{ es:"Error a doce meses", en:"Twelve-month error" }, barras:[
        { nombre:{ es:"Todos los métodos", en:"All methods" }, min:6.2, max:6.7, texto:{ es:"6,2 a 6,7 %", en:"6.2 to 6.7%" }, color:"gold" } ] }
    ]
  },

  /* ---------------------------------------------------------- HABILIDADES
     Cada una con la pieza donde se comprueba. url es opcional.             */
  habilidades: [
    { nombre:"Power BI, DAX, Power Query", pruebas:[
      { url:"https://caso-panel-ejecutivo.vercel.app/", texto:{ es:"Panel ejecutivo", en:"Executive dashboard" }, nota:{ es:"modelo semántico, tres informes y código abierto a revisión", en:"semantic model, three reports and code open for review" } } ] },
    { nombre:"Python", pruebas:[
      { url:"https://caso-panel-ejecutivo.vercel.app/", texto:{ es:"Panel ejecutivo", en:"Executive dashboard" }, nota:{ es:"comprobación de 76 medidas", en:"check of 76 measures" } },
      { url:"https://quiebres-inventario.vercel.app/", texto:{ es:"Quiebres de inventario", en:"Inventory stockouts" }, nota:{ es:"datos sintéticos y revisión de los cálculos", en:"synthetic data and calculation checks" } } ] },
    { nombre:"SQL", pruebas:[
      { url:"https://quiebres-inventario.vercel.app/#codigo", texto:{ es:"Quiebres de inventario", en:"Inventory stockouts" }, nota:{ es:"cálculo completo con el código a la vista", en:"full calculation with the code in view" } },
      { texto:{ es:"Reportes recurrentes", en:"Recurring reports" }, nota:{ es:"datos unificados en una sola base; de 2 días a 5 horas", en:"data unified in a single database; from 2 days to 5 hours" } },
      { url:"https://jdc-finanzas-personales.vercel.app/", texto:{ es:"App de finanzas", en:"Finance app" }, nota:{ es:"modelo de datos en Postgres", en:"data model in Postgres" } } ] },
    { nombre:{ es:"Pronóstico", en:"Forecasting" }, pruebas:[
      { url:"https://investigacion-pronostico-comercio.vercel.app/", texto:{ es:"Ventas minoristas", en:"Retail sales" }, nota:{ es:"cinco métodos, probados fuera de muestra", en:"five methods, tested out of sample" } },
      { url:"https://simulador-pronostico.vercel.app/", texto:{ es:"Simulador", en:"Simulator" }, nota:{ es:"mide el error antes de presupuestar", en:"measures the error before budgeting" } } ] },
    { nombre:{ es:"Estadística", en:"Statistics" }, pruebas:[
      { url:"proyectos/precio/", texto:{ es:"Elasticidad de precio", en:"Price elasticity" }, nota:{ es:"modelo bayesiano jerárquico", en:"hierarchical Bayesian model" } },
      { url:"proyectos/permanencia/", texto:{ es:"Cuánto dura un cliente", en:"How long customers stay" }, nota:{ es:"supervivencia", en:"survival analysis" } },
      { url:"proyectos/obra/", texto:{ es:"Plazo y costo de una obra", en:"Construction time and cost" }, nota:{ es:"simulación de Monte Carlo", en:"Monte Carlo simulation" } },
      { url:"proyectos/experimento/", texto:{ es:"Prueba A/B", en:"A/B test" }, nota:{ es:"cuándo parar", en:"when to stop" } } ] },
    { nombre:"Geomarketing", pruebas:[
      { url:"proyectos/ubicacion/", texto:{ es:"Dónde abrir una tienda", en:"Where to open a store" }, nota:{ es:"modelo de gravedad en un mapa interactivo", en:"gravity model on an interactive map" } } ] },
    { nombre:{ es:"Econometría", en:"Econometrics" }, pruebas:[
      { url:"proyectos/campana/", texto:{ es:"Efecto de una campaña", en:"Campaign impact" }, nota:{ es:"control sintético con placebos", en:"synthetic control with placebos" } },
      { url:"https://investigacion-pronostico-comercio.vercel.app/", texto:{ es:"Ventas minoristas", en:"Retail sales" }, nota:{ es:"pruebas estadísticas entre modelos", en:"statistical tests between models" } } ] },
    { nombre:{ es:"Inteligencia de mercado", en:"Market intelligence" }, pruebas:[
      { url:"https://investigacion-descuento-duro.vercel.app/", texto:{ es:"Descuento duro", en:"Hard discount" } },
      { url:"https://investigacion-asuntos-regulatorios.vercel.app/", texto:{ es:"Asuntos regulatorios", en:"Regulatory affairs" } },
      { url:"https://investigacion-facturacion-electronica.vercel.app/", texto:{ es:"Factura electrónica", en:"E-invoicing" } } ] },
    { nombre:{ es:"IA y agentes", en:"AI and agents" }, pruebas:[
      { url:"https://vobo-jev.vercel.app/", texto:"VoBo", nota:{ es:"control para agentes", en:"control layer for agents" } },
      { url:"https://jdc-centro-de-mando.vercel.app/", texto:{ es:"Centro de mando", en:"Command center" }, nota:{ es:"agentes simulados con reglas; decide una persona", en:"agents simulated with rules; a person decides" } },
      { url:"https://jdc-finanzas-personales.vercel.app/", texto:{ es:"App de finanzas", en:"Finance app" }, nota:{ es:"construida con Claude Code", en:"built with Claude Code" } } ] }
  ],

  /* --------------------------------------------------------- HERRAMIENTAS
     estado: "live" | "soon"                                               */
  herramientas: [
    { imagen:"quiebres", sello:"sello_sint", interactiva:true,
      etiqueta:{ es:"Inventario", en:"Inventory" },
      titulo:{ es:"Quiebres de inventario", en:"Inventory stockouts" },
      desc:{ es:"Estima cuánto se dejó de vender cuando un producto se agotó y sugiere cuál reponer primero.", en:"Estimates how much went unsold when a product ran out and suggests what to reorder first." },
      url:"https://quiebres-inventario.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[ { es:"Herramienta web que separa la caída de la demanda de la falta de producto. El ejemplo es una empresa ficticia, con datos sintéticos.", en:"A web tool that tells falling demand apart from missing stock. The example is a fictional company with synthetic data." } ] },
        { titulo:{ es:"Qué hace", en:"What it does" },
          items:[ { es:"Calcula la venta normal solo con los días en que hubo inventario y estima lo que faltó vender.", en:"Calculates normal sales only from days in stock and estimates what went unsold." },
                  { es:"Muestra el inventario y la venta de cada producto, día por día.", en:"Shows inventory and sales for each product, day by day." },
                  { es:"Sugiere cuánto pedir y qué pedidos atrasados apurar. Descarga a Excel con fórmulas.", en:"Suggests how much to order and which late orders to chase. Excel download with formulas." },
                  { es:"Acepta datos propios, que no salen del navegador.", en:"Accepts your own data, which never leaves the browser." } ] },
        { titulo:{ es:"Herramientas", en:"Tools" },
          items:[ { es:"HTML, CSS y JavaScript, sin frameworks. Python para inventar los datos y revisar los cálculos.", en:"HTML, CSS and JavaScript, no frameworks. Python to make up the data and check the calculations." } ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[ { es:"Publicada.", en:"Published." } ] }
      ] },
    { imagen:"simulador", sello:"sello_sint", interactiva:true,
      etiqueta:{ es:"Planeación de ventas", en:"Sales planning" },
      titulo:{ es:"Simulador de pronóstico y presupuesto", en:"Forecast and budget simulator" },
      desc:{ es:"Prueba cuatro métodos con ventas mensuales, muestra cuánto falla cada uno y arma el presupuesto del año.", en:"Tests four methods on monthly sales, shows how far off each one is and builds the annual budget." },
      url:"https://simulador-pronostico.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[ { es:"Herramienta web que lleva del historial de ventas al presupuesto. Los ejemplos usan datos sintéticos.", en:"A web tool that goes from sales history to budget. The examples use synthetic data." } ] },
        { titulo:{ es:"Qué hace", en:"What it does" },
          items:[ { es:"Esconde 12 meses, los pronostica y mide el error de cada método.", en:"Hides 12 months, forecasts them and measures the error of each method." },
                  { es:"Muestra el pronóstico con su rango y permite ajustarlo por meta o por mes.", en:"Shows the forecast with its range, adjustable by target or by month." },
                  { es:"Acepta datos propios, que no salen del navegador. Descarga a Excel con fórmulas.", en:"Accepts your own data, which never leaves the browser. Excel download with formulas." } ] },
        { titulo:{ es:"Herramientas", en:"Tools" },
          items:[ { es:"HTML, CSS y JavaScript, sin frameworks. Python para comprobar los cálculos.", en:"HTML, CSS and JavaScript, no frameworks. Python to check the calculations." } ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[ { es:"Publicada.", en:"Published." } ] }
      ] },
    { imagen:"mando", sello:"sello_sint", interactiva:true,
      etiqueta:{ es:"Agentes y control", en:"Agents and control" },
      titulo:{ es:"Centro de mando con agentes", en:"Command center with agents" },
      desc:{ es:"Cinco agentes revisan las ventas del día y se detienen si una cifra no cuadra. Una persona decide.", en:"Five agents check the day’s sales and stop if a figure does not add up. A person decides." },
      url:"https://jdc-centro-de-mando.vercel.app/",
      estado:"live",
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[ { es:"Demostración de un cierre diario de ventas con agentes, en una empresa ficticia y con datos sintéticos.", en:"A demonstration of a daily sales close run by agents, in a fictional company with synthetic data." } ] },
        { titulo:{ es:"Qué hace", en:"What it does" },
          items:[ { es:"Los agentes limpian el archivo, lo comparan con otros reportes, actualizan el tablero y escriben el resumen.", en:"The agents clean the file, compare it with other reports, update the dashboard and write the summary." },
                  { es:"Corrigen lo que tiene una sola respuesta posible y preguntan todo lo que cambia una cifra.", en:"They fix what has only one possible answer and ask about anything that changes a figure." },
                  { es:"Cada cambio queda en un registro que se puede descargar.", en:"Every change is kept in a log you can download." } ] },
        { titulo:{ es:"Alcance", en:"Scope" },
          items:[ { es:"En la demostración los agentes son reglas programadas; no llaman a un modelo de IA.", en:"In the demonstration the agents are programmed rules; they do not call an AI model." } ] },
        { titulo:{ es:"Estado", en:"Status" },
          items:[ { es:"Publicada.", en:"Published." } ] }
      ] },
    { imagen:"app", sello:"sello_sint",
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
    { imagen:"matriz", sello:"sello_sint", interactiva:true,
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
  ],

  /* ------------------------------------------------- ESTADÍSTICA APLICADA
     Páginas en proyectos/<clave>/. */
  estadistica: [
    { sello:"sello_simd", imagen:"est-precio",
      etiqueta:{ es:"Precios · Consumo masivo", en:"Pricing · Consumer goods" },
      titulo:{ es:"¿Cuánto se deja de vender si sube el precio?", en:"How much do you stop selling if the price goes up?" },
      desc:{ es:"Un modelo bayesiano aprende de los productos parecidos y dice qué tan segura es cada respuesta.", en:"A Bayesian model learns from similar products and says how certain each answer is." },
      url:"proyectos/precio/" },
    { sello:"sello_simd", imagen:"est-ubicacion",
      etiqueta:{ es:"Geomarketing · Expansión", en:"Geomarketing · Expansion" },
      titulo:{ es:"¿Dónde conviene abrir la próxima tienda?", en:"Where should you open the next store?" },
      desc:{ es:"Toca un mapa para abrir una tienda y ver cuánto les quita a la competencia y a las tuyas.", en:"Tap a map to open a store and see what it takes from competitors and from your own." },
      url:"proyectos/ubicacion/" },
    { sello:"sello_simd", imagen:"est-campana",
      etiqueta:{ es:"Mercadeo · Medición", en:"Marketing · Measurement" },
      titulo:{ es:"¿La campaña vendió más o habría pasado igual?", en:"Did the campaign sell more, or would it have happened anyway?" },
      desc:{ es:"Compara la ciudad con campaña con un doble hecho de otras ciudades que no la tuvieron.", en:"Compares the campaign city with a double built from cities that did not have it." },
      url:"proyectos/campana/" },
    { sello:"sello_simd", imagen:"est-permanencia",
      etiqueta:{ es:"Clientes · Permanencia", en:"Customers · Retention" },
      titulo:{ es:"¿Cuánto dura un cliente?", en:"How long does a customer stay?" },
      desc:{ es:"Análisis de supervivencia: también aprende de los clientes que todavía siguen activos.", en:"Survival analysis: it also learns from customers who are still active." },
      url:"proyectos/permanencia/" },
    { sello:"sello_simd", imagen:"est-obra",
      etiqueta:{ es:"Construcción · Riesgo", en:"Construction · Risk" },
      titulo:{ es:"¿Cuándo termina la obra y cuánto cuesta de verdad?", en:"When will the project finish and what will it really cost?" },
      desc:{ es:"Veinte mil simulaciones de plazo y costo, y qué riesgo conviene atender primero.", en:"Twenty thousand simulations of time and cost, and which risk to address first." },
      url:"proyectos/obra/" },
    { sello:"sello_simd", imagen:"est-experimento",
      etiqueta:{ es:"Experimentos · Decisión", en:"Experiments · Decision" },
      titulo:{ es:"¿Cuándo se puede parar una prueba A/B?", en:"When can you stop an A/B test?" },
      desc:{ es:"Mirar todos los días multiplica por cinco los falsos ganadores. Cuatro reglas para evitarlo.", en:"Checking every day multiplies false winners by five. Four rules to avoid it." },
      url:"proyectos/experimento/" }
  ],

  /* ------------------------------------------------------------ INVESTIGACIÓN */
  investigacion: [
    { sello:"sello_pub",
      mini:{ titulo:{ es:"Error medio del pronóstico", en:"Average forecast error" }, barras:[
        { nombre:{ es:"Modelos, a un mes", en:"Models, one month" }, ancho:38.8, texto:{ es:"2,2 a 2,6 %", en:"2.2 to 2.6%" } },
        { nombre:{ es:"Repetir el año, a un mes", en:"Repeating last year" }, ancho:92.5, texto:{ es:"6,2 %", en:"6.2%" }, ref:true },
        { nombre:{ es:"Todos, a doce meses", en:"All, twelve months" }, ancho:100, texto:{ es:"6,2 a 6,7 %", en:"6.2 to 6.7%" } } ] },
      etiqueta:{ es:"Pronóstico · datos a sep 2026",
                 en:"Forecasting · data to Sep 2026" },
      titulo:{ es:"¿Qué tan pronosticables son las ventas minoristas?",
               en:"How forecastable is Colombian retail trade?" },
      desc:{ es:"Cinco métodos con datos del DANE. Los modelos ganan a corto plazo; a doce meses, ninguno.",
             en:"Five methods on DANE data. Models win in the short run; at twelve months, none does." },
      cta:{ url:"https://investigacion-pronostico-comercio.vercel.app/" },
      detalle:[
        { titulo:{ es:"Qué es", en:"What it is" },
          items:[
            { es:"Documento de trabajo N.º 04: evaluación de pronósticos fuera de muestra, con 117 orígenes móviles y el índice real del comercio minorista del DANE (corte: noviembre de 2026).", en:"Working paper No. 04: an out-of-sample forecast evaluation, with 117 rolling origins and DANE's real retail trade index (cut-off: November 2026)." }
          ] },
        { titulo:{ es:"Qué concluye", en:"Key conclusions" },
          items:[
            { es:"Fuera de la pandemia, a un mes los modelos se equivocan entre 2,2 % y 2,6 %, frente a 6,2 % de repetir el año anterior.", en:"Outside the pandemic, one-month-ahead model errors average 2.2% to 2.6%, versus 6.2% for repeating last year." },
            { es:"A doce meses ningún modelo gana de forma significativa: todos rondan un error de 6,2 % a 6,7 %.", en:"At twelve months no model wins significantly: all sit around 6.2% to 6.7%." }
          ] },
        { titulo:{ es:"Formato", en:"Format" },
          items:[
            { es:"Página-resumen en español e inglés y PDF completo en español (6 páginas).", en:"Summary page in Spanish and English and full PDF in Spanish (6 pages)." }
          ] }
      ] },
    { sello:"sello_pub",
      mini:{ titulo:{ es:"Ingresos de D1, billones $", en:"D1 revenue, COP trillion" }, barras:[
        { nombre:{ es:"2019", en:"2019" }, ancho:23.1, texto:{ es:"4,97", en:"4.97" }, ref:true },
        { nombre:{ es:"2022", en:"2022" }, ancho:64.6, texto:{ es:"13,93", en:"13.93" } },
        { nombre:{ es:"2025", en:"2025" }, ancho:100, texto:{ es:"21,56", en:"21.56" } } ] },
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
    { sello:"sello_pub",
      mini:{ titulo:{ es:"Autorizaciones vigentes", en:"Active authorizations" }, barras:[
        { nombre:{ es:"Cosméticos", en:"Cosmetics" }, ancho:100, texto:{ es:"44,4 %", en:"44.4%" } },
        { nombre:{ es:"Alimentos", en:"Food" }, ancho:54.1, texto:{ es:"24,0 %", en:"24.0%" } },
        { nombre:{ es:"Dispositivos médicos", en:"Medical devices" }, ancho:25.0, texto:{ es:"11,1 %", en:"11.1%" }, ref:true } ] },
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
    { sello:"sello_pub",
      mini:{ titulo:{ es:"Empresas por tamaño", en:"Companies by size" }, barras:[
        { nombre:{ es:"Micro", en:"Micro" }, ancho:100, texto:{ es:"91,8 %", en:"91.8%" }, ref:true },
        { nombre:{ es:"Pequeñas", en:"Small" }, ancho:6.6, texto:{ es:"6,1 %", en:"6.1%" } },
        { nombre:{ es:"Medianas", en:"Medium" }, ancho:1.7, texto:{ es:"1,6 %", en:"1.6%" } } ] },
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
      ] }
  ],

  /* ------------------------------------------------ PROYECTOS E INICIATIVAS */
  iniciativas: [
    { sello:"sello_sim",
      clave:{ valor:"34 → 3", texto:{ es:"acciones peligrosas sin detectar, de 74", en:"dangerous actions missed, out of 74" } },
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
    { imagen:"norvia",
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
      ] },
    { imagen:"consultoria",
      etiqueta:{ es:"Trabajo independiente",
                 en:"Independent work" },
      titulo:{ es:"Consultoría en Business Intelligence",
               en:"Business Intelligence consulting" },
      desc:{ es:"Modelos de datos, depuración de fuentes y tableros en Power BI de ventas, margen e inventario.",
             en:"Data models, source clean-up and Power BI dashboards for sales, margin and inventory." },
      url:null, estado:{ es:"Trabajo privado", en:"Private work" },
      detalle:[
        { titulo:{ es:"Qué hago", en:"What I do" },
          items:[
            { es:"Modelos de datos y depuración de fuentes.", en:"Data models and source clean-up." },
            { es:"Tableros en Power BI de ventas, margen e inventario.", en:"Power BI dashboards for sales, margin and inventory." },
            { es:"Propuestas de capacitación en Excel y Power BI.", en:"Training proposals for Excel and Power BI." }
          ] },
        { titulo:{ es:"Por qué no se ve aquí", en:"Why it is not shown here" },
          items:[
            { es:"Es trabajo para otras empresas y no lo publico. Las herramientas de este portafolio muestran el mismo tipo de trabajo con datos sintéticos.", en:"It is work for other companies and I do not publish it. The tools in this portfolio show the same kind of work with synthetic data." }
          ] }
      ] }
  ],

  /* --------------------------------------------------------------- PERFIL */
  perfil: {
    trayectoria: [
      { cuando:{ es:"2024 a hoy", en:"2024 to date" }, que:{ es:"Analista de Mercadeo", en:"Marketing Analyst" },
        texto:{ es:"Empresa de retail especializado, Cali. Construí un panel ejecutivo, un modelo de presupuesto de ventas y automatizaciones de reportes.",
                en:"Specialty retail company, Cali. I built an executive dashboard, a sales budget model and report automations." } },
      { cuando:{ es:"Antes", en:"Before" }, que:{ es:"Asistente de Precios", en:"Pricing Assistant" },
        texto:{ es:"En la misma empresa. En total, más de tres años.", en:"At the same company. Over three years in total." } },
      { cuando:{ es:"En paralelo", en:"In parallel" }, que:{ es:"Consultoría independiente en BI", en:"Independent BI consulting" },
        texto:{ es:"Modelos de datos y tableros de ventas, margen e inventario para empresas.", en:"Data models and sales, margin and inventory dashboards for companies." } },
      { cuando:{ es:"Práctica", en:"Internship" }, que:{ es:"Trade marketing, DIRECTV Latinoamérica", en:"Trade marketing, DIRECTV Latin America" } }
    ],
    formacion: [
      { es:"Economía y Negocios Internacionales, Universidad Icesi (2023)", en:"Economics and International Business, Universidad Icesi (2023)" },
      { es:"Diplomado en Programación y Codificación, Javeriana y Samsung (2020)", en:"Diploma in Programming and Coding, Javeriana University & Samsung (2020)" }
    ],
    metodo: [
      { es:"Una fuente única de verdad por proyecto.", en:"A single source of truth per project." },
      { es:"Hechos separados de supuestos.", en:"Facts kept apart from assumptions." },
      { es:"Procesos documentados, para que se puedan repetir.", en:"Documented processes, so they can be repeated." }
    ]
  }
};
