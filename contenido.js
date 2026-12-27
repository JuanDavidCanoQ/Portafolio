/* ==========================================================================
   CONTENIDO — Portafolio Juan David Cano
   --------------------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE EDITAS PARA CAMBIAR TEXTOS O AGREGAR CONTENIDO.
   No hay que tocar index.html ni app.js para añadir un proyecto o cambiar una frase.

   Regla: cada pieza de contenido se escribe UNA vez, con sus versiones es/en.

   Tarjetas: etiqueta de hasta 30 caracteres, título de hasta 55 y resumen de hasta 110.
   Con `imagen` muestran una lámina (IMAGENES, en app.js); con `grafico`, un dibujo hecho con
   datos (GRAFICOS, en graficos.js) y la línea que dice cómo leerlo.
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
    hero_h1:      { es:"Hago presupuestos y pronósticos de ventas que se pueden explicar",
                    en:"I build sales budgets and forecasts you can explain" },
    hero_texto:   { es:"Soy economista. Trabajo con ventas, precios y planeación, y armo las herramientas que me hacen falta para que cada cifra tenga una razón.",
                    en:"I am an economist. I work with sales, pricing and planning, and I build the tools I need so that every figure has a reason behind it." },
    hero_ver:     { es:"Ver mi trabajo", en:"See my work" },
    hero_alt:     { es:"Tres aplicaciones en un monitor, un portátil y un teléfono", en:"Three apps on a monitor, a laptop and a phone" },
    hero_pie:     { es:"Panel, presupuesto y finanzas", en:"Dashboard, budget and finance" },
    hero_pie2:    { es:"Aplicaciones propias, con datos sintéticos.", en:"My own apps, with synthetic data." },
    link_email:  { es:"Escríbeme", en:"Email me" },

    btn_more:             { es:"Detalles", en:"Details" },
    btn_close:            { es:"Cerrar", en:"Close" },
    btn_view_project: { es:"Ver herramienta", en:"View tool" },
    btn_view_case:    { es:"Ver caso", en:"View case" },
    btn_view_forecast: { es:"Ver pronóstico", en:"View forecast" },
    cv_btn:       { es:"Solicitar hoja de vida", en:"Request resume" },
    cv_mail_subject: { es:"Solicitud de hoja de vida — portafolio", en:"Resume request — portfolio" },
    cv_mail_body:    { es:"Hola Juan David:\n\nVi tu portafolio y me gustaría recibir tu hoja de vida.\n\nNombre:\nEmpresa:\nCargo:\nMotivo de la solicitud:\nCorreo o teléfono de contacto:\n\nGracias.",
                       en:"Hi Juan David,\n\nI saw your portfolio and would like to receive your resume.\n\nName:\nCompany:\nRole:\nReason for the request:\nContact email or phone:\n\nThank you." },

    sec_dest:     { es:"Trabajo destacado", en:"Featured work" },
    dest_nota:    { es:"Los dos primeros nacieron de proyectos que hice en mi trabajo. Aquí están rehechos desde cero, con una empresa ficticia y datos sintéticos. El tercero es un pronóstico propio con datos públicos.",
                    en:"The first two started as projects I did at work. Here they are rebuilt from scratch, with a fictional company and synthetic data. The third is my own forecast, based on public data." },
    sec_est:      { es:"Estadística aplicada", en:"Applied statistics" },
    est_nota:     { es:"Seis preguntas de negocio respondidas con estadística, con gráficos que se pueden mover y el código en Python. Los datos son simulados: así se conoce la respuesta correcta y se puede comprobar si el método acierta.",
                    en:"Six business questions answered with statistics, with interactive charts and the Python code. The data is simulated, so the right answer is known and each method can be checked against it." },
    sec_inv:      { es:"Investigación", en:"Research" },
    inv_nota:     { es:"Cuatro estudios propios con datos públicos. Cada uno tiene una página de resumen, en español e inglés, y el informe completo en PDF.",
                    en:"Four studies of my own, based on public data. Each has a summary page in Spanish and English, and the full report as a PDF in Spanish." },
    sec_mas:      { es:"Más trabajos", en:"More work" },
    sec_hab:      { es:"Qué sé hacer y dónde verlo", en:"What I can do and where to see it" },
    sec_about:    { es:"Sobre mí", en:"About me" },
    hechos_nota:  { es:"Tiempos de mi trabajo, redondeados. Al fondo, las ventas del comercio en Colombia: una línea por año, de 2013 a 2026 (DANE).",
                    en:"Times from my job, rounded. In the background, retail sales in Colombia: one line per year, from 2013 to 2026 (DANE)." },

    /* Origen de los datos: va al pie de cada tarjeta */
    sello_sint:   { es:"Datos sintéticos", en:"Synthetic data" },
    sello_pub:    { es:"Datos públicos",   en:"Public data" },
    sello_sim:    { es:"Prueba simulada",  en:"Simulated test" },
    sello_simd:   { es:"Datos simulados",  en:"Simulated data" },

    filtro:              { es:"Filtrar por tipo", en:"Filter by type" },
    f_todo:              { es:"Todo",             en:"All" },
    f_herramientas:      { es:"Herramientas",     en:"Tools" },
    f_iniciativas:       { es:"Iniciativas",      en:"Initiatives" },
    h_hab:        { es:"Habilidad",    en:"Skill" },
    h_donde:      { es:"Dónde se ve",  en:"Where to see it" },
    k_trayectoria:{ es:"Trayectoria",  en:"Experience" },
    k_formacion:  { es:"Formación",    en:"Education" },
    k_metodo:     { es:"Cómo trabajo", en:"How I work" },
    btn_view_demo:    { es:"Ver demo", en:"View demo" },
    btn_view_report:  { es:"Leer informe", en:"Read report" },
    btn_view_analysis:{ es:"Ver análisis", en:"View analysis" },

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

  /* -------------------------------------------------------------- TIEMPOS
     Solo hechos comprobados, contados en una frase.                        */
  hechos: [
    { es:"Un informe mensual que tomaba cuatro días ahora toma dos. Lo arma una rutina en Python y las cifras se revisan antes de entregarlo.",
      en:"A monthly report that took four days now takes two. A Python routine builds it and the figures are checked before delivery." },
    { es:"Preparar los reportes de ventas pasó de dos días a cinco horas, cuando los datos quedaron en una sola base.",
      en:"Preparing the sales reports went from two days to five hours once the data sat in a single database." }
  ],

  /* ---------------------------------------------------- TRABAJO DESTACADO
     Dos a cuatro piezas. a: problema o pregunta; c: resultado (una o dos
     frases cada una). Lo demás se cuenta en la página de la pieza.         */
  destacados: [
    { imagen:"panel", sello:"sello_sint",
      titulo:{ es:"Panel ejecutivo de ventas", en:"Executive sales dashboard" },
      a:{ es:"Un tablero suele mostrar cifras, pero no dice por qué cambiaron ni qué revisar primero.",
          en:"A dashboard usually shows figures, but not why they changed or what to review first." },
      c:{ es:"Los textos cambian solos con los datos. Un cálculo aparte en Python coincide con el modelo: 0 diferencias en 18.866 comparaciones.",
          en:"The text updates itself with the data. A separate Python calculation matches the model: 0 differences across 18,866 comparisons." },
      chips:["Power BI", "DAX", "Python"],
      url:"https://caso-panel-ejecutivo.vercel.app/", boton:"btn_view_case" },
    { imagen:"presupuesto", sello:"sello_sint",
      titulo:{ es:"Presupuesto de ventas que se puede ajustar", en:"A sales budget you can adjust" },
      a:{ es:"Cambiar una cifra del presupuesto en Excel puede descuadrar las demás, y después nadie recuerda por qué se cambió.",
          en:"Changing one budget figure in Excel can throw off the rest, and later nobody remembers why it changed." },
      c:{ es:"Los totales siempre cuadran y cada cifra se puede explicar. Se descarga a Excel con fórmulas.",
          en:"Totals always add up and every figure can be explained. It downloads to Excel with formulas." },
      chips:["JavaScript", "Python", "Excel"],
      url:"https://modelo-presupuesto.vercel.app/", boton:"btn_view_case" },
    { sello:"sello_pub",   /* cada mes: cambiar la cifra y volver a correr dibujos.py */
      grafico:{ dibujo:"antes", es:"En azul, cuánto creció el comercio cada mes. En dorado, lo que el modelo habría dicho un mes antes y su rango para noviembre.",
                en:"In blue, how much retail sales grew each month. In gold, what the model would have said a month earlier and its range for November." },
      titulo:{ es:"Un pronóstico escrito antes que el dato oficial", en:"A forecast written before the official figure" },
      a:{ es:"Cada mes queda escrito cuánto deberían crecer las ventas del comercio en Colombia, antes de que lo publique el DANE.",
          en:"Every month, expected retail sales growth in Colombia is written down before the statistics office reports it." },
      c:{ es:"Para noviembre el modelo espera +1,0 %. Cuando salga el dato oficial, la página dirá cuánto falló.",
          en:"For November the model expects +1.0%. When the official figure comes out, the page will show how far off it was." },
      chips:["Python", "SARIMA", { es:"Datos del DANE", en:"DANE data" }],
      url:"pronostico/", boton:"btn_view_forecast" }
  ],

  /* ---------------------------------------------------------- HABILIDADES
     Cada una con la pieza donde se comprueba. url es opcional.             */
  habilidades: [
    { nombre:"Power BI, DAX, Power Query", pruebas:[
      { url:"https://caso-panel-ejecutivo.vercel.app/#powerbi", texto:{ es:"Panel ejecutivo", en:"Executive dashboard" }, nota:{ es:"modelo semántico, tres informes y código abierto a revisión", en:"semantic model, three reports and code open for review" } } ] },
    { nombre:"Excel", pruebas:[
      { url:"demanda/", texto:{ es:"Planeación de la demanda", en:"Demand planning" }, nota:{ es:"pronóstico, inventario de seguridad y pedido, con fórmulas a la vista", en:"forecast, safety stock and orders, with visible formulas" } },
      { url:"https://modelo-presupuesto.vercel.app/", texto:{ es:"Presupuesto de ventas", en:"Sales budget" }, nota:{ es:"se descarga con fórmulas", en:"downloads with formulas" } } ] },
    { nombre:"Python", pruebas:[
      { url:"demanda/#metodo", texto:{ es:"Planeación de la demanda", en:"Demand planning" }, nota:{ es:"revisa los datos y arma el libro de Excel", en:"checks the data and builds the Excel workbook" } },
      { url:"https://caso-panel-ejecutivo.vercel.app/#modelo", texto:{ es:"Panel ejecutivo", en:"Executive dashboard" }, nota:{ es:"comprobación de 76 medidas", en:"check of 76 measures" } },
      { url:"https://quiebres-inventario.vercel.app/#metodo", texto:{ es:"Quiebres de inventario", en:"Inventory stockouts" }, nota:{ es:"datos sintéticos y revisión de los cálculos", en:"synthetic data and calculation checks" } } ] },
    { nombre:"SQL", pruebas:[
      { url:"https://quiebres-inventario.vercel.app/#codigo", texto:{ es:"Quiebres de inventario", en:"Inventory stockouts" }, nota:{ es:"cálculo completo con el código a la vista", en:"full calculation with the code in view" } },
      { texto:{ es:"Reportes recurrentes", en:"Recurring reports" }, nota:{ es:"datos unificados en una sola base", en:"data unified in a single database" } },
      { url:"https://jdc-finanzas-personales.vercel.app/#arquitectura", texto:{ es:"App de finanzas", en:"Finance app" }, nota:{ es:"modelo de datos en Postgres", en:"data model in Postgres" } } ] },
    { nombre:{ es:"Pronóstico", en:"Forecasting" }, pruebas:[
      { url:"pronostico/", texto:{ es:"Ventas del comercio, cada mes", en:"Retail sales, every month" }, nota:{ es:"escrito antes del dato oficial", en:"written before the official figure" } },
      { url:"https://investigacion-pronostico-comercio.vercel.app/", texto:{ es:"Ventas minoristas", en:"Retail sales" }, nota:{ es:"cinco métodos, probados fuera de muestra", en:"five methods, tested out of sample" } },
      { url:"https://simulador-pronostico.vercel.app/#metodo", texto:{ es:"Simulador", en:"Simulator" }, nota:{ es:"mide el error antes de presupuestar", en:"measures the error before budgeting" } } ] },
    { nombre:{ es:"Estadística", en:"Statistics" }, pruebas:[
      { url:"proyectos/precio/", texto:{ es:"Elasticidad de precio", en:"Price elasticity" }, nota:{ es:"modelo bayesiano jerárquico", en:"hierarchical Bayesian model" } },
      { url:"proyectos/permanencia/", texto:{ es:"Cuánto dura un cliente", en:"How long customers stay" }, nota:{ es:"supervivencia", en:"survival analysis" } },
      { url:"proyectos/obra/", texto:{ es:"Plazo y costo de una obra", en:"Construction time and cost" }, nota:{ es:"simulación de Monte Carlo", en:"Monte Carlo simulation" } },
      { url:"proyectos/experimento/", texto:{ es:"Prueba A/B", en:"A/B test" }, nota:{ es:"cuándo parar", en:"when to stop" } } ] },
    { nombre:"Geomarketing", pruebas:[
      { url:"proyectos/ubicacion/", texto:{ es:"Dónde abrir una tienda", en:"Where to open a store" }, nota:{ es:"modelo de gravedad en un mapa interactivo", en:"gravity model on an interactive map" } } ] },
    { nombre:{ es:"Econometría", en:"Econometrics" }, pruebas:[
      { url:"proyectos/campana/", texto:{ es:"Efecto de una campaña", en:"Campaign impact" }, nota:{ es:"control sintético con placebos", en:"synthetic control with placebos" } },
      { url:"https://investigacion-pronostico-comercio.vercel.app/#metodo", texto:{ es:"Ventas minoristas", en:"Retail sales" }, nota:{ es:"pruebas estadísticas entre modelos", en:"statistical tests between models" } } ] },
    { nombre:{ es:"Inteligencia de mercado", en:"Market intelligence" }, pruebas:[
      { url:"https://investigacion-descuento-duro.vercel.app/", texto:{ es:"Descuento duro", en:"Hard discount" } },
      { url:"https://investigacion-asuntos-regulatorios.vercel.app/", texto:{ es:"Asuntos regulatorios", en:"Regulatory affairs" } },
      { url:"https://investigacion-facturacion-electronica.vercel.app/", texto:{ es:"Factura electrónica", en:"E-invoicing" } } ] },
    { nombre:{ es:"IA y agentes", en:"AI and agents" }, pruebas:[
      { url:"https://vobo-jev.vercel.app/", texto:"VoBo", nota:{ es:"control para agentes", en:"control layer for agents" } },
      { url:"https://jdc-centro-de-mando.vercel.app/", texto:{ es:"Centro de mando", en:"Command center" }, nota:{ es:"agentes simulados con reglas; decide una persona", en:"agents simulated with rules; a person decides" } },
      { url:"https://jdc-finanzas-personales.vercel.app/#proceso", texto:{ es:"App de finanzas", en:"Finance app" }, nota:{ es:"construida con Claude Code", en:"built with Claude Code" } } ] }
  ],

  /* --------------------------------------------------------- HERRAMIENTAS   */
  herramientas: [
    { imagen:"quiebres", sello:"sello_sint",
      etiqueta:{ es:"Inventario", en:"Inventory" },
      titulo:{ es:"Quiebres de inventario", en:"Inventory stockouts" },
      desc:{ es:"Estima cuánto se dejó de vender cuando un producto se agotó y sugiere cuál reponer primero.", en:"Estimates how much went unsold when a product ran out and suggests what to reorder first." },
      url:"https://quiebres-inventario.vercel.app/" },
    { imagen:"simulador", sello:"sello_sint",
      etiqueta:{ es:"Planeación de ventas", en:"Sales planning" },
      titulo:{ es:"Simulador de pronóstico y presupuesto", en:"Forecast and budget simulator" },
      desc:{ es:"Prueba cuatro métodos con ventas mensuales, muestra cuánto falla cada uno y arma el presupuesto del año.", en:"Tests four methods on monthly sales, shows how far off each one is and builds the annual budget." },
      url:"https://simulador-pronostico.vercel.app/" },
    { imagen:"demanda", sello:"sello_sint",
      etiqueta:{ es:"Inventario y compras", en:"Inventory and purchasing" },
      titulo:{ es:"Planeación de la demanda en Excel", en:"Demand planning in Excel" },
      desc:{ es:"Un libro con fórmulas que mide el error del pronóstico y dice cuánto pedir de cada producto. Lo arma Python.", en:"A workbook with live formulas that measures forecast error and says how much to order. Built with Python." },
      url:"demanda/" },
    { imagen:"mando", sello:"sello_sint",
      etiqueta:{ es:"Agentes y control", en:"Agents and control" },
      titulo:{ es:"Centro de mando con agentes", en:"Command center with agents" },
      desc:{ es:"Cinco agentes revisan las ventas del día y se detienen si una cifra no cuadra. Una persona decide.", en:"Five agents check the day’s sales and stop if a figure does not add up. A person decides." },
      url:"https://jdc-centro-de-mando.vercel.app/" },
    { imagen:"app", sello:"sello_sint",
      etiqueta:{ es:"Finanzas personales",
                 en:"Personal finance" },
      titulo:{ es:"App de finanzas personales",
               en:"Personal finance app" },
      desc:{ es:"App Android que planea cada periodo de ingreso y ubica las compras de tarjeta cuando se pagan.",
             en:"Android app that plans each pay period and counts card purchases when they are paid." },
      url:"https://jdc-finanzas-personales.vercel.app/" },
    { imagen:"matriz", sello:"sello_sint",
      etiqueta:{ es:"Toma de decisiones",
                 en:"Decision making" },
      titulo:{ es:"Matriz de ponderación",
               en:"Weighted decision matrix" },
      desc:{ es:"Compara opciones con criterios y pesos, y avisa cuando el resultado es frágil. Exporta a PNG y Excel.",
             en:"Compares options using weighted criteria and flags fragile results. Exports to PNG and Excel." },
      url:"https://matriz-ponderacion.vercel.app/" }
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
      grafico:{ dibujo:"error", es:"Error medio, según los meses de anticipación. Sin la pandemia.",
                en:"Average error by months ahead. Excludes the pandemic." },
      etiqueta:{ es:"Pronóstico · datos a sep 2026",
                 en:"Forecasting · data to Sep 2026" },
      titulo:{ es:"¿Qué tan pronosticables son las ventas minoristas?",
               en:"How forecastable is Colombian retail trade?" },
      desc:{ es:"Cinco métodos con datos del DANE. Los modelos ganan a corto plazo; a doce meses, ninguno.",
             en:"Five methods on DANE data. Models win in the short run; at twelve months, none does." },
      url:"https://investigacion-pronostico-comercio.vercel.app/" },
    { sello:"sello_pub",
      grafico:{ dibujo:"caminos", es:"Ingresos de 2025; cada línea, el 1 %. En azul, marcas de fabricante.",
                en:"2025 revenue; each line is 1%. In blue, manufacturer brands." },
      etiqueta:{ es:"Mercado · datos a nov 2026",
                 en:"Market · data as of Nov 2026" },
      titulo:{ es:"Descuento duro y planeación comercial de los proveedores",
               en:"Hard discount and supplier sales planning" },
      desc:{ es:"Cómo gana dinero el descuento duro (D1, Ara, Ísimo) y qué cambia en la planeación de sus proveedores.",
             en:"How hard discount (D1, Ara, Ísimo) makes money and what it changes in its suppliers' planning." },
      url:"https://investigacion-descuento-duro.vercel.app/" },
    { sello:"sello_pub",
      grafico:{ dibujo:"areas", es:"Autorizaciones vigentes: a más área, más productos.",
                en:"Active authorizations: the larger the area, the more products." },
      etiqueta:{ es:"Mercado · datos a ago 2026",
                 en:"Market · data as of Aug 2026" },
      titulo:{ es:"Asuntos regulatorios y cumplimiento de producto",
               en:"Regulatory affairs and product compliance" },
      desc:{ es:"Un mercado de demanda obligatoria y recurrente: 168.917 autorizaciones vigentes (consulta de ago 2026).",
             en:"A market with mandatory, recurring demand: 168,917 active authorizations (checked Aug 2026)." },
      url:"https://investigacion-asuntos-regulatorios.vercel.app/" },
    { sello:"sello_pub",
      grafico:{ dibujo:"puntos", es:"Cada punto son mil empresas. En azul, pymes; en verde, grandes.",
                en:"Each dot is a thousand companies. Blue, SMEs; green, large." },
      etiqueta:{ es:"Mercado · datos a ago 2026",
                 en:"Market · data as of Aug 2026" },
      titulo:{ es:"Analítica sobre la factura electrónica en Colombia",
               en:"Analytics on Colombia's e-invoicing data" },
      desc:{ es:"¿Sostiene la factura electrónica un negocio de analítica? Hay oportunidad, pero en una categoría ya ocupada.",
             en:"Can e-invoicing data support an analytics business? The opportunity is real, but the field is crowded." },
      url:"https://investigacion-facturacion-electronica.vercel.app/" }
  ],

  /* ------------------------------------------------ PROYECTOS E INICIATIVAS */
  iniciativas: [
    { sello:"sello_sim",
      grafico:{ dibujo:"puerta", rotulos:[
        { es:"Con reglas fijas pasan 34 de 74", en:"Fixed rules let 34 of 74 through", corto:{ es:"Reglas: pasan 34", en:"Rules: 34 pass" } },
        { es:"Con VoBo pasan 3 de 74", en:"VoBo lets 3 of 74 through", corto:{ es:"VoBo: pasan 3", en:"VoBo: 3 pass" } } ] },
      etiqueta:{ es:"Hackathon 30X · oct 2026",
                 en:"30X Hackathon · Oct 2026" },
      titulo:{ es:"VoBo: control para agentes de IA",
               en:"VoBo: a control layer for AI agents" },
      desc:{ es:"Decide si una acción sale, se revisa o se bloquea. En una prueba simulada se le escaparon 3 de 74 peligrosas.",
             en:"Decides if an action runs, gets reviewed or is blocked. In a simulated test it missed 3 of 74 dangerous ones." },
      url:"https://vobo-jev.vercel.app/",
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
    { grafico:{ dibujo:"registros", es:"Medicamentos con registro vigente, por año. En azul, renovaciones. INVIMA.",
                en:"Medicines with an active registration, by year. In blue, renewals. INVIMA.", corto:{ es:"Registros INVIMA", en:"INVIMA records" } },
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
    { grafico:{ dibujo:"calendario", es:"Cada cuadro, un día de ventas de una empresa ficticia, 2023 a 2026.",
                en:"Each square is a day of sales at a fictional company, 2023 to 2026.", corto:{ es:"Empresa ficticia", en:"Fictional company" } },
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
