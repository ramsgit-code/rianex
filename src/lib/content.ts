// ──────────────────────────────────────────────────────────────────────────
// Fuente única de contenido de la web (bilingüe ES / EN).
// El español va con tildes y ñ correctas. Toda copia visible sale de aquí.
// ──────────────────────────────────────────────────────────────────────────

export type Lang = "es" | "en";

export const LOGOS = {
  hospitalCapilar: "/logos/hospital-capilar.png",
  eventosBarcelona: "/logos/eventos-barcelona.png",
  growth4u: "/logos/growth4u.png",
  tribeca: "/logos/tribeca.png",
  monzo: "/logos/monzo.png",
  kintai: "/logos/kintai.png",
  teros: "/logos/teros.png",
  hulahoop: "/logos/hulahoop.png",
  dozen: "/logos/dozen.png",
};

export const content = {
  es: {
    nav: {
      links: [
        { href: "/servicios", label: "Servicios" },
        // /agentes-ia fuera del menú desde el 21-dic (decisión de Ramiro: el
        // foco es el servicio hecho, el agente es el cómo). La página sigue
        // viva: la enlazan el pie, la portada y /servicios.
        { href: "/soluciones", label: "Sectores" },
        { href: "/casos-de-exito", label: "Casos" },
        { href: "/sobre-mi", label: "Nosotros" },
        { href: "/blog", label: "Blog" },
      ],
      cta: "Mapa gratis de tu proceso",
      switchTo: "EN",
      switchLabel: "Ver en inglés",
    },

    hero: {
      eyebrow: "Automatización con IA, captación y software para empresas B2B",
      titlePre: "Automatiza ",
      titleRotating: [
        "tus procesos con IA",
        "las tareas que repite tu equipo",
        "tus propuestas comerciales",
        "el seguimiento a tus clientes",
      ],
      titlePost: " y gana horas cada semana.",
      ctaPrimary: "Pide el mapa de tu proceso",
      ctaSecondary: "Ver los servicios",
      note: "Primeros resultados en 4 semanas · Sin compromiso",
      proofMetric: "8 min",
      proofLabel: "de la llamada a la propuesta, antes 1-3 días",
      proofClient: "Eventos Barcelona",
      offeringTitle: "Qué hacemos",
      offering: [
        "Automatización de procesos con IA",
        "Captación: outbound en LinkedIn, listas y llamadas",
        "Software e IA a medida",
        "Auditoría de sistemas de IA y de su coste",
        "CRM: GoHighLevel y HubSpot",
        "Ofertas cerradas, con precio publicado",
      ],
      logosLabel: "Clientes con sistema activo",
    },

    capabilities: {
      tag: "Servicios",
      title: "Qué hacemos",
      subtitle:
        "Automatizamos los procesos y el proceso comercial de tu empresa, construimos el software que haga falta y auditamos los sistemas de IA antes de que escalen, conectado a las herramientas que ya usas.",
      chatLabel: "Ejemplo en vivo",
      kpiLabel: "En cifras",
      scrollHint: "Ver más servicios",
      more: "Ver el servicio en detalle",
      items: [
        {
          title: "Automatización de procesos con IA",
          slug: "automatizacion-procesos-ia",
          desc: "Con Claude, n8n, Make, Zapier o tareas programadas: tu operativa funciona sola.",
          kpis: [
            { value: "8 min", label: "de la llamada a la propuesta enviada, antes 1-3 días (Eventos Barcelona)" },
            { value: "17", label: "oportunidades en 7 semanas creadas por una IA que lee el correo (Eventos Barcelona)" },
            { value: "4-6 sem", label: "para tener el primer proceso en producción" },
          ],
        },
        {
          title: "Integración de GoHighLevel y HubSpot",
          slug: "integracion-gohighlevel-hubspot",
          desc: "Tu CRM conectado con ERP, facturación, agenda y WhatsApp, por API y webhooks.",
          kpis: [
            { value: "4", label: "integraciones base: entrada de contactos, conversación, agenda y facturación" },
            { value: "1", label: "sistema manda en cada dato; el resto lee, así nada se pisa" },
            { value: "0", label: "fallos silenciosos: cada integración reintenta y avisa si algo no entra" },
          ],
        },
        {
          title: "Migración de HubSpot a GoHighLevel",
          slug: "migracion-a-gohighlevel",
          desc: "Te pasamos de HubSpot u otro CRM a GoHighLevel sin perder tu histórico.",
          kpis: [
            { value: "0", label: "días sin CRM: los dos conviven hasta el cambio" },
            { value: "100", label: "contactos en una migración de prueba antes de mover el resto" },
            { value: "2-3 sem", label: "en una cuenta pequeña, contando el periodo en paralelo" },
          ],
        },
        {
          title: "Prospección autónoma y Go to Market",
          slug: "outbound-b2b",
          desc: "Un sistema en la nube, en tus cuentas, que busca clientes, les escribe y hace el seguimiento solo.",
          kpis: [
            { value: "24/7", label: "buscando, escribiendo y haciendo seguimiento en la nube, sin nadie delante" },
            { value: "0", label: "envíos desde tu dominio principal: dominios y buzones aparte, calentados" },
            { value: "100%", label: "de las respuestas clasificadas y en tu CRM" },
          ],
        },
        {
          title: "Captación de leads de Meta en GoHighLevel",
          slug: "embudo-de-captacion",
          desc: "Los leads de tus campañas de Meta, cualificados y agendados en automático.",
          kpis: [
            { value: "8", label: "workflows en producción en una clínica, con WhatsApp 24/7 (Hospital Capilar, con Growth4U)" },
            { value: "< 1 min", label: "en dar la primera respuesta a cada lead nuevo" },
            { value: "4", label: "niveles de scoring: frío, templado, caliente y premium" },
          ],
        },
        {
          title: "Agentes de IA para WhatsApp, Telegram y voz",
          slug: "agente-ia-whatsapp",
          desc: "Atienden y agendan citas 24/7 por WhatsApp, Telegram o teléfono, con voz en Vapi.",
          kpis: [
            { value: "24/7", label: "atención y agenda, también de noche y en fin de semana" },
            { value: "Sem. 4", label: "primer agente atendiendo en producción" },
            { value: "UE", label: "servidor propio en Europa si manejas datos sensibles" },
          ],
        },
      ],
    },

    cases: {
      tag: "Resultados",
      title: "Casos reales, sin maquetas.",
      subtitle:
        "Negocios reales: procesos automatizados, sistemas comerciales y agentes de IA en producción.",
      cta: "Leer casos completos",
      items: [
        {
          client: "Eventos Barcelona",
          slug: "eventos-barcelona",
          logo: LOGOS.eventosBarcelona,
          sector: "Eventos · Barcelona",
          tag: "Automatización de propuestas",
          challenge:
            "Cada propuesta tardaba entre 1 y 3 días en salir. Para cuando llegaba, el cliente ya se había enfriado o había pedido presupuesto a la competencia.",
          solution:
            "Creamos un formulario de intake que se rellena justo después de la llamada y genera la propuesta automáticamente en GoHighLevel, lista para revisar y enviar en minutos, con recordatorios de seguimiento programados.",
          stack: ["GoHighLevel"],
          metric: "8 min",
          metricLabel: "por propuesta tras la llamada; antes, días",
        },
        {
          client: "Tribeca Media",
          slug: "tribeca-media",
          logo: LOGOS.tribeca,
          sector: "Marketing · Agentes de IA",
          tag: "Agentes de IA de performance y contenido",
          challenge:
            "Su plataforma KEYWORKERS tenía un agente que leía las campañas de Meta Ads pero no actuaba sobre ellas: sin Google Ads, sin creatividades y sin saber cuánto gastaba en IA ni cuándo fallaba.",
          solution:
            "Construimos el Performance Agent, que revisa Meta y Google Ads, propone pausar, bajar presupuesto o crear campañas y lo ejecuta solo con aprobación humana, y genera creatividades nuevas cuando un anuncio se fatiga. El Content Agent tiene sus dos primeras líneas desplegadas.",
          stack: ["Python", "FastAPI", "PostgreSQL", "Claude", "Meta Ads", "Google Ads API", "GPT Image 2"],
          metric: "0",
          metricLabel: "acciones sobre campañas sin aprobación humana",
        },
        {
          client: "Growth4U",
          slug: "growth4u",
          logo: LOGOS.growth4u,
          sector: "Marketing · Agentes de IA",
          tag: "Plataforma de agentes + captación",
          challenge:
            "La agencia trabaja con una plataforma propia de agentes de IA que necesitaba piezas nuevas, y su captación y la de sus clientes B2B se hacían a mano, sin saber de dónde venía cada lead.",
          solution:
            "Con su equipo técnico construimos piezas de la plataforma: agentes conectados al CRM con permisos ajustados, cobro de APIs con el saldo de cada marca, la biblioteca de documentos y vídeo que encarga un agente. Y montamos su funnel en GoHighLevel y el outbound de sus clientes.",
          stack: ["MCP", "TypeScript", "PostgreSQL", "GoHighLevel", "Clay", "Valley"],
          metric: "8",
          metricLabel: "clientes de la agencia en los que hemos trabajado, de un banco a una clínica",
        },
        {
          client: "Hospital Capilar",
          slug: "hospital-capilar",
          logo: LOGOS.hospitalCapilar,
          sector: "Salud · Madrid",
          tag: "Con Growth4U · Cualificación de leads + Booking SDR",
          challenge:
            "Captaban muchos leads pero sin ningún filtro previo ni visibilidad del embudo: no sabían qué contactos merecía la pena trabajar ni en qué paso se perdían las oportunidades.",
          solution:
            "Con Growth4U, montamos un sistema en GoHighLevel que cualifica cada lead con un quiz de scoring, hace seguimiento automático por WhatsApp y, con un Booking SDR, agenda la cita directamente en Koibox. Todo el embudo queda medido de punta a punta: conversión, abandono, citas y ventas.",
          stack: ["GoHighLevel", "WhatsApp", "Koibox"],
          metric: "24/7",
          metricLabel: "WhatsApp y citas directas en Koibox",
        },
        {
          client: "Monzo",
          slug: "monzo",
          logo: LOGOS.monzo,
          sector: "Banca · España",
          tag: "Con Growth4U · Captación de asesorías y gestorías",
          challenge:
            "Monzo abre en España y Growth4U le ayuda a llegar a asesorías y gestorías. No había una lista de despachos, el equipo entraba a las citas sin contexto y la base casi no tenía móviles para el SDR.",
          solution:
            "Montamos la lista de despachos para LinkedIn, sacamos y validamos los móviles para las llamadas y automatizamos un resumen de la persona y del despacho que llega a Slack antes de cada cita.",
          stack: ["Google Maps", "Treg", "Valley", "GoHighLevel", "Unipile", "Claude", "Slack"],
          metric: "535",
          metricLabel: "móviles validados en una sola sesión para que llame el SDR",
        },
        {
          client: "Kintai",
          slug: "kintai",
          logo: LOGOS.kintai,
          sector: "Financiación para pymes · Barcelona",
          tag: "Con Growth4U · Listas B2B y outbound",
          challenge:
            "Una lista de 584 empresas en la que 183 no tenían contacto y solo el 9 % de los contactos tenía móvil.",
          solution:
            "Completamos decisores, emails y móviles cruzando varias fuentes, verificamos cada dato y cruzamos la lista con HubSpot y LinkedIn sin duplicados.",
          stack: ["Clay", "Treg", "ColdIQ", "Twilio", "HubSpot", "Valley"],
          metric: "×3",
          metricLabel: "contactos con móvil en un día: del 9 % al 26 %",
        },
        {
          client: "Teros",
          slug: "teros",
          logo: LOGOS.teros,
          sector: "Software · Agentes de IA",
          tag: "Con Growth4U · Prospección B2B y llamadas en caliente",
          challenge:
            "Empezaban a prospectar agencias y empresas B2B sin listas verificadas, y el comercial no se enteraba a tiempo de quién aceptaba la invitación en LinkedIn.",
          solution:
            "Listas con email, móvil y centralita verificados, una tarea de llamada en HubSpot por cada invitación aceptada y la medición por creador de su lanzamiento.",
          stack: ["ContactOut", "Treg", "HubSpot", "Valley", "PostHog"],
          metric: "63 %",
          metricLabel: "de los contactos con email de trabajo en la primera semana",
        },
        {
          client: "Hulahoop",
          slug: "hulahoop",
          logo: LOGOS.hulahoop,
          sector: "Fintech · Barcelona",
          tag: "Con Growth4U · Atribución de leads y outbound medido",
          challenge:
            "Los leads entraban en GoHighLevel sin canal ni fuente, y miles de mensajes de LinkedIn llevaban enlaces que no se podían medir.",
          solution:
            "Atribución automática con un control diario, UTM en los mensajes pendientes de 17 campañas sin tocarlos a mano y una comparativa de proveedores de datos por nicho.",
          stack: ["GoHighLevel", "Valley", "Python", "Clay", "Treg", "ColdIQ"],
          metric: "1.252",
          metricLabel: "mensajes de LinkedIn con su enlace medido, sin tocarlos a mano",
        },
        {
          client: "Dozen",
          slug: "dozen",
          logo: LOGOS.dozen,
          sector: "Inversión · Producto regulado",
          tag: "Con Growth4U · Campañas de Meta y Google Ads",
          challenge:
            "Un producto de inversión en el que cada anuncio pasa por legal, con poco plazo para salir en Meta y en Google.",
          solution:
            "La campaña de Meta montada por código, lanzada tras el visto bueno y seguida cada día, y Google Ads listo para importar con los textos aprobados y el aviso de riesgo en cada anuncio.",
          stack: ["Meta Ads API", "Google Ads Editor", "Python"],
          metric: "30",
          metricLabel: "registros con la campaña de Meta, lanzada tras el visto bueno de legal",
        },
      ],
    },

    testimonials: {
      tag: "Testimonios",
      pageTitle: "Lo que dicen los clientes",
      pageDesc:
        "Reseñas de clientes publicadas en Sortlist, una plataforma independiente para elegir agencia. Cada una con el proyecto que hicimos.",
      project: "Proyecto:",
      stars: "{n} de 5 estrellas",
      moreTitle: "Dónde comprobarlo",
      moreDesc:
        "Las reseñas están en nuestro perfil de Sortlist, donde las escribieron los propios clientes. En los casos de éxito está el detalle de cada proyecto: qué había antes, qué montamos y qué cambió.",
      moreSortlist: "Ver las reseñas en Sortlist",
      moreCases: "Ver los casos de éxito",
    },

    process: {
      tag: "Cómo trabajamos",
      title: "Cuatro pasos. Sin sorpresas.",
      steps: [
        { title: "Diagnóstico", desc: "30 min. Vemos tu proceso y qué sistema encaja." },
        { title: "Diseño", desc: "Arquitectura, integraciones y plan de migración si hace falta." },
        { title: "Implementación", desc: "Automatizaciones, agentes e integraciones en producción." },
        { title: "Entrega", desc: "Sistema activo + formación. Soporte de 30 días incluido." },
      ],
    },

    pricing: {
      tag: "Inversión",
      title: "Cuánto cuesta automatizar tu negocio",
      subtitle:
        "Rangos de referencia del sector. El alcance exacto —y el precio— se confirma en la consultoría gratuita, no antes.",
      tiers: [
        {
          name: "Implantación",
          range: "5.000 € – 25.000 €",
          desc: "Diseño, construcción y despliegue del sistema completo en producción, a precio cerrado.",
        },
        {
          name: "Operación gestionada",
          range: "1.000 € – 5.000 €/mes (proyectos grandes)",
          desc: "Operamos los agentes por ti: revisamos lo que hacen, corregimos fallos, controlamos el coste de la IA y te contamos el resultado cada mes.",
        },
      ],
      note: "Para proyectos de mayor escala también trabajamos con pricing por valor: un % del ahorro o la venta adicional que genera el sistema.",
    },

    faq: {
      tag: "Preguntas frecuentes",
      title: "Antes de que preguntes",
      items: [
        {
          q: "¿Qué es la automatización con IA?",
          a: "La automatización con IA consiste en que un sistema con inteligencia artificial haga un trabajo repetitivo que hoy hace una persona: contestar a un cliente, dar una cita, preparar un presupuesto o pasar datos de un programa a otro. Se diferencia de la automatización clásica en que la IA entiende el lenguaje y los documentos, así que resuelve casos que no siguen una regla fija, como un correo escrito a su manera o un PDF sin formato. En Rianex la montamos sobre las herramientas que ya usas y la operamos cada mes.",
        },
        {
          q: "¿Qué se puede automatizar con IA en una empresa?",
          a: "Lo que se repite mucho, sigue reglas y cuesta dinero cuando falla. En la práctica son cuatro trabajos: atender y dar cita por WhatsApp, web o teléfono; el seguimiento comercial, de la primera respuesta a la propuesta; las operaciones y el papeleo, como facturas, informes o traspasos entre programas; y la supervisión de la IA que la empresa ya tiene en marcha. Lo que pide criterio o trato personal sigue en manos de tu equipo, y cuando el agente no sabe resolver algo se lo pasa a una persona.",
        },
        {
          q: "¿Qué hace una agencia de automatización con IA?",
          a: "Una agencia de automatización con IA revisa cómo trabaja tu empresa, detecta las tareas que se repiten (contestar a clientes, dar citas, hacer seguimiento comercial, preparar propuestas y papeleo) y las automatiza con agentes de IA y herramientas como n8n, Make o Zapier, conectadas a tu CRM. En Rianex, con sede en Ávila, empezamos por una consultoría gratuita de 30 minutos, seguimos con la implantación y después operamos el sistema por una cuota mensual. Trabajamos con empresas de toda España y Latinoamérica.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "Depende del alcance: la consultoría de 30 minutos es gratuita, la implantación completa va de 5.000 € a 25.000 € y la operación gestionada se paga con una cuota mensual, publicada en cada oferta cerrada y de 1.000 € a 5.000 € al mes en los proyectos grandes. El precio exacto se confirma por escrito tras el diagnóstico.",
        },
        {
          q: "¿Cuánto tarda en estar en producción?",
          a: "Entre 4 y 8 semanas desde el diagnóstico, según el alcance. El primer sistema suele estar activo en la semana 4.",
        },
        {
          q: "¿Qué quiere decir que vendéis el trabajo hecho y no una herramienta?",
          a: "Que no te dejamos un software para que tu equipo aprenda a usarlo, lo configure y lo vigile. Montamos los agentes sobre tus herramientas y los operamos nosotros: contestan, preparan, registran y hacen el seguimiento, y nosotros revisamos lo que hacen, corregimos los errores y te contamos cada mes el resultado. Pagas la implantación una vez y una cuota mensual por la operación, y puedes compararla con lo que te costaría poner a una persona a hacer ese trabajo o a manejar la herramienta. En inglés se le llama service as software. Si algún día prefieres llevarlo tú, los datos, las cuentas y el código son de tu empresa.",
        },
        {
          q: "¿Para qué empresas trabajáis?",
          a: "Para empresas que quieren automatizar con IA procesos que hoy se hacen a mano y se repiten cada semana: pasar datos entre herramientas, clasificar correos o pedidos, preparar informes y propuestas, atender consultas o hacer seguimiento a clientes. Trabajamos sobre todo con agencias de marketing, empresas de eventos, clínicas y hospitales, inmobiliarias y negocios con cita previa, y también con empresas de servicios y B2B. El sector importa menos que el proceso: si la tarea es frecuente, sigue reglas y su fallo cuesta dinero, se puede automatizar. Trabajamos con empresas de España y Latinoamérica.",
        },
        {
          q: "¿Cómo funciona vuestra IA exactamente?",
          a: "No es una caja negra: usamos agentes de IA (LLMs) conectados a tu propio CRM, sea GoHighLevel o HubSpot, con reglas y flujos que diseñamos contigo en el diagnóstico. Ves exactamente qué automatiza cada paso, y el código y la infraestructura son tuyos.",
        },
        {
          q: "¿Trabajáis con HubSpot o solo con GoHighLevel?",
          a: "Con los dos. Si ya usas HubSpot, lo automatizamos y lo integramos con el resto de tus herramientas sin obligarte a cambiar. Si quieres pasar a GoHighLevel, hacemos la migración completa.",
        },
        {
          q: "¿Qué se migra al pasar a GoHighLevel?",
          a: "Contactos, empresas, oportunidades con sus etapas, notas, etiquetas y campos personalizados. Las automatizaciones, formularios y plantillas de correo se rehacen en GoHighLevel, porque no se pueden copiar tal cual entre plataformas. Validamos los datos antes de hacer el cambio y los dos CRM conviven hasta que todo cuadra.",
        },
        {
          q: "¿Con qué herramientas trabajáis?",
          a: "Para automatizar procesos, Claude y OpenAI, n8n, Make, Zapier y tareas programadas (crons). Para el proceso comercial, GoHighLevel y HubSpot como CRM, Clay para listas y enriquecimiento, Instantly para el email en frío y Valley para LinkedIn. Elegimos según tu caso y lo que ya usas, no al revés.",
        },
        {
          q: "¿Es un sistema a medida o una plantilla?",
          a: "A medida. Cada automatización se diseña sobre tu proceso real — no hay dos implementaciones iguales, aunque el stack (Claude, n8n, GoHighLevel, HubSpot, Clay) sea el mismo.",
        },
        {
          q: "¿También formáis al equipo para usar la IA?",
          a: "Sí. Toda implantación incluye la formación del equipo en lo que vaya a usar, y después el sistema lo operamos nosotros con la cuota mensual. Si lo que buscas es que el equipo empiece a usar la IA en su día a día, el Kit IA deja montado Claude o ChatGPT con cuentas de empresa y un asistente que responde con vuestros documentos, y hacemos talleres prácticos por perfil: dirección, ventas, atención y administración.",
        },
        {
          q: "¿La IA va a sustituir a mi equipo?",
          a: "No es el objetivo. La IA se queda con lo repetitivo —contestar lo de siempre, pasar datos de una herramienta a otra, confirmar citas, preparar documentos— y el equipo dedica ese tiempo a vender, atender los casos difíciles y cerrar. Donde más se nota no es en recortar costes, sino en lo que antes se perdía: leads que nadie contestaba a tiempo, citas sin confirmar o propuestas que llegaban tarde. En Eventos Barcelona, el equipo dejó de maquetar propuestas y dedica ese tiempo al seguimiento.",
        },
        {
          q: "¿Qué pasa con mis datos? ¿Cumple el RGPD y la ley europea de IA?",
          a: "Los datos se quedan en tus herramientas y en cuentas a nombre de tu empresa: tu CRM, tu correo, tu calendario y los proveedores de IA que elegimos contigo. Las acciones delicadas, como cambiar una campaña o enviar algo en tu nombre, pueden pasar por la aprobación de una persona antes de ejecutarse. Y los agentes que hablan con tus clientes avisan de que son una IA, como exige la ley europea de IA desde agosto de 2026.",
        },
        {
          q: "¿Cómo sé que me va a compensar?",
          a: "Antes de empezar dejamos por escrito el objetivo, cómo se mide y el precio. Medimos el punto de partida (horas, tiempo de respuesta, citas o propuestas) y, tras la entrega, comparamos el resultado con ese punto. Si en la consultoría vemos que no compensa, te lo decimos.",
        },
        {
          q: "¿Qué pasa si no encaja con mi negocio?",
          a: "Te lo decimos en la consultoría gratuita de 30 minutos, sin coste ni compromiso. Si no tiene sentido trabajar juntos, te lo decimos directamente.",
        },
      ],
    },

    finalCta: {
      titlePre: "¿Quieres saber qué ",
      titleHighlight: "sistema necesitas?",
      subtitle:
        "Consultoría gratuita de 30 minutos. Te decimos si tiene sentido trabajar juntos, sin compromiso.",
      button: "Pide el mapa de tu proceso",
    },

    pageCta: {
      title: "¿Qué resultado quieres conseguir con IA?",
      subtitle: "Consultoría gratuita de 30 minutos: vemos dónde se te escapan clientes, citas u horas y qué puedes conseguir.",
      button: "Pide el mapa de tu proceso",
    },

    footer: {
      tagline: "AI Workflow & Business Automation: montamos agentes de IA que hacen el trabajo repetitivo de tu empresa y los operamos por ti. Más citas, más ventas y horas devueltas al equipo, con las herramientas que ya usas.",
      cta: "Pide el mapa de tu proceso",
      links: [
        { href: "/servicios", label: "Servicios" },
        { href: "/casos-de-exito", label: "Casos de éxito" },
        { href: "/testimonios", label: "Testimonios" },
        { href: "/soluciones", label: "Sectores" },
        { href: "/agentes-ia", label: "Agentes de IA" },
        { href: "/agencia-de-ia", label: "Agencia de IA" },
        { href: "/consultoria-inteligencia-artificial", label: "Consultoría de inteligencia artificial" },
        { href: "/chatbot-para-empresas", label: "Chatbot para empresas" },
        { href: "/camaras-con-ia-para-restaurantes", label: "Cámaras con IA para restaurantes" },
        { href: "/camaras-con-ia-para-tiendas", label: "Cámaras con IA para tiendas" },
        { href: "/consultoria-ia-avila", label: "Consultoría de IA en Ávila" },
        { href: "/automatizacion-ia-castilla-y-leon", label: "Automatización en Castilla y León" },
        { href: "/sobre-mi", label: "Nosotros" },
        { href: "/blog", label: "Blog" },
        { href: "/diagnostico", label: "Mapa gratis de tu proceso" },
        { href: "/herramientas/calculadora-fuga-de-leads", label: "Calculadora de fuga de leads" },
      ],
      rights: "AI Workflow & Business Automation",
      servicesLabel: "Servicios",
      pagesLabel: "Rianex",
    },

    servicios: {
      tag: "Servicios",
      title: "Servicios de automatización con IA",
      description:
        "Cuatro trabajos que montamos a precio cerrado y operamos cada mes.",
      problemLabel: "Problema:",
      forWhoLabel: "Para quién:",
      cta: "Pide el mapa de tu proceso",
      more: "Ver el servicio en detalle",
      short: "Ver servicio",
      video: "Míralo en un minuto",
      bySector: "Por sector",
      builtOn: "Construido sobre",
      job: "Resultado",
      proofLabel: "Caso real",
      partOf: "Este servicio es una pieza de",
      pieces: "Con qué lo hacemos",
      howItWorks: "Cómo funciona y qué te contamos cada mes",
      outcomeLabel: "Lo que medimos",
      workPrice: "Precio: lo cerramos en la consultoría, según el volumen.",
      // Los cuatro TRABAJOS que vende Rianex (16-dic-2026, service as software),
      // en el mismo orden en ES y EN, más un grupo `extra` (cámaras, formación,
      // Kit IA) que sale en /servicios pero no en la portada. Los ids se usan
      // también en ofertas.ts (LineaId). Las fichas son las piezas de cada
      // trabajo: ninguna URL desaparece.
      groups: [
        {
          id: "atender",
          result: "Cada cliente recibe respuesta en minutos y, si encaja, sale con cita.",
          proof: { metric: "24/7", label: "respuesta por WhatsApp y cita en la agenda de la clínica, sin pasar por recepción", client: "Hospital Capilar, con Growth4U", href: "/casos-de-exito/hospital-capilar" },
          extra: false,
          title: "Atender y agendar",
          desc: "Que nadie se quede sin respuesta. Un agente contesta en WhatsApp, en la web o por teléfono, resuelve lo habitual, cualifica a quien escribe y le da cita en tu calendario. Lo que no sabe resolver pasa a una persona de tu equipo con la conversación delante. Es el trabajo por el que pagarías a una recepcionista unos 1.500 € al mes, y el agente no libra ni duerme.",
          outcome: "Cada mes te informamos del tiempo de respuesta, las citas agendadas y las conversaciones que han pasado a una persona.",
          slugs: ["agente-ia-whatsapp", "embudo-de-captacion", "creacion-de-webs", "agencia-geo"] as readonly string[],
        },
        {
          id: "seguimiento",
          result: "Ninguna oportunidad se queda sin respuesta ni sin seguimiento.",
          proof: { metric: "8 min", label: "de la llamada a la propuesta enviada; antes, de 1 a 3 días", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
          extra: false,
          title: "Seguimiento comercial",
          desc: "Que ninguna oportunidad se enfríe. Buscamos empresas que encajan, les escribimos por LinkedIn, correo o teléfono, preparamos las propuestas, seguimos los presupuestos enviados y reactivamos a los clientes parados, con todo registrado en tu CRM. Es el trabajo por el que pagarías a un comercial unos 2.000 € al mes.",
          outcome: "Cada mes te informamos de los contactos trabajados, las respuestas, las reuniones y los presupuestos que se han movido.",
          slugs: ["outbound-b2b", "outbound-linkedin", "cold-calling", "email-marketing", "generador-de-propuestas", "implementacion-crm-gohighlevel"] as readonly string[],
        },
        {
          id: "operaciones",
          result: "El papeleo sale solo y tu equipo recupera sus horas.",
          proof: { metric: "17", label: "oportunidades de venta que la IA sacó sola del correo en 7 semanas, sin que nadie las tecleara", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
          extra: false,
          title: "Operaciones y papeleo",
          desc: "Que el trabajo de oficina salga solo. Correos clasificados, pedidos y albaranes registrados, documentos preparados y datos que pasan entre el CRM, el ERP y las hojas de cálculo sin copiarlos a mano. Cuando la herramienta que hace falta no existe, la desarrollamos. Es el trabajo por el que pagarías a un administrativo unos 1.800 € al mes, y el agente no se equivoca al teclear.",
          outcome: "Cada mes te informamos de las horas que el equipo ha dejado de dedicar, los errores y los casos que el sistema no ha sabido resolver.",
          slugs: ["automatizacion-procesos-ia", "desarrollo-software-a-medida", "integracion-gohighlevel-hubspot", "migracion-a-gohighlevel"] as readonly string[],
        },
        {
          id: "responsable",
          result: "Tu IA hace lo que debe, cuesta lo que debe y mejora cada mes.",
          proof: { metric: "0", label: "cambios en las campañas de Meta y Google Ads sin el visto bueno de una persona", client: "Tribeca Media", href: "/casos-de-exito/tribeca-media" },
          extra: false,
          title: "Responsable de IA externo",
          desc: "Alguien que se ocupa de la IA de tu empresa sin que tengas que contratarlo. Decidimos contigo qué automatizar primero, implantamos los agentes, controlamos lo que gastan en modelos, revisamos lo que hizo otro proveedor y mejoramos el sistema cuando sale un modelo mejor.",
          outcome: "Cada mes te informamos del gasto en IA, los fallos, el tiempo ahorrado y lo siguiente de la hoja de ruta.",
          slugs: ["asesoramiento-ia", "ia-selectiva"] as readonly string[],
          sectorsLabel: "IA selectiva: dónde se aplica",
          sectors: [
            { label: "Atención al cliente" },
            { label: "Correos y pedidos" },
            { label: "Propuestas y documentos" },
            { label: "Flujos de n8n, Make o Zapier" },
            { label: "Asistentes internos" },
            { label: "Cómo se calcula el ahorro", href: "/blog/reducir-gasto-tokens-ia-selectiva" },
          ],
        },
        {
          id: "otros",
          result: "",
          proof: null,
          extra: true,
          title: "Otros servicios",
          desc: "Lo que hacemos aparte de los cuatro trabajos: controlar la operación con las cámaras que ya tienes, formar al equipo en lo que va a usar por su cuenta y el Kit IA para empezar con orden.",
          outcome: "",
          slugs: ["control-con-camaras-ia", "formacion-ia-empresas", "kit-ia"] as readonly string[],
          sectorsLabel: "Cámaras con IA, por sector",
          sectors: [
            { label: "Restaurantes y bares", href: "/camaras-con-ia-para-restaurantes" },
            { label: "Parkings", href: "/camaras-con-ia-para-parkings" },
            { label: "Supermercados", href: "/camaras-con-ia-para-supermercados" },
            { label: "Tiendas", href: "/camaras-con-ia-para-tiendas" },
            { label: "Varios locales", href: "/videoanalitica-varios-locales" },
            { label: "Almacenes y logística", href: "/camaras-con-ia-para-almacenes" },
            { label: "Gimnasios", href: "/camaras-con-ia-para-gimnasios" },
            { label: "Talleres mecánicos", href: "/camaras-con-ia-para-talleres" },
            { label: "Limpieza", href: "/camaras-con-ia-para-limpieza" },
          ],
        },
      ],
      complementary: {
        title: "Para empezar",
        more: "Saber más",
        desc: "Antes de encargarnos un trabajo, puedes saber dónde estás sin pagar nada o con una revisión de alcance pequeño.",
        items: [
          {
            title: "Mapa gratis de tu proceso",
            desc: "En 30 minutos dibujamos contigo un proceso, vemos qué trabajo te conviene delegar primero y te llevas el mapa, aunque no trabajemos juntos.",
            href: "/diagnostico",
            cta: "Pedir el mapa",
          },
          {
            title: "Auditoría de agentes y automatizaciones",
            desc: "Revisamos un sistema de IA que ya tienes, hecho por nosotros o por otros, antes de escalarlo: qué falla, qué cuesta y qué reforzar primero.",
            href: "/blog/revisar-sistema-de-agentes-ia-antes-de-escalar",
            cta: "Qué revisamos antes de escalar",
          },
          {
            title: "Control del coste de la IA",
            desc: "Medimos cuánto gasta cada agente en modelos de IA y avisamos cuando el gasto se dispara o algo falla. Es la última fase de la IA selectiva.",
            href: "/servicios/ia-selectiva",
            cta: "Ver el servicio de IA selectiva",
          },
          {
            title: "Medición del punto de partida",
            desc: "Antes de automatizar, medimos cuánto tarda y cuánto se pierde hoy, para comparar el resultado después.",
            href: "/blog/medir-un-proceso-antes-de-automatizarlo",
            cta: "Cómo medir un proceso",
          },
          {
            title: "Calculadora de fuga de leads",
            desc: "Gratis y sin registro: cuánto dinero se pierde al año por los leads que no llegan a una conversación.",
            href: "/herramientas/calculadora-fuga-de-leads",
            cta: "Abrir la calculadora",
          },
        ],
      },
      items: [
        {
          slug: "automatizacion-procesos-ia",
          area: "Operativa",
          title: "Automatización de procesos con IA",
          tagline: "Las tareas repetitivas, hechas solas.",
          problem:
            "Tu equipo pierde horas copiando datos, contestando lo mismo y persiguiendo tareas que una máquina haría sin fallos.",
          forWho: "Empresas que quieren automatizar con IA los procesos manuales que repiten cada semana.",
          deliverables: [
            "Mapa de procesos y qué automatizar primero",
            "Flujos con IA en GoHighLevel, HubSpot o n8n",
            "Documentos, correos y propuestas generados con IA",
            "Alertas y tareas automáticas para el equipo",
          ],
        },
        {
          slug: "integracion-gohighlevel-hubspot",
          area: "CRM",
          title: "Integración de GoHighLevel y HubSpot",
          tagline: "Tu CRM hablando con el resto de tus herramientas.",
          problem:
            "El CRM vive aislado: los datos se copian a mano entre la web, la agenda, la facturación y WhatsApp, y nadie se fía de lo que pone.",
          forWho: "Empresas que quieren que los datos pasen solos entre GoHighLevel o HubSpot y el resto de sus herramientas.",
          deliverables: [
            "Integraciones por API, webhooks y MCP",
            "Sincronización con ERP, facturación, agenda y formularios",
            "Conexión de WhatsApp, correo y chat web",
            "Monitorización y avisos si una integración falla",
          ],
        },
        {
          slug: "migracion-a-gohighlevel",
          area: "CRM",
          title: "Migración a GoHighLevel",
          tagline: "De HubSpot u otro CRM a GoHighLevel, con todo tu histórico.",
          problem:
            "Pagas varias herramientas que no se hablan entre sí, o tu CRM actual se ha quedado caro o corto, pero cambiar da miedo por lo que se puede perder.",
          forWho: "Empresas en HubSpot, Pipedrive, Zoho, Salesforce u hojas de cálculo que quieren unificar en GoHighLevel.",
          deliverables: [
            "Auditoría del CRM actual y plan de migración",
            "Migración de contactos, empresas, oportunidades, notas y campos",
            "Automatizaciones, formularios y plantillas rehechos en GoHighLevel",
            "Validación de datos, convivencia de ambos CRM y formación del equipo",
          ],
        },
        {
          slug: "outbound-b2b",
          area: "Ventas",
          title: "Prospección autónoma y Go to Market B2B",
          tagline: "Un sistema en la nube que busca clientes, les escribe y hace el seguimiento solo.",
          problem:
            "Dependes de referidos o del inbound, o prospectas a mano: buscar empresas, escribirles y perseguir respuestas se come la semana y no escala.",
          forWho: "Empresas B2B que quieren su propio sistema de generación de clientes, y empresas que sacan un producto al mercado y necesitan saber a quién vendérselo primero.",
          deliverables: [
            "Cliente ideal, scoring y cualificación de empresas con SABI, Clay y Databricks",
            "Dominios y buzones aparte, calentados y autenticados",
            "Secuencias de email con Instantly o Lemlist y LinkedIn con Valley, con seguimiento automático",
            "Todo en la nube y en tus cuentas, con cada respuesta en HubSpot o GoHighLevel",
          ],
        },
        {
          slug: "agente-ia-whatsapp",
          area: "Atención y agenda",
          title: "Agentes de IA para WhatsApp, Telegram y voz",
          tagline: "Atienden, cualifican y agendan citas 24/7, por escrito o por teléfono.",
          problem:
            "Los clientes escriben o llaman a cualquier hora y nadie contesta a tiempo, o tu equipo responde cien veces lo mismo.",
          forWho: "Negocios con cita previa, como clínicas, talleres mecánicos, peluquerías, fisioterapeutas o gestorías, inmobiliarias que agendan visitas y cualquier empresa que recibe consultas por WhatsApp, Telegram, teléfono o la web.",
          deliverables: [
            "Agente en la API oficial de WhatsApp Business o en Telegram, también en chat web",
            "Agente de voz creado en Vapi que atiende llamadas y agenda",
            "Conectado a tu agenda y a GoHighLevel o HubSpot, con salida a una persona en los casos raros",
            "Servidor propio en la UE si lo necesitas, con mantenimiento",
          ],
        },
        {
          slug: "implementacion-crm-gohighlevel",
          area: "CRM",
          title: "Implantación de CRM",
          tagline: "GoHighLevel o HubSpot, montado a tu proceso y con el pipeline a la vista.",
          problem:
            "Sin un CRM central, todo vive en la cabeza, en hojas de cálculo y en WhatsApp.",
          forWho: "Negocios sin CRM o con uno desordenado.",
          deliverables: [
            "GoHighLevel o HubSpot configurado a tu proceso",
            "Pipelines, etapas y automatizaciones",
            "Integración de canales (WhatsApp, correo, redes)",
            "Formación de uso para tu equipo",
          ],
        },
        {
          slug: "embudo-de-captacion",
          area: "Captación",
          title: "Captación y cualificación de leads de Meta",
          tagline: "Los leads de tus campañas, filtrados y agendados en automático.",
          problem:
            "Inviertes en campañas de Meta y entran leads, pero no sabes cuáles son buenos hasta perder tiempo hablando con ellos.",
          forWho: "Empresas que captan con anuncios en Facebook e Instagram y quieren cualificar y hacer seguimiento de cada lead en automático, en GoHighLevel.",
          deliverables: [
            "Formularios de Meta Lead Ads, landing o quiz conectados a GoHighLevel",
            "Scoring automático (frío / templado / caliente / premium)",
            "Booking SDR que agenda en tu calendario",
            "Nurturing por correo y WhatsApp",
          ],
        },
        {
          slug: "generador-de-propuestas",
          area: "Ventas",
          title: "Generador de propuestas automático",
          tagline: "Propuestas en minutos, no en días.",
          problem:
            "Crear propuestas a mano es lento y pierdes el momento con el cliente.",
          forWho: "Empresas de servicios que envían varias propuestas al mes y quieren dejar de hacerlas a mano.",
          deliverables: [
            "Formulario de intake tras la llamada",
            "Aplicación de propuestas en Vercel: web y PDF al momento",
            "Pipeline de propuestas en tu CRM para ver cómo evoluciona cada una",
            "Recordatorios de seguimiento automáticos",
          ],
        },
        {
          slug: "desarrollo-software-a-medida",
          area: "Software",
          title: "Desarrollo de software a medida",
          tagline: "Aplicaciones internas, portales y agentes de IA, en producción y a tu nombre.",
          problem:
            "El negocio funciona sobre hojas de cálculo que solo entiende una persona, herramientas que no se hablan entre sí y un ERP que nadie se atreve a tocar.",
          forWho: "Empresas que necesitan una herramienta propia para un proceso concreto y no la encuentran hecha, o que tienen un prototipo que hay que llevar a producción.",
          deliverables: [
            "Aplicación interna o portal para clientes, con usuarios y permisos",
            "Agentes de IA con aprobación humana donde la decisión cuesta dinero",
            "Integración con tu ERP, MES o CRM por API y MCP",
            "Código, datos e infraestructura a nombre de tu empresa",
          ],
        },
        {
          slug: "creacion-de-webs",
          area: "Web",
          title: "Creación de páginas web",
          tagline: "Una web rápida que capta, cualifica y mete cada contacto en tu CRM.",
          problem:
            "Tu web es un folleto: tarda en cargar, no aparece en Google y los pocos formularios que llegan acaban en un correo que nadie mira a tiempo.",
          forWho: "Empresas que necesitan una web nueva o rehacer la que tienen, y quieren que funcione como canal de captación conectado a GoHighLevel o HubSpot.",
          deliverables: [
            "Web en Next.js sobre Vercel, o embudos en GoHighLevel si encaja mejor",
            "Formularios y cuestionarios que cualifican y crean el contacto en tu CRM",
            "SEO técnico y GEO de base: velocidad, indexación, datos estructurados y llms.txt",
            "Google Analytics 4 y Search Console configurados, y aviso al equipo con cada contacto",
          ],
        },
        {
          slug: "agencia-geo",
          area: "GEO",
          title: "GEO: aparecer en ChatGPT y en la IA de Google",
          tagline: "Medimos si los asistentes de IA te nombran y trabajamos para que lo hagan.",
          problem:
            "Tus clientes preguntan a ChatGPT o a Gemini qué empresa contratar, y la respuesta nombra a tu competencia. Tú no sabes si sales, ni por qué.",
          forWho: "Empresas que ya captan clientes por internet y quieren estar en las respuestas de los asistentes de IA, además de en Google.",
          deliverables: [
            "Medición de partida: las preguntas de tus clientes, hechas a los asistentes, con quién sale y qué fuentes citan",
            "Web legible para los asistentes: texto en el HTML, respuesta directa en cada página, datos estructurados y llms.txt",
            "Contenido que responde a las preguntas en las que no sales",
            "Trabajo para entrar en las fuentes que los asistentes citan en tu sector, y nueva medición cada mes",
          ],
        },
        {
          slug: "email-marketing",
          area: "Email",
          title: "Email marketing automatizado",
          tagline: "Tus contactos, segmentados y con el correo que toca en cada momento.",
          problem:
            "Tienes cientos o miles de contactos en el CRM que no reciben nada, o reciben todos la misma newsletter, y no sabes qué correo trae ventas.",
          forWho: "Empresas con una base propia de clientes y contactos, en GoHighLevel o HubSpot, que quieren newsletters, nurturing y reactivación que salgan solos.",
          deliverables: [
            "Segmentación de la base por etapa, interés y actividad",
            "Secuencias automáticas de bienvenida, nurturing, reactivación y postventa",
            "Entregabilidad: dominio autenticado (SPF, DKIM y DMARC), bajas y limpieza de rebotes",
            "Newsletter con plantilla propia y medición de lo que acaba en venta",
          ],
        },
        {
          slug: "outbound-linkedin",
          area: "LinkedIn",
          title: "Outbound en LinkedIn",
          tagline: "Invitaciones y mensajes a quien decide, con cada respuesta en tu CRM.",
          problem:
            "Tus clientes están en LinkedIn, pero escribir a mano a cada uno no escala y los mensajes genéricos no los contesta nadie.",
          forWho: "Empresas B2B cuyo comprador es un cargo concreto (dirección, compras, RR. HH., tecnología) y está activo en LinkedIn.",
          deliverables: [
            "Perfil de LinkedIn preparado para quien lo visita después de la invitación",
            "Búsquedas en Sales Navigator por sector, tamaño, cargo y zona",
            "Secuencias de invitación y mensajes con Valley, aprobados antes de enviar",
            "Respuestas clasificadas en GoHighLevel o HubSpot, con enlace para reservar reunión",
          ],
        },
        {
          slug: "cold-calling",
          area: "Teléfono",
          title: "Cold calling B2B",
          tagline: "Llamadas en frío con lista, guion y cada llamada registrada en el CRM.",
          problem:
            "Llamar en frío sin método quema la lista: números que no existen, nadie sabe a quién se llamó ni qué se dijo, y los interesados se pierden sin seguimiento.",
          forWho: "Empresas B2B con un ticket que justifica una conversación y un comprador que contesta antes al teléfono que al email.",
          deliverables: [
            "Lista de empresas y cargos con teléfono verificado, cruzada con los sistemas de exclusión publicitaria",
            "Guiones y respuestas a objeciones por segmento",
            "Marcador conectado al CRM: cada llamada, su resultado y el siguiente paso registrados",
            "Agentes de voz con IA en Vapi solo donde la ley lo permite, avisando de que son una IA",
          ],
        },
        {
          slug: "ia-selectiva",
          area: "Coste y fiabilidad de la IA",
          title: "IA selectiva",
          tagline: "Tus agentes de IA, más baratos, más rápidos y con menos errores: el modelo solo donde hace falta.",
          problem:
            "Tus agentes razonan en cada ejecución cosas que siempre se resuelven igual: pagas tokens de más, las respuestas tardan y a veces el modelo falla en algo que una regla no fallaría nunca.",
          forWho: "Empresas que ya tienen agentes o flujos con IA en marcha, montados por nosotros o por otros, y quieren que cuesten menos y fallen menos. También sirve para diseñar así un sistema nuevo desde el principio.",
          deliverables: [
            "Coste de cada tarea medido en tokens, tiempo y errores",
            "Mapa del flujo: qué pasa a reglas y qué se queda en el modelo",
            "Rediseño en n8n, Make, tu CRM o código",
            "Avisos y tope de gasto para la IA que se queda",
          ],
        },
        {
          slug: "control-con-camaras-ia",
          area: "Visión artificial",
          title: "Control con cámaras e IA",
          tagline: "Videoanalítica con tus cámaras: mide esperas, colas y ocupación, y avisa.",
          problem:
            "Tienes cámaras, pero solo se miran cuando ya ha pasado algo: nadie sabe cuánto espera una mesa, cuántas plazas quedan libres o cuánto dura la cola.",
          forWho: "Restaurantes, parkings, supermercados, tiendas, almacenes, talleres y servicios de limpieza que quieren medir y controlar la operación con las cámaras que ya tienen.",
          deliverables: [
            "Prueba con las grabaciones de tus cámaras",
            "Zonas y reglas por mesa, plaza, caja o muelle",
            "Avisos al encargado por WhatsApp, Telegram o pantalla",
            "Panel con esperas y ocupación por zona y franja",
          ],
        },
        {
          slug: "kit-ia",
          area: "Adopción de IA",
          title: "Kit IA para empresas",
          tagline: "Tu equipo usando IA desde la primera semana, con orden.",
          problem:
            "Cada persona usa ChatGPT a su manera, con su cuenta personal, sin saber qué datos puede pegar ni cómo sacarle partido de verdad.",
          forWho: "Empresas que quieren que todo el equipo use la IA en su trabajo diario, antes o a la vez que automatizan procesos.",
          deliverables: [
            "Claude o ChatGPT configurado para la empresa, con cuentas y permisos",
            "Asistente interno que responde con vuestros documentos",
            "Plantillas por puesto: ventas, atención, administración y dirección",
            "Guía de uso de datos y formación, con 30 días de dudas resueltas",
          ],
        },
        {
          slug: "formacion-ia-empresas",
          area: "Formación",
          title: "Formación en IA para equipos",
          tagline: "Talleres prácticos con las tareas y documentos de tu empresa.",
          problem:
            "El equipo ha oído hablar de la IA pero no sabe aplicarla a su trabajo, y los cursos genéricos se olvidan en una semana.",
          forWho: "Empresas que quieren formar a dirección, ventas, atención o administración en el uso práctico de la IA.",
          deliverables: [
            "Talleres prácticos, presenciales o en remoto",
            "Contenido hecho con los procesos y documentos de tu empresa",
            "Itinerarios por perfil: dirección, ventas, atención, administración y técnico",
            "Plantillas y material que se quedan en la empresa",
          ],
        },
        {
          slug: "asesoramiento-ia",
          area: "Estrategia",
          title: "Asesoramiento en IA",
          tagline: "Un responsable de IA a tiempo parcial, de tu lado cada mes.",
          problem:
            "Sabes que la IA puede ayudarte, pero no tienes a nadie dentro que decida qué automatizar, con qué herramientas y a qué proveedor creer.",
          forWho: "Dirección de pymes y empresas medianas que quieren una hoja de ruta de IA y alguien que la siga con ellos.",
          deliverables: [
            "Mapa de procesos y hoja de ruta por orden de impacto",
            "Elección de herramientas y revisión de propuestas de proveedores",
            "Reunión mensual de seguimiento con dirección",
            "Coste y resultado de la IA medidos cada mes",
          ],
        },
      ],
    },

    soluciones: {
      tag: "Soluciones",
      title: "Adaptado a tu sector",
      description:
        "Los procesos que más se repiten en cada sector, cómo los automatizamos y cómo los operamos después por ti. Si el tuyo no está, el método es el mismo: empezamos por el proceso que más cuesta.",
      problemLabel: "Problema:",
      solutionLabel: "Solución:",
      caseLabel: "Caso:",
      link: "Ver los casos",
      more: "Ver la solución para el sector",
      moreFor: "Ver la solución para",
      faqTitle: "Preguntas frecuentes",
      faq: [
        {
          q: "¿Trabajáis solo con estos sectores?",
          a: "No. Estos son los sectores con página propia, y trabajamos también con empresas de servicios y B2B. El sector importa menos que el proceso: si la tarea es frecuente, sigue reglas y su fallo cuesta dinero, se puede automatizar.",
        },
        {
          q: "¿Por qué proceso se empieza?",
          a: "Por el que más cuesta hoy, en horas o en clientes que se pierden. Conviene medirlo antes de automatizar (cuánto tarda y cuánto se pierde) para poder comparar el resultado después.",
        },
        {
          q: "¿Hay que cambiar de herramientas?",
          a: "No necesariamente. Elegimos según tu caso y lo que ya usáis, no al revés: la automatización se conecta a vuestro CRM, agenda, correo, WhatsApp o software del sector. Si el CRM se queda corto, también implantamos GoHighLevel o HubSpot y migramos los datos.",
        },
        {
          q: "¿Cómo sé si mi caso encaja?",
          a: "En la consultoría gratuita de 30 minutos: vemos cómo se hace hoy el proceso y te decimos qué automatizar, integrar o migrar primero.",
        },
      ],
      items: [
        {
          sector: "Marketing",
          slug: "agencias-de-marketing",
          title: "Agencias de Marketing",
          pain: "Agentes de IA que nadie de fuera ha revisado, una factura de IA que sube y clientes que piden IA que tu equipo no llega a construir.",
          solution: "Auditamos los agentes que ya tienes, construimos lo que falta con aprobación humana y lo operamos cada mes, con el coste medido por cliente.",
          reference: "Tribeca Media y Growth4U",
        },
        {
          sector: "Eventos",
          slug: "eventos",
          title: "Empresas de Eventos",
          pain: "Presupuestos que tardan días; el cliente ya eligió a otro.",
          solution: "Propuesta automática tras el formulario de intake.",
          reference: "EB Eventos Barcelona",
        },
        {
          sector: "Salud",
          slug: "clinicas",
          title: "Clínicas y Hospitales",
          pain: "Llamadas sin conversión por falta de filtro previo.",
          solution: "Precualificación por tratamiento, urgencia y presupuesto en GoHighLevel.",
          reference: "Hospital Capilar (con Growth4U)",
        },
        {
          sector: "Formación",
          slug: "academias",
          title: "Academias y Formación",
          pain: "Muchos interesados, pocos matriculados y sin seguimiento.",
          solution: "Captación y nurturing automático en GoHighLevel.",
        },
        {
          sector: "Inmobiliario",
          slug: "inmobiliarias",
          title: "Inmobiliarias",
          pain: "Los leads de los portales se enfrían antes de que alguien los llame.",
          solution: "Respuesta al momento a cada lead, cualificación por presupuesto y zona, visitas agendadas y cada operación en el CRM.",
        },
        {
          sector: "Cita previa",
          slug: "negocios-con-cita",
          title: "Negocios con Cita Previa",
          pain: "Peluquerías, estética, fisioterapia o centros deportivos: huecos vacíos por ausencias y mensajes contestados a deshoras.",
          solution: "Un agente que agenda 24/7, confirma y recuerda la cita, y rellena las cancelaciones con la lista de espera.",
        },
        {
          sector: "Industria",
          slug: "industria-logistica",
          title: "Industria y Logística",
          pain: "Producción y pedidos en hojas de cálculo, un ERP que no llega a planta y pedidos que se teclean a mano.",
          solution: "La aplicación que sustituye a la hoja, conectada a tu ERP, pedidos leídos con IA y cuadros de mando que se actualizan solos.",
        },
        {
          sector: "Asesorías",
          slug: "asesorias-gestorias",
          title: "Gestorías y Asesorías",
          pain: "El trimestre se va en buscar documentos: pedirlos tres veces, averiguar de quién es cada PDF y repartir el buzón común.",
          solution: "Reclamamos lo que falta, leemos lo que llega y lo dejamos en la carpeta de cada cliente y trimestre, sin cambiar de programa.",
        },
      ],
    },

    casos: {
      tag: "Casos de éxito",
      title: "Sistemas que funcionan hoy",
      description:
        "Lo que montamos en cada empresa y lo que cambió, con cifras.",
      stackLabel: "Stack implementado",
      control: {
        title: "Cómo controlamos lo que hace la IA",
        lead: "Poner un agente en marcha es la parte fácil. Lo difícil es que siga haciendo lo correcto cuando cambian los modelos, las herramientas y los datos. Así lo hacemos:",
        items: [
          {
            title: "Una persona aprueba antes de que actúe",
            desc: "En Tribeca Media, el agente propone pausar campañas o bajar presupuesto en Meta y Google Ads, pero no ejecuta nada sin el visto bueno de una persona. Cada acción queda registrada.",
            href: "/blog/agentes-de-ia-con-aprobacion-humana",
            label: "Cómo se diseña la aprobación humana",
          },
          {
            title: "Pruebas antes de cada cambio",
            desc: "En Tribeca, el bloque de observabilidad y coste que construimos lleva 135 tests automáticos, dentro de una plataforma que pasa casi 1.000. En un agente de atención, antes de cambiar de modelo o de instrucciones pasamos una batería de conversaciones reales: si empeora, no se cambia.",
            href: "/blog/revisar-sistema-de-agentes-ia-antes-de-escalar",
            label: "Qué revisar antes de escalar",
          },
          {
            title: "El coste de la IA, medido y con tope",
            desc: "En Tribeca, el coste de cada llamada a la IA se registra por cliente y tiene un tope diario. El modelo se elige por su coste por respuesta correcta, no por el precio por token.",
            href: "/blog/coste-agente-de-ia-en-produccion",
            label: "Cómo se mide el coste de un agente",
          },
        ],
      },
    },

    sobreMi: {
      tag: "Sobre mí",
      title: "Ramiro Pérez Rodero, ingeniero industrial que automatiza negocios con IA",
      intro: [
        "Soy Ramiro Pérez Rodero, ingeniero industrial. Vengo de trabajar en plantas industriales y hoy aplico ese rigor de procesos a la automatización con IA de negocios.",
        "Rianex es la agencia de automatización con IA que dirijo desde Ávila. Trabajamos con empresas de España y Latinoamérica, de la operativa del día a día al proceso comercial: montamos el sistema, lo ponemos en producción y después lo operamos cada mes.",
      ],
      linkedin: "Ver mi perfil en LinkedIn",
      pillarsLabel: "Mi terreno",
      pillars: [
        {
          title: "Ingeniería industrial",
          desc: "Rigor de procesos, control y sistemas aplicado a tu operativa comercial.",
        },
        {
          title: "Plantas industriales",
          desc: "Experiencia en entornos productivos reales y en la integración OT/IT.",
        },
        {
          title: "Automatización con IA",
          desc: "Agentes, datos e integraciones funcionando en producción, no en demo.",
        },
      ],
      specialtiesLabel: "Especialidades técnicas",
      specialties: [
        "Automatización de procesos y flujos de trabajo",
        "Integraciones de GoHighLevel y HubSpot con ERP, MES y otras herramientas vía API y MCP",
        "Migraciones de CRM a GoHighLevel",
        "Agentes de IA con Claude y OpenAI, en servidor propio si hace falta",
        "Outbound B2B: Clay, Instantly, Valley y LinkedIn",
        "Embudos de captación, cualificación y cierre",
        "Orquestación con n8n, Make, Zapier, crons, GoHighLevel y HubSpot",
        "Datos, scoring y métricas de todo el embudo",
      ],
      principlesLabel: "Cómo trabajo",
      principles: [
        "Diagnóstico y arquitectura antes de construir",
        "Entregables claros y medibles",
        "Sistemas en producción, no prototipos",
        "El sistema es tuyo: código e infraestructura propios, sin dependencias",
        "Después de la entrega, lo operamos y lo mejoramos cada mes",
      ],
      stackLabel: "Stack técnico",
      stack: [
        "GoHighLevel",
        "HubSpot",
        "n8n",
        "Make",
        "Zapier",
        "Claude / OpenAI",
        "Clay",
        "Instantly",
        "Lemlist",
        "Valley",
        "SABI",
        "Databricks",
        "Vapi",
        "Vercel",
        "Python",
        "API REST & MCP",
        "VPS / Docker",
        "WhatsApp / Telegram",
      ],
      ctaTitle: "¿Hablamos de tu proceso?",
      ctaSubtitle: "30 minutos para ver si tiene sentido trabajar juntos.",
      ctaButton: "Pide el mapa de tu proceso",
    },

    diagnostico: {
      tag: "Consultoría gratuita",
      title: "El mapa de un proceso en 30 minutos",
      description:
        "Elegimos un proceso, lo dibujamos contigo y te decimos qué automatizaríamos primero y cuánto costaría. Te quedas el mapa aunque no trabajemos juntos.",
      bullets: [
        "Elegimos un proceso: las propuestas, los leads, las facturas o el que más horas os quite",
        "Lo dibujamos contigo paso a paso y apuntamos cuánto tarda hoy",
        "Te decimos qué automatizaríamos primero y cuánto costaría",
        "Te mandamos el mapa por escrito y es tuyo, trabajemos juntos o no",
        "Sin compromiso ni venta agresiva",
      ],
      garantias: {
        title: "Lo que no cambia, trabajemos juntos o no",
        items: [
          {
            title: "El código y los datos son tuyos",
            desc: "Todo se monta en cuentas a nombre de tu empresa: tu CRM, tu correo, tu calendario. El código y la infraestructura son tuyos desde el primer día.",
          },
          {
            title: "Si lo dejas, te llevas el sistema",
            desc: "Nada queda atado a nosotros. Si un día prefieres llevarlo tú, te entregamos el sistema documentado y sigues con tu equipo o con otro proveedor.",
          },
          {
            title: "La IA no sustituye a tu equipo",
            desc: "Se queda con lo repetitivo; tu equipo, con lo que pide criterio y trato. Antes de empezar dejamos por escrito qué tareas deja de hacer cada persona.",
          },
        ],
      },
      cuota: {
        title: "Qué incluye la cuota mensual",
        lead: "La operación no es dejar el sistema encendido. Esto es lo que hacemos cada mes por la cuota:",
        items: [
          "Vigilamos los agentes y corregimos los fallos antes de que lleguen a tus clientes.",
          "Cada acción de la IA queda registrada con su coste, con un tope para que el gasto no se dispare.",
          "Una persona revisa lo que hace el sistema y valida lo que lo necesita.",
          "Un informe cada mes: el resultado frente al punto de partida y lo que ha costado la IA.",
          "Ajustes cuando cambia tu proceso o cuando sale un modelo mejor y más barato.",
          "El alojamiento y el mantenimiento, para que no tengas que ocuparte de nada.",
        ],
      },
      howTitle: "Cómo es la consultoría gratuita de automatización",
      how: [
        {
          title: "El formulario",
          desc: "Cinco pasos cortos: contacto, tu negocio, tu mercado, cómo trabajáis hoy (CRM, WhatsApp, cuánto tarda una propuesta) y qué quieres conseguir. Lo leemos antes de la llamada. Si quieres, puedes contarle además tu caso por chat a nuestro asistente de IA, en unos 3 minutos.",
        },
        {
          title: "La llamada",
          desc: "30 minutos. Al terminar el formulario eliges hora en el calendario. Elegimos un proceso y lo dibujamos contigo: quién hace cada paso, con qué herramienta y cuánto tarda. Al final te decimos qué automatizaríamos primero y cuánto costaría.",
        },
        {
          title: "El mapa",
          desc: "Después de la llamada te mandamos el mapa por escrito: los pasos del proceso, dónde se va el tiempo y qué haríamos primero. Es tuyo aunque no trabajemos juntos, y te sirve igual con tu equipo o con otro proveedor.",
        },
      ],
      faqTitle: "Preguntas frecuentes",
      faq: [
        {
          q: "¿Cuánto cuesta el mapa?",
          a: "Nada, y no compromete a nada. Si después seguimos, la implantación va a precio cerrado por escrito, la mitad al empezar y la otra mitad a la entrega, y después hay una cuota mensual por operarlo. Las ofertas publicadas parten de 1.500 € + IVA; un proyecto a medida va de 5.000 € a 25.000 €. El precio exacto depende del alcance y se confirma en la consultoría, no antes.",
        },
        {
          q: "¿Qué me llevo si no trabajamos juntos?",
          a: "El mapa del proceso: cada paso, quién lo hace, con qué herramienta y cuánto tarda, y lo que automatizaríamos primero. Puedes usarlo con tu equipo o enseñárselo a otro proveedor.",
        },
        {
          q: "¿Qué tengo que preparar?",
          a: "Nada especial. Ayuda tener pensado qué proceso os quita más tiempo, cuántas veces se repite a la semana y qué herramientas usáis: CRM, correo, hojas de cálculo o WhatsApp.",
        },
        {
          q: "¿Para qué empresas tiene sentido?",
          a: "Para empresas con procesos manuales que se repiten cada semana: pasar datos entre herramientas, atender consultas, preparar propuestas o hacer seguimiento a clientes. El sector importa menos que el proceso: si es frecuente, sigue reglas y su fallo cuesta dinero, se puede automatizar.",
        },
        {
          q: "¿Trabajáis fuera de España?",
          a: "Sí. Trabajamos con empresas de España y Latinoamérica, en español, y en inglés cuando el proyecto lo pide.",
        },
      ],
    },

    blog: {
      tag: "Blog",
      title: "Guías prácticas",
      description: "Automatización de procesos con IA, agentes, GoHighLevel y HubSpot. Sin teoría vacía.",
      empty: "Próximamente nuevos artículos.",
      searchLabel: "Buscar en el blog",
      searchPlaceholder: "Busca por tema: WhatsApp, CRM, precios…",
      searchClear: "Borrar la búsqueda",
      searchOne: "artículo",
      searchMany: "artículos",
      searchOf: "de",
      searchNone: "No hay artículos con esas palabras. Prueba con una sola o con otra más general.",
      searchAll: "Ver todos los artículos",
    },
  },

  en: {
    nav: {
      links: [
        { href: "/servicios", label: "Services" },
        { href: "/soluciones", label: "Industries" },
        { href: "/casos-de-exito", label: "Cases" },
        { href: "/sobre-mi", label: "About us" },
        { href: "/blog", label: "Blog" },
      ],
      cta: "Free process map",
      switchTo: "ES",
      switchLabel: "View in Spanish",
    },

    hero: {
      eyebrow: "AI automation, lead generation and software for B2B companies",
      titlePre: "Automate ",
      titleRotating: [
        "your processes with AI",
        "the tasks your team repeats",
        "your sales proposals",
        "your customer follow-up",
      ],
      titlePost: " and win back hours every week.",
      ctaPrimary: "Get your process map",
      ctaSecondary: "See the services",
      note: "First results in 4 weeks · No commitment",
      proofMetric: "8 min",
      proofLabel: "from call to proposal, previously 1-3 days",
      proofClient: "Eventos Barcelona",
      offeringTitle: "What we do",
      offering: [
        "AI process automation",
        "Lead generation: LinkedIn outbound, lists and calls",
        "Custom software and AI",
        "Audits of AI systems and their cost",
        "CRM: GoHighLevel and HubSpot",
        "Fixed-price offers, with published prices",
      ],
      logosLabel: "Clients with a live system",
    },

    capabilities: {
      tag: "Services",
      title: "What we do",
      subtitle:
        "We automate your company's processes and sales process, build whatever software is needed and audit AI systems before they scale, connected to the tools you already use.",
      chatLabel: "Live example",
      kpiLabel: "By the numbers",
      scrollHint: "See more services",
      more: "See the service in detail",
      items: [
        {
          title: "AI process automation",
          slug: "automatizacion-procesos-ia",
          desc: "With Claude, n8n, Make, Zapier or scheduled jobs: your operation runs itself.",
          kpis: [
            { value: "8 min", label: "from the call to the proposal sent, previously 1-3 days (Eventos Barcelona)" },
            { value: "17", label: "opportunities in 7 weeks created by an AI that reads the inbox (Eventos Barcelona)" },
            { value: "4-6 wks", label: "to get the first process into production" },
          ],
        },
        {
          title: "GoHighLevel and HubSpot integration",
          slug: "integracion-gohighlevel-hubspot",
          desc: "Your CRM connected to ERP, invoicing, calendar and WhatsApp, via API and webhooks.",
          kpis: [
            { value: "4", label: "core integrations: contact intake, conversation, calendar and invoicing" },
            { value: "1", label: "system owns each field; the rest read, so nothing gets overwritten" },
            { value: "0", label: "silent failures: every integration retries and alerts if something fails" },
          ],
        },
        {
          title: "HubSpot to GoHighLevel migration",
          slug: "migracion-a-gohighlevel",
          desc: "We move you from HubSpot or another CRM to GoHighLevel without losing your history.",
          kpis: [
            { value: "0", label: "days without a CRM: both run side by side until the switch" },
            { value: "100", label: "contacts in a test migration before moving the rest" },
            { value: "2-3 wks", label: "for a small account, including the parallel period" },
          ],
        },
        {
          title: "Autonomous prospecting and go-to-market",
          slug: "outbound-b2b",
          desc: "A cloud system, in your own accounts, that finds clients, writes to them and follows up on its own.",
          kpis: [
            { value: "24/7", label: "finding, writing and following up in the cloud, with nobody at the keyboard" },
            { value: "0", label: "sends from your main domain: separate, warmed-up domains and inboxes" },
            { value: "100%", label: "of replies classified and in your CRM" },
          ],
        },
        {
          title: "Meta lead capture on GoHighLevel",
          slug: "embudo-de-captacion",
          desc: "Leads from your Meta campaigns, qualified and booked automatically.",
          kpis: [
            { value: "8", label: "workflows in production at a clinic, with 24/7 WhatsApp (Hospital Capilar, with Growth4U)" },
            { value: "< 1 min", label: "to give every new lead a first reply" },
            { value: "4", label: "scoring levels: cold, warm, hot and premium" },
          ],
        },
        {
          title: "AI agents for WhatsApp, Telegram and voice",
          slug: "agente-ia-whatsapp",
          desc: "Answer and book appointments 24/7 on WhatsApp, Telegram or by phone, with voice on Vapi.",
          kpis: [
            { value: "24/7", label: "answering and booking, nights and weekends too" },
            { value: "Wk 4", label: "first agent live in production" },
            { value: "EU", label: "your own server in Europe if you handle sensitive data" },
          ],
        },
      ],
    },

    cases: {
      tag: "Results",
      title: "Real cases, no mockups.",
      subtitle: "Real businesses: automated processes, sales systems and AI agents in production.",
      cta: "Read the full cases",
      items: [
        {
          client: "Eventos Barcelona",
          slug: "eventos-barcelona",
          logo: LOGOS.eventosBarcelona,
          sector: "Events · Barcelona",
          tag: "Proposal automation",
          challenge:
            "Each proposal took 1 to 3 days to go out. By the time it landed, the client had cooled off or already asked a competitor for a quote.",
          solution:
            "We created an intake form filled right after the call, which generates the proposal automatically in GoHighLevel, ready to review and send in minutes, with follow-up reminders scheduled in.",
          stack: ["GoHighLevel"],
          metric: "8 min",
          metricLabel: "per proposal after the call; previously, days",
        },
        {
          client: "Tribeca Media",
          slug: "tribeca-media",
          logo: LOGOS.tribeca,
          sector: "Marketing · AI agents",
          tag: "Performance and content AI agents",
          challenge:
            "Their KEYWORKERS platform had an agent that read Meta Ads campaigns but did not act on them: no Google Ads, no creatives and no way to know how much it spent on AI or when it failed.",
          solution:
            "We built the Performance Agent, which reviews Meta and Google Ads, proposes pausing, cutting budget or creating campaigns, executes only with human approval, and generates new creatives when an ad fatigues. We are now building the Content Agent.",
          stack: ["Python", "FastAPI", "PostgreSQL", "Claude", "Meta Ads", "Google Ads API", "GPT Image 2"],
          metric: "0",
          metricLabel: "campaign actions without human approval",
        },
        {
          client: "Growth4U",
          slug: "growth4u",
          logo: LOGOS.growth4u,
          sector: "Marketing · AI agents",
          tag: "Agent platform + lead gen",
          challenge:
            "The agency works with its own AI agent platform that needed new parts, and its lead capture and that of its B2B clients was done by hand, without knowing where each lead came from.",
          solution:
            "Together with its tech team we built parts of the platform: agents connected to the CRM with scoped permissions, API charging from each brand's balance, the document library and video ordered by an agent. We also built its GoHighLevel funnel and its clients' outbound.",
          stack: ["MCP", "TypeScript", "PostgreSQL", "GoHighLevel", "Clay", "Valley"],
          metric: "8",
          metricLabel: "of the agency's clients we have worked on, from a bank to a clinic",
        },
        {
          client: "Hospital Capilar",
          slug: "hospital-capilar",
          logo: LOGOS.hospitalCapilar,
          sector: "Healthcare · Madrid",
          tag: "With Growth4U · Lead qualification + Booking SDR",
          challenge:
            "They captured plenty of leads but with no upfront filtering or visibility into the funnel: they didn't know which contacts were worth working or where opportunities were being lost.",
          solution:
            "With Growth4U, we built a GoHighLevel system that qualifies every lead with a scoring quiz, runs automated WhatsApp follow-up and, with a Booking SDR, books the appointment straight into Koibox. The whole funnel is measured end to end: conversion, drop-off, appointments and sales.",
          stack: ["GoHighLevel", "WhatsApp", "Koibox"],
          metric: "24/7",
          metricLabel: "WhatsApp and bookings straight into Koibox",
        },
        {
          client: "Monzo",
          slug: "monzo",
          logo: LOGOS.monzo,
          sector: "Banking · Spain",
          tag: "With Growth4U · Reaching accountancy firms",
          challenge:
            "Monzo is opening in Spain and Growth4U helps it reach accountancy and tax advisory firms. There was no list of firms, the team joined meetings without context and the database had almost no mobiles for the SDR.",
          solution:
            "We built the list of firms for LinkedIn, found and validated the mobiles for the calls, and automated a brief on the person and the firm that reaches Slack before every meeting.",
          stack: ["Google Maps", "Treg", "Valley", "GoHighLevel", "Unipile", "Claude", "Slack"],
          metric: "535",
          metricLabel: "mobiles validated in a single session for the SDR to call",
        },
        {
          client: "Kintai",
          slug: "kintai",
          logo: LOGOS.kintai,
          sector: "SME financing · Barcelona",
          tag: "With Growth4U · B2B lists and outbound",
          challenge:
            "A list of 584 companies where 183 had no contact and only 9% of contacts had a mobile.",
          solution:
            "We filled in decision-makers, emails and mobiles by crossing several sources, verified every data point and matched the list with HubSpot and LinkedIn with no duplicates.",
          stack: ["Clay", "Treg", "ColdIQ", "Twilio", "HubSpot", "Valley"],
          metric: "×3",
          metricLabel: "contacts with a mobile in one day: from 9% to 26%",
        },
        {
          client: "Teros",
          slug: "teros",
          logo: LOGOS.teros,
          sector: "Software · AI agents",
          tag: "With Growth4U · B2B prospecting and warm calls",
          challenge:
            "They were starting to prospect agencies and B2B companies without verified lists, and the salesperson did not find out in time who accepted the LinkedIn invitation.",
          solution:
            "Lists with verified email, mobile and switchboard, a HubSpot call task for every accepted invitation, and per-creator tracking of their launch.",
          stack: ["ContactOut", "Treg", "HubSpot", "Valley", "PostHog"],
          metric: "63%",
          metricLabel: "of contacts with a work email in the first week",
        },
        {
          client: "Hulahoop",
          slug: "hulahoop",
          logo: LOGOS.hulahoop,
          sector: "Fintech · Barcelona",
          tag: "With Growth4U · Lead attribution and measured outbound",
          challenge:
            "Leads entered GoHighLevel with no channel or source, and thousands of LinkedIn messages carried links that could not be measured.",
          solution:
            "Automatic attribution with a daily check, UTMs in the pending messages of 17 campaigns without editing them by hand, and a comparison of data providers per niche.",
          stack: ["GoHighLevel", "Valley", "Python", "Clay", "Treg", "ColdIQ"],
          metric: "1,252",
          metricLabel: "LinkedIn messages with a measured link, without editing them by hand",
        },
        {
          client: "Dozen",
          slug: "dozen",
          logo: LOGOS.dozen,
          sector: "Investment · Regulated product",
          tag: "With Growth4U · Meta and Google Ads campaigns",
          challenge:
            "An investment product where every ad goes through legal, with little time to launch on Meta and Google.",
          solution:
            "The Meta campaign built by code, launched after sign-off and followed daily, and Google Ads ready to import with the approved copy and the risk warning in every ad.",
          stack: ["Meta Ads API", "Google Ads Editor", "Python"],
          metric: "30",
          metricLabel: "sign-ups from the Meta campaign, launched after legal sign-off",
        },
      ],
    },

    testimonials: {
      tag: "Testimonials",
      pageTitle: "What clients say",
      pageDesc:
        "Client reviews published on Sortlist, an independent platform for choosing an agency. Each one with the project we did.",
      project: "Project:",
      stars: "{n} out of 5 stars",
      moreTitle: "Where to check them",
      moreDesc:
        "The reviews are on our Sortlist profile, written by the clients themselves (in Spanish; here they are translated). The case studies cover each project in detail: what was there before, what we built and what changed.",
      moreSortlist: "Read the reviews on Sortlist",
      moreCases: "See the case studies",
    },

    process: {
      tag: "How we work",
      title: "Four steps. No surprises.",
      steps: [
        { title: "Diagnosis", desc: "30 min. We review your process and which system fits." },
        { title: "Design", desc: "Architecture, integrations and a migration plan if needed." },
        { title: "Build", desc: "Automations, agents and integrations in production." },
        { title: "Handover", desc: "Live system + training. 30 days of support included." },
      ],
    },

    pricing: {
      tag: "Investment",
      title: "What automating your business costs",
      subtitle:
        "Industry reference ranges. The exact scope — and price — gets confirmed on the free consultation, not before.",
      tiers: [
        {
          name: "Implementation",
          range: "€5,000 – €25,000",
          desc: "Designing, building and deploying the full system in production, at a fixed price.",
        },
        {
          name: "Managed operation",
          range: "€1,000 – €5,000/mo (larger projects)",
          desc: "We run the agents for you: we review what they do, fix failures, keep the AI bill under control and report the result every month.",
        },
      ],
      note: "For larger-scale projects we also work on value-based pricing: a % of the savings or extra revenue the system generates.",
    },

    faq: {
      tag: "FAQ",
      title: "Before you ask",
      items: [
        {
          q: "What is AI automation?",
          a: "AI automation means having a system with artificial intelligence do repetitive work a person does today: replying to a customer, booking an appointment, preparing a quote or moving data from one tool to another. It differs from classic automation in that AI understands language and documents, so it handles cases that don't follow a fixed rule, such as an email written in its own way or an unformatted PDF. At Rianex we build it on the tools you already use and run it every month.",
        },
        {
          q: "What can be automated with AI in a company?",
          a: "Whatever is frequent, follows rules and costs money when it fails. In practice, four jobs: answering and booking over WhatsApp, the website or the phone; sales follow-up, from the first reply to the proposal; operations and paperwork, such as invoices, reports or moving data between tools; and oversight of the AI the company already runs. Anything that needs judgement or a personal touch stays with your team, and when the agent can't solve something it hands it to a person.",
        },
        {
          q: "What does an AI automation agency do?",
          a: "An AI automation agency reviews how your company works, spots the tasks that repeat (replying to customers, booking appointments, sales follow-up, preparing proposals and paperwork) and automates them with AI agents and tools such as n8n, Make or Zapier, connected to your CRM. At Rianex, based in Ávila (Spain), we start with a free 30-minute consultation, continue with the implementation and then run the system for a monthly fee. We work with companies across Spain and Latin America.",
        },
        {
          q: "How much does it cost?",
          a: "It depends on scope: the 30-minute consultation is free, full implementation runs €5,000–€25,000, and managed operation is a monthly fee, published on each fixed-price offer and €1,000–€5,000 a month on larger projects. The exact price is confirmed in writing after the diagnosis.",
        },
        {
          q: "How long until it's live?",
          a: "4 to 8 weeks from the diagnosis, depending on scope. The first full system is usually live by week 4.",
        },
        {
          q: "What does it mean that you sell the work done rather than a tool?",
          a: "It means we don't leave you with software your team has to learn, configure and keep an eye on. We build the agents on your tools and we run them: they answer, prepare, log and follow up, and we review what they do, fix the errors and report the result every month. You pay for the implementation once and a monthly fee for the operation, and you can weigh it against what it would cost to have a person do that work or run the tool. This is often called service as software. If you ever prefer to run it yourself, the data, the accounts and the code belong to your company.",
        },
        {
          q: "What kind of companies do you work with?",
          a: "Companies that want to use AI to automate processes that are done by hand today and repeat every week: moving data between tools, sorting emails or orders, preparing reports and proposals, answering enquiries or following up with customers. We mostly work with marketing agencies, event companies, clinics and hospitals, real estate agencies and appointment-based businesses, as well as service and B2B companies. The industry matters less than the process: if the task is frequent, follows rules and costs money when it fails, it can be automated. We work with companies in Spain and Latin America.",
        },
        {
          q: "How does your AI actually work?",
          a: "It's not a black box: we use AI agents (LLMs) connected to your own CRM, whether that's GoHighLevel or HubSpot, with rules and flows we design with you during the diagnosis. You see exactly what each step automates, and the code and infrastructure are yours.",
        },
        {
          q: "Do you work with HubSpot or only GoHighLevel?",
          a: "Both. If you already use HubSpot, we automate it and integrate it with the rest of your tools without forcing you to switch. If you want to move to GoHighLevel, we handle the full migration.",
        },
        {
          q: "What gets migrated when moving to GoHighLevel?",
          a: "Contacts, companies, deals with their stages, notes, tags and custom fields. Automations, forms and email templates are rebuilt in GoHighLevel, since they can't be copied as-is between platforms. We validate the data before switching over, and both CRMs run in parallel until everything checks out.",
        },
        {
          q: "Which tools do you work with?",
          a: "For process automation: Claude and OpenAI, n8n, Make, Zapier and scheduled jobs (cron). For the sales process: GoHighLevel and HubSpot as the CRM, Clay for lists and enrichment, Instantly for cold email and Valley for LinkedIn. We choose based on your case and what you already use, not the other way round.",
        },
        {
          q: "Is it custom-built or a template?",
          a: "Custom-built. Every automation is designed around your real process — no two implementations are the same, even though the stack (Claude, n8n, GoHighLevel, HubSpot, Clay) is.",
        },
        {
          q: "Do you also train the team to use AI?",
          a: "Yes. Every implementation includes training the team on whatever they will use, and after that we run the system for the monthly fee. If what you want is for the team to start using AI every day, the AI Kit sets up Claude or ChatGPT with company accounts and an assistant that answers from your documents, and we run hands-on workshops by profile: management, sales, customer service and admin.",
        },
        {
          q: "Will AI replace my team?",
          a: "That's not the goal. AI takes the repetitive work —answering the usual questions, moving data between tools, confirming appointments, preparing documents— and the team spends that time selling, handling the hard cases and closing. Where it shows most is not cost cutting but what used to slip away: leads nobody answered in time, unconfirmed appointments or proposals that arrived late. At Eventos Barcelona, the team stopped laying out proposals and spends that time on follow-up.",
        },
        {
          q: "What about my data? Is it GDPR and EU AI Act compliant?",
          a: "Your data stays in your tools and in accounts in your company's name: your CRM, email, calendar and the AI providers we choose with you. Sensitive actions, such as changing a campaign or sending something on your behalf, can require a person's approval before they run. And agents that talk to your customers say they are an AI, as the EU AI Act requires since August 2026.",
        },
        {
          q: "How do I know it will pay off?",
          a: "Before we start, we put the goal, how it is measured and the price in writing. We measure the starting point (hours, response time, appointments or proposals) and, after delivery, compare the result against it. If the consultation shows it won't pay off, we tell you.",
        },
        {
          q: "What if it's not a fit for my business?",
          a: "We tell you on the free 30-minute consultation, no cost or commitment. If it doesn't make sense to work together, we say so directly.",
        },
      ],
    },

    finalCta: {
      titlePre: "Want to know which ",
      titleHighlight: "system you need?",
      subtitle:
        "A free 30-minute consultation. I tell you whether it makes sense to work together — no commitment.",
      button: "Get your process map",
    },

    pageCta: {
      title: "What result do you want from AI?",
      subtitle: "A free 30-minute consultation: where you are losing clients, appointments or hours, and what you can achieve.",
      button: "Get your process map",
    },

    footer: {
      tagline: "AI Workflow & Business Automation: we build AI agents that do your company's repetitive work and we run them for you. More appointments, more sales and hours back for your team, with the tools you already use.",
      cta: "Get your process map",
      links: [
        { href: "/servicios", label: "Services" },
        { href: "/casos-de-exito", label: "Case studies" },
        { href: "/testimonios", label: "Testimonials" },
        { href: "/soluciones", label: "Industries" },
        { href: "/agentes-ia", label: "AI agents" },
        { href: "/sobre-mi", label: "About us" },
        { href: "/blog", label: "Blog" },
        { href: "/diagnostico", label: "Free process map" },
        { href: "/herramientas/calculadora-fuga-de-leads", label: "Lead leakage calculator" },
      ],
      rights: "AI Workflow & Business Automation",
      servicesLabel: "Services",
      pagesLabel: "Rianex",
    },

    servicios: {
      tag: "Services",
      title: "AI automation services",
      description:
        "Four jobs we build at a fixed price and run every month.",
      problemLabel: "Problem:",
      forWhoLabel: "For whom:",
      cta: "Get your process map",
      more: "See the service in detail",
      short: "See service",
      video: "Watch it in a minute",
      bySector: "By sector",
      builtOn: "Built on",
      job: "Result",
      proofLabel: "Real case",
      partOf: "This service is one piece of",
      pieces: "What we do it with",
      howItWorks: "How it works and what we report each month",
      outcomeLabel: "What we measure",
      workPrice: "Price: agreed in the consultation, depending on volume.",
      groups: [
        {
          id: "atender",
          result: "Every customer gets a reply within minutes and, if they fit, leaves with an appointment.",
          proof: { metric: "24/7", label: "replies on WhatsApp and appointments in the clinic's calendar, without going through reception", client: "Hospital Capilar, with Growth4U", href: "/casos-de-exito/hospital-capilar" },
          extra: false,
          title: "Answering and booking",
          desc: "Nobody is left without a reply. An agent answers on WhatsApp, on the website or by phone, handles the usual questions, qualifies whoever writes and books them into your calendar. Whatever it cannot solve goes to someone on your team with the conversation in front of them. It is the work you would pay a receptionist about €1,500 a month for, and the agent never clocks off.",
          outcome: "Every month we report response time, appointments booked and conversations handed to a person.",
          slugs: ["agente-ia-whatsapp", "embudo-de-captacion", "creacion-de-webs", "agencia-geo"] as readonly string[],
        },
        {
          id: "seguimiento",
          result: "No opportunity is left without a reply or follow-up.",
          proof: { metric: "8 min", label: "from the call to the proposal sent; before, 1 to 3 days", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
          extra: false,
          title: "Sales follow-up",
          desc: "No opportunity goes cold. We find companies that fit, write to them on LinkedIn, by email or by phone, prepare the proposals, follow up on quotes and reactivate dormant clients, with everything logged in your CRM. It is the work you would pay a sales rep about €2,000 a month for.",
          outcome: "Every month we report contacts worked, replies, meetings and quotes that moved.",
          slugs: ["outbound-b2b", "outbound-linkedin", "cold-calling", "email-marketing", "generador-de-propuestas", "implementacion-crm-gohighlevel"] as readonly string[],
        },
        {
          id: "operaciones",
          result: "Paperwork gets done on its own and your team gets its hours back.",
          proof: { metric: "17", label: "sales opportunities the AI pulled from the inbox on its own in 7 weeks, with nobody typing them in", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
          extra: false,
          title: "Operations and paperwork",
          desc: "Office work gets done on its own. Emails sorted, orders and delivery notes recorded, documents prepared and data moving between the CRM, the ERP and spreadsheets without copying it by hand. When the tool you need does not exist, we build it. It is the work you would pay an admin clerk about €1,800 a month for, and the agent makes no typing mistakes.",
          outcome: "Every month we report the hours your team no longer spends, the errors and the cases the system could not handle.",
          slugs: ["automatizacion-procesos-ia", "desarrollo-software-a-medida", "integracion-gohighlevel-hubspot", "migracion-a-gohighlevel"] as readonly string[],
        },
        {
          id: "responsable",
          result: "Your AI does what it should, costs what it should and gets better every month.",
          proof: { metric: "0", label: "changes to Meta and Google Ads campaigns without a person's sign-off", client: "Tribeca Media", href: "/casos-de-exito/tribeca-media" },
          extra: false,
          title: "Outsourced head of AI",
          desc: "Someone who looks after your company's AI without you having to hire them. We decide with you what to automate first, implement the agents, control what they spend on models, review another provider's work and improve the system when a better model comes out.",
          outcome: "Every month we report AI spend, failures, time saved and what comes next on the roadmap.",
          slugs: ["asesoramiento-ia", "ia-selectiva"] as readonly string[],
          sectorsLabel: "Selective AI: where it applies",
          sectors: [
            { label: "Customer service" },
            { label: "Email and orders" },
            { label: "Proposals and documents" },
            { label: "n8n, Make or Zapier workflows" },
            { label: "Internal assistants" },
            { label: "How the savings are worked out", href: "/blog/reducir-gasto-tokens-ia-selectiva" },
          ],
        },
        {
          id: "otros",
          result: "",
          proof: null,
          extra: true,
          title: "Other services",
          desc: "What we do apart from the four jobs: monitoring operations with the cameras you already have, training your team in what it will use on its own, and the AI Kit to start properly.",
          outcome: "",
          slugs: ["control-con-camaras-ia", "formacion-ia-empresas", "kit-ia"] as readonly string[],
          sectorsLabel: "AI cameras, by sector",
          sectors: [
            { label: "Restaurants" },
            { label: "Car parks" },
            { label: "Supermarkets" },
            { label: "Shops" },
            { label: "Warehouses and logistics" },
            { label: "Car repair shops" },
            { label: "Cleaning" },
          ],
        },
      ],
      complementary: {
        title: "Where to start",
        more: "Learn more",
        desc: "Before you hand us a job, you can find out where you stand at no cost or with a small, scoped review.",
        items: [
          {
            title: "Free process map",
            desc: "In 30 minutes we map one of your processes with you, see which job is worth handing over first, and you keep the map even if we don't work together.",
            href: "/diagnostico",
            cta: "Get the map",
          },
          {
            title: "Agent and automation audit",
            desc: "We review an AI system you already have, built by us or by others, before you scale it: what fails, what it costs and what to reinforce first.",
            href: "/blog/revisar-sistema-de-agentes-ia-antes-de-escalar",
            cta: "What we review before scaling",
          },
          {
            title: "AI cost control",
            desc: "We measure how much each agent spends on AI models and alert you when spend spikes or something fails. It is the last phase of selective AI.",
            href: "/servicios/ia-selectiva",
            cta: "See the selective AI service",
          },
          {
            title: "Baseline measurement",
            desc: "Before automating, we measure how long things take and how much is lost today, so the result can be compared afterwards.",
            href: "/blog/medir-un-proceso-antes-de-automatizarlo",
            cta: "How to measure a process",
          },
          {
            title: "Lead leakage calculator",
            desc: "Free, no sign-up: how much money is lost each year to leads that never reach a conversation.",
            href: "/herramientas/calculadora-fuga-de-leads",
            cta: "Open the calculator",
          },
        ],
      },
      items: [
        {
          slug: "automatizacion-procesos-ia",
          area: "Operations",
          title: "AI process automation",
          tagline: "Repetitive work, done on its own.",
          problem:
            "Your team loses hours copying data, answering the same questions and chasing tasks a machine would do without mistakes.",
          forWho: "Companies that want to automate the manual processes they repeat every week with AI.",
          deliverables: [
            "Process map and what to automate first",
            "AI workflows in GoHighLevel, HubSpot or n8n",
            "AI-generated documents, emails and proposals",
            "Automatic alerts and tasks for the team",
          ],
        },
        {
          slug: "integracion-gohighlevel-hubspot",
          area: "CRM",
          title: "GoHighLevel and HubSpot integration",
          tagline: "Your CRM talking to the rest of your tools.",
          problem:
            "The CRM lives in isolation: data gets copied by hand between the website, calendar, invoicing and WhatsApp, and nobody trusts what it says.",
          forWho: "Companies that want data to flow on its own between GoHighLevel or HubSpot and the rest of their tools.",
          deliverables: [
            "Integrations via API, webhooks and MCP",
            "Sync with ERP, invoicing, calendar and forms",
            "WhatsApp, email and web chat connected",
            "Monitoring and alerts if an integration fails",
          ],
        },
        {
          slug: "migracion-a-gohighlevel",
          area: "CRM",
          title: "Migration to GoHighLevel",
          tagline: "From HubSpot or another CRM to GoHighLevel, history included.",
          problem:
            "You pay for several tools that don't talk to each other, or your current CRM has become too expensive or too limited, but switching is scary because of what could get lost.",
          forWho: "Companies on HubSpot, Pipedrive, Zoho, Salesforce or spreadsheets that want to consolidate on GoHighLevel.",
          deliverables: [
            "Audit of your current CRM and migration plan",
            "Migration of contacts, companies, deals, notes and fields",
            "Automations, forms and templates rebuilt in GoHighLevel",
            "Data validation, both CRMs running in parallel and team training",
          ],
        },
        {
          slug: "outbound-b2b",
          area: "Sales",
          title: "Autonomous prospecting and B2B go-to-market",
          tagline: "A cloud system that finds clients, writes to them and follows up on its own.",
          problem:
            "You depend on referrals or inbound, or you prospect by hand: finding companies, writing to them and chasing replies eats the week and does not scale.",
          forWho: "B2B companies that want their own client generation system, and companies taking a product to market that need to know who to sell it to first.",
          deliverables: [
            "Ideal customer, scoring and company qualification with SABI, Clay and Databricks",
            "Separate domains and inboxes, warmed up and authenticated",
            "Email sequences with Instantly or Lemlist and LinkedIn with Valley, with automatic follow-up",
            "All in the cloud and in your accounts, with every reply in HubSpot or GoHighLevel",
          ],
        },
        {
          slug: "agente-ia-whatsapp",
          area: "Service and booking",
          title: "AI agents for WhatsApp, Telegram and voice",
          tagline: "Answer, qualify and book appointments 24/7, in writing or by phone.",
          problem:
            "Customers write or call at any hour and nobody answers in time, or your team answers the same thing a hundred times.",
          forWho: "Appointment-based businesses such as clinics, car repair shops, hair salons, physiotherapists or accounting firms, real estate agencies that book viewings, and any company that gets enquiries on WhatsApp, Telegram, the phone or the web.",
          deliverables: [
            "Agent on the official WhatsApp Business API or on Telegram, also on web chat",
            "Voice agent built on Vapi that answers calls and books",
            "Connected to your calendar and to GoHighLevel or HubSpot, with hand-off to a person for edge cases",
            "Your own server in the EU if needed, with maintenance",
          ],
        },
        {
          slug: "implementacion-crm-gohighlevel",
          area: "CRM",
          title: "CRM implementation",
          tagline: "GoHighLevel or HubSpot, set up to your process with the pipeline in view.",
          problem:
            "Without a central CRM, everything lives in your head, spreadsheets and WhatsApp.",
          forWho: "Businesses with no CRM or a messy one.",
          deliverables: [
            "GoHighLevel or HubSpot set up to your process",
            "Pipelines, stages and automations",
            "Channel integration (WhatsApp, email, social)",
            "Training for your team",
          ],
        },
        {
          slug: "embudo-de-captacion",
          area: "Lead generation",
          title: "Meta lead capture and qualification",
          tagline: "Leads from your campaigns, filtered and booked automatically.",
          problem:
            "You invest in Meta campaigns and leads come in, but you can't tell which are good until you've wasted time talking to them.",
          forWho: "Companies that advertise on Facebook and Instagram and want to qualify and follow up with every lead automatically, on GoHighLevel.",
          deliverables: [
            "Meta Lead Ads forms, landing page or quiz connected to GoHighLevel",
            "Automatic scoring (cold / warm / hot / premium)",
            "Booking SDR that books into your calendar",
            "Nurturing over email and WhatsApp",
          ],
        },
        {
          slug: "generador-de-propuestas",
          area: "Sales",
          title: "Automated proposal generator",
          tagline: "Proposals in minutes, not days.",
          problem:
            "Building proposals by hand is slow and you lose momentum with the client.",
          forWho: "Service companies that send several proposals a month and want to stop writing them by hand.",
          deliverables: [
            "Post-call intake form",
            "Proposal app on Vercel: web and PDF on the spot",
            "Proposal pipeline in your CRM to see how each one progresses",
            "Automatic follow-up reminders",
          ],
        },
        {
          slug: "desarrollo-software-a-medida",
          area: "Software",
          title: "Custom software development",
          tagline: "Internal apps, portals and AI agents, in production and in your name.",
          problem:
            "The business runs on spreadsheets only one person understands, tools that do not talk to each other and an ERP nobody dares to touch.",
          forWho: "Companies that need their own tool for a specific process and cannot find it ready-made, or that have a prototype that needs to go into production.",
          deliverables: [
            "Internal app or client portal, with users and permissions",
            "AI agents with human approval where a decision costs money",
            "Integration with your ERP, MES or CRM through APIs and MCP",
            "Code, data and infrastructure in your company's name",
          ],
        },
        {
          slug: "creacion-de-webs",
          area: "Website",
          title: "Website creation",
          tagline: "A fast website that captures, qualifies and puts every contact in your CRM.",
          problem:
            "Your website is a brochure: it loads slowly, doesn't show up on Google, and the few form submissions end up in an inbox nobody checks in time.",
          forWho: "Companies that need a new website or a rebuild, and want it to work as an acquisition channel connected to GoHighLevel or HubSpot.",
          deliverables: [
            "Website in Next.js on Vercel, or GoHighLevel funnels if they fit better",
            "Forms and quizzes that qualify and create the contact in your CRM",
            "Technical SEO and GEO basics: speed, indexing, structured data and llms.txt",
            "Google Analytics 4 and Search Console set up, and a team alert for every contact",
          ],
        },
        {
          slug: "agencia-geo",
          area: "GEO",
          title: "GEO: showing up in ChatGPT and Google's AI",
          tagline: "We measure whether AI assistants name you and work to make it happen.",
          problem:
            "Your customers ask ChatGPT or Gemini which company to hire, and the answer names your competitors. You don't know whether you show up, or why.",
          forWho: "Companies that already win customers online and want to be in the answers AI assistants give, as well as on Google.",
          deliverables: [
            "Baseline measurement: your customers' questions put to the assistants, with who shows up and which sources they cite",
            "A website assistants can read: text in the HTML, a direct answer on each page, structured data and llms.txt",
            "Content that answers the questions where you are missing",
            "Work to get you into the sources assistants cite in your industry, and a new measurement every month",
          ],
        },
        {
          slug: "email-marketing",
          area: "Email",
          title: "Automated email marketing",
          tagline: "Your contacts, segmented, getting the right email at the right time.",
          problem:
            "You have hundreds or thousands of contacts in the CRM who get nothing, or all get the same newsletter, and you don't know which email brings sales.",
          forWho: "Companies with their own base of customers and contacts, in GoHighLevel or HubSpot, that want newsletters, nurturing and reactivation that run on their own.",
          deliverables: [
            "Database segmented by stage, interest and activity",
            "Automated welcome, nurturing, reactivation and after-sales sequences",
            "Deliverability: authenticated domain (SPF, DKIM and DMARC), unsubscribes and bounce cleanup",
            "Newsletter with its own template and tracking of what ends in a sale",
          ],
        },
        {
          slug: "outbound-linkedin",
          area: "LinkedIn",
          title: "LinkedIn outbound",
          tagline: "Invitations and messages to decision-makers, with every reply in your CRM.",
          problem:
            "Your customers are on LinkedIn, but writing to each one by hand doesn't scale and nobody answers generic messages.",
          forWho: "B2B companies whose buyer is a specific role (management, purchasing, HR, technology) and is active on LinkedIn.",
          deliverables: [
            "LinkedIn profile ready for whoever visits it after the invitation",
            "Sales Navigator searches by industry, size, role and region",
            "Invitation and message sequences in Valley, approved before sending",
            "Replies classified in GoHighLevel or HubSpot, with a link to book a meeting",
          ],
        },
        {
          slug: "cold-calling",
          area: "Phone",
          title: "B2B cold calling",
          tagline: "Cold calls with a list, a script and every call logged in the CRM.",
          problem:
            "Cold calling without a method burns the list: numbers that don't exist, nobody knows who was called or what was said, and interested prospects get lost without follow-up.",
          forWho: "B2B companies with a deal size that justifies a conversation and a buyer who picks up the phone sooner than they answer email.",
          deliverables: [
            "List of companies and roles with verified numbers, checked against advertising opt-out registers",
            "Scripts and objection handling per segment",
            "Dialler connected to the CRM: every call, its outcome and the next step logged",
            "AI voice agents on Vapi only where the law allows, saying they are an AI",
          ],
        },
        {
          slug: "ia-selectiva",
          area: "AI cost and reliability",
          title: "Selective AI",
          tagline: "Your AI agents, cheaper, faster and with fewer errors: the model only where it is needed.",
          problem:
            "Your agents reason through things on every run that are always solved the same way: you pay for extra tokens, answers take longer and sometimes the model gets wrong something a rule would never miss.",
          forWho: "Companies that already have AI agents or workflows running, built by us or by others, and want them to cost less and fail less. It also works for designing a new system this way from the start.",
          deliverables: [
            "Cost of each task measured in tokens, time and errors",
            "Workflow map: what moves to rules and what stays with the model",
            "Redesign in n8n, Make, your CRM or code",
            "Alerts and a spending cap for the AI that stays",
          ],
        },
        {
          slug: "control-con-camaras-ia",
          area: "Computer vision",
          title: "Camera monitoring with AI",
          tagline: "Your cameras measure waits, queues and occupancy, and send alerts.",
          problem:
            "You have cameras, but they only get checked after something has happened: nobody knows how long a table waits, how many spaces are free or how long the queue is.",
          forWho: "Restaurants, car parks, supermarkets, shops, warehouses, repair shops and cleaning services that want to measure and monitor operations with the cameras they already have.",
          deliverables: [
            "Trial with footage from your cameras",
            "Zones and rules per table, space, till or dock",
            "Alerts to the manager via WhatsApp, Telegram or a screen",
            "Dashboard with waits and occupancy by zone and time slot",
          ],
        },
        {
          slug: "kit-ia",
          area: "AI adoption",
          title: "AI Kit for businesses",
          tagline: "Your team using AI from the first week, properly.",
          problem:
            "Everyone uses ChatGPT their own way, on a personal account, without knowing which data they can paste in or how to really get value from it.",
          forWho: "Companies that want the whole team to use AI in their daily work, before or while they automate processes.",
          deliverables: [
            "Claude or ChatGPT set up for the company, with accounts and permissions",
            "An internal assistant that answers from your documents",
            "Templates for each role: sales, service, admin and management",
            "Data usage guide and training, with 30 days of questions answered",
          ],
        },
        {
          slug: "formacion-ia-empresas",
          area: "Training",
          title: "AI training for teams",
          tagline: "Hands-on workshops with your company's own tasks and documents.",
          problem:
            "The team has heard about AI but doesn't know how to apply it to their work, and generic courses are forgotten within a week.",
          forWho: "Companies that want to train management, sales, customer service or admin in the practical use of AI.",
          deliverables: [
            "Hands-on workshops, on site or remote",
            "Content built on your company's processes and documents",
            "Tracks by profile: management, sales, service, admin and technical",
            "Templates and material that stay in the company",
          ],
        },
        {
          slug: "asesoramiento-ia",
          area: "Strategy",
          title: "AI advisory",
          tagline: "A part-time head of AI, on your side every month.",
          problem:
            "You know AI can help, but nobody inside decides what to automate, with which tools and which vendor to trust.",
          forWho: "Management at small and mid-sized companies who want an AI roadmap and someone to follow it through with them.",
          deliverables: [
            "Process map and roadmap ordered by impact",
            "Tool selection and review of vendor proposals",
            "Monthly follow-up meeting with management",
            "Cost and result of AI measured every month",
          ],
        },
      ],
    },

    soluciones: {
      tag: "Solutions",
      title: "Tailored to your sector",
      description:
        "The processes that repeat most in each industry, how we automate them and how we then run them for you. If yours is not here, the method is the same: we start with the process that costs the most.",
      problemLabel: "Problem:",
      solutionLabel: "Solution:",
      caseLabel: "Case:",
      link: "See the cases",
      more: "See the solution for this sector",
      moreFor: "See the solution for",
      faqTitle: "Frequently asked questions",
      faq: [
        {
          q: "Do you only work with these industries?",
          a: "No. These are the industries with their own page, and we also work with service and B2B companies. The industry matters less than the process: if the task is frequent, follows rules and its failure costs money, it can be automated.",
        },
        {
          q: "Which process do you start with?",
          a: "The one that costs the most today, in hours or in lost customers. It is worth measuring it before automating (how long it takes and how much is lost) so the result can be compared afterwards.",
        },
        {
          q: "Do we have to change our tools?",
          a: "Not necessarily. We choose based on your case and what you already use, not the other way round: the automation connects to your CRM, calendar, email, WhatsApp or industry software. If the CRM falls short, we also implement GoHighLevel or HubSpot and migrate the data.",
        },
        {
          q: "How do I know if my case fits?",
          a: "In the free 30-minute consultation: we look at how the process runs today and tell you what to automate, integrate or migrate first.",
        },
      ],
      items: [
        {
          sector: "Marketing",
          slug: "agencias-de-marketing",
          title: "Marketing Agencies",
          pain: "AI agents nobody outside has reviewed, an AI bill that keeps growing and clients asking for AI your team cannot get round to building.",
          solution: "We audit the agents you already have, build what is missing with human approval and run it every month, with AI cost measured per client.",
          reference: "Tribeca Media and Growth4U",
        },
        {
          sector: "Events",
          slug: "eventos",
          title: "Event Companies",
          pain: "Quotes that take days; the client already picked someone else.",
          solution: "Automated proposal after the intake form.",
          reference: "EB Eventos Barcelona",
        },
        {
          sector: "Healthcare",
          slug: "clinicas",
          title: "Clinics & Hospitals",
          pain: "Calls with no conversion due to a lack of upfront filtering.",
          solution: "Pre-qualification by treatment, urgency and budget on GoHighLevel.",
          reference: "Hospital Capilar (with Growth4U)",
        },
        {
          sector: "Education",
          slug: "academias",
          title: "Academies & Training",
          pain: "Lots of interest, few enrolments and no follow-up.",
          solution: "Automated capture and nurturing on GoHighLevel.",
        },
        {
          sector: "Real estate",
          slug: "inmobiliarias",
          title: "Real Estate Agencies",
          pain: "Portal leads go cold before anyone calls them.",
          solution: "An instant reply to every lead, qualification by budget and area, booked viewings and every deal in the CRM.",
        },
        {
          sector: "Appointments",
          slug: "negocios-con-cita",
          title: "Appointment-Based Businesses",
          pain: "Hair salons, beauty centres, physiotherapy or sports centres: empty slots from no-shows and messages answered out of hours.",
          solution: "An agent that books 24/7, confirms and reminds the appointment, and fills cancellations from the waiting list.",
        },
        {
          sector: "Industry",
          slug: "industria-logistica",
          title: "Manufacturing & Logistics",
          pain: "Production and orders in spreadsheets, an ERP that does not reach the plant and orders typed in by hand.",
          solution: "The app that replaces the sheet, connected to your ERP, orders read with AI and dashboards that update themselves.",
        },
        {
          sector: "Accounting",
          slug: "asesorias-gestorias",
          title: "Accounting & Advisory Firms",
          pain: "The quarter goes on hunting for documents: asking three times, working out whose PDF it is and handing out the shared inbox.",
          solution: "We chase what is missing, read what arrives and file it by client and quarter, without changing your software.",
        },
      ],
    },

    casos: {
      tag: "Case studies",
      title: "Systems that work today",
      description:
        "What we built at each company and what changed, in numbers.",
      stackLabel: "Stack we built",
      control: {
        title: "How we keep the AI under control",
        lead: "Launching an agent is the easy part. The hard part is keeping it doing the right thing as models, tools and data change. This is how we do it:",
        items: [
          {
            title: "A person approves before it acts",
            desc: "At Tribeca Media, the agent proposes pausing campaigns or cutting budget on Meta and Google Ads, but runs nothing without a person's sign-off. Every action is logged.",
            href: "/blog/agentes-de-ia-con-aprobacion-humana",
            label: "How to design human approval",
          },
          {
            title: "Tests before every change",
            desc: "At Tribeca, the observability and cost block we built carries 135 automated tests, inside a platform that passes almost 1,000. On a customer service agent, before switching model or instructions we run a set of real conversations: if it gets worse, it does not change.",
            href: "/blog/revisar-sistema-de-agentes-ia-antes-de-escalar",
            label: "What to review before scaling",
          },
          {
            title: "AI cost, measured and capped",
            desc: "At Tribeca, the cost of every AI call is recorded per client and has a daily cap. The model is chosen by its cost per correct answer, not by the price per token.",
            href: "/blog/coste-agente-de-ia-en-produccion",
            label: "How to measure an agent's cost",
          },
        ],
      },
    },

    sobreMi: {
      tag: "About me",
      title: "Ramiro Pérez Rodero, an industrial engineer who automates businesses with AI",
      intro: [
        "I'm Ramiro Pérez Rodero, an industrial engineer. I come from working in industrial plants and now bring that process rigour to AI automation for businesses.",
        "Rianex is the AI automation agency I run from Ávila, Spain. We work with companies in Spain and Latin America, from day-to-day operations to the sales process: we build the system, put it into production and then run it every month.",
      ],
      linkedin: "See my LinkedIn profile",
      pillarsLabel: "My ground",
      pillars: [
        {
          title: "Industrial engineering",
          desc: "Process, control and systems rigor applied to your sales operation.",
        },
        {
          title: "Industrial plants",
          desc: "Experience in real production environments and OT/IT integration.",
        },
        {
          title: "AI automation",
          desc: "Agents, data and integrations running in production, not in a demo.",
        },
      ],
      specialtiesLabel: "Technical specialties",
      specialties: [
        "Process and workflow automation",
        "GoHighLevel and HubSpot integrations with ERP, MES and other tools via API and MCP",
        "CRM migrations to GoHighLevel",
        "AI agents with Claude and OpenAI, on your own server when needed",
        "B2B outbound: Clay, Instantly, Valley and LinkedIn",
        "Capture, qualification and closing funnels",
        "Orchestration with n8n, Make, Zapier, cron jobs, GoHighLevel and HubSpot",
        "Data, scoring and full-funnel metrics",
      ],
      principlesLabel: "How I work",
      principles: [
        "Diagnosis and architecture before building",
        "Clear, measurable deliverables",
        "Systems in production, not prototypes",
        "The system is yours: your own code and infrastructure, no lock-in",
        "After handover, we run it and improve it every month",
      ],
      stackLabel: "Tech stack",
      stack: [
        "GoHighLevel",
        "HubSpot",
        "n8n",
        "Make",
        "Zapier",
        "Claude / OpenAI",
        "Clay",
        "Instantly",
        "Lemlist",
        "Valley",
        "SABI",
        "Databricks",
        "Vapi",
        "Vercel",
        "Python",
        "API REST & MCP",
        "VPS / Docker",
        "WhatsApp / Telegram",
      ],
      ctaTitle: "Want to talk about your process?",
      ctaSubtitle: "30 minutes to see if it's worth working together.",
      ctaButton: "Get your process map",
    },

    diagnostico: {
      tag: "Free consultation",
      title: "A map of one process in 30 minutes",
      description:
        "We pick a process, map it with you and tell you what we would automate first and what it would cost. You keep the map even if we don't work together.",
      bullets: [
        "We pick one process: proposals, leads, invoices or whichever takes up most of your hours",
        "We map it with you step by step and note how long it takes today",
        "We tell you what we would automate first and what it would cost",
        "We send you the map in writing and it is yours, whether or not we work together",
        "No commitment, no hard selling",
      ],
      garantias: {
        title: "What stays the same, whether or not we work together",
        items: [
          {
            title: "The code and the data are yours",
            desc: "Everything runs in accounts in your company's name: your CRM, your email, your calendar. The code and the infrastructure are yours from day one.",
          },
          {
            title: "If you leave, you keep the system",
            desc: "Nothing is locked to us. If one day you would rather run it yourself, we hand over the documented system and you carry on with your team or another provider.",
          },
          {
            title: "AI does not replace your team",
            desc: "It takes the repetitive work; your team keeps what needs judgement and a human touch. Before we start, we put in writing which tasks each person stops doing.",
          },
        ],
      },
      cuota: {
        title: "What the monthly fee covers",
        lead: "Running it is not just keeping the system switched on. This is what we do each month for the fee:",
        items: [
          "We watch the agents and fix failures before they reach your customers.",
          "Every AI action is logged with its cost, with a cap so spending cannot run away.",
          "A person reviews what the system does and validates whatever needs it.",
          "A report each month: the result against the starting point and what the AI cost.",
          "Adjustments when your process changes or a better, cheaper model comes out.",
          "Hosting and maintenance, so you do not have to deal with any of it.",
        ],
      },
      howTitle: "How the free consultation works",
      how: [
        {
          title: "The form",
          desc: "Five short steps: contact details, your business, your market, how you work today (CRM, WhatsApp, how long a proposal takes) and what you want to achieve. We read it before the call. If you like, you can also tell our AI assistant about your case by chat, in about 3 minutes.",
        },
        {
          title: "The call",
          desc: "30 minutes. When you finish the form you pick a time in the calendar. We choose one process and map it with you: who does each step, with which tool and how long it takes. At the end we tell you what we would automate first and what it would cost.",
        },
        {
          title: "The map",
          desc: "After the call we send you the map in writing: the steps of the process, where the time goes and what we would do first. It is yours even if we don't work together, and it works just as well with your own team or another provider.",
        },
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        {
          q: "How much does the map cost?",
          a: "Nothing, and it commits you to nothing. If we carry on afterwards, implementation has a fixed price in writing, half at the start and half on delivery, followed by a monthly fee for running it. Published offers start at €1,500 + VAT; a custom project ranges from €5,000 to €25,000. The exact price depends on the scope and is confirmed in the consultation, not before.",
        },
        {
          q: "What do I keep if we don't work together?",
          a: "The map of the process: every step, who does it, with which tool and how long it takes, plus what we would automate first. You can use it with your team or show it to another provider.",
        },
        {
          q: "What do I need to prepare?",
          a: "Nothing special. It helps to have in mind which process takes up most of your time, how many times a week it repeats and which tools you use: CRM, email, spreadsheets or WhatsApp.",
        },
        {
          q: "Which companies is it for?",
          a: "Companies with manual processes that repeat every week: moving data between tools, answering enquiries, preparing proposals or following up with customers. The industry matters less than the process: if it is frequent, follows rules and its failure costs money, it can be automated.",
        },
        {
          q: "Do you work outside Spain?",
          a: "Yes. We work with companies in Spain and Latin America, in Spanish, and in English when the project calls for it.",
        },
      ],
    },

    blog: {
      tag: "Blog",
      title: "Practical guides",
      description: "AI process automation, agents, GoHighLevel and HubSpot. No empty theory.",
      empty: "New articles coming soon.",
      searchLabel: "Search the blog",
      searchPlaceholder: "Search by topic: WhatsApp, CRM, pricing…",
      searchClear: "Clear search",
      searchOne: "article",
      searchMany: "articles",
      searchOf: "of",
      searchNone: "No articles match those words. Try just one, or a broader one.",
      searchAll: "See all articles",
    },
  },
} as const;

export type Content = (typeof content)["es"];

/** Sector de un grupo de servicios; en inglés va sin enlace (las landings de /l/ son solo en castellano). */
export type SectorServicio = { label: string; href?: string };

/** Los sectores de un grupo de /servicios, si los tiene (hoy solo control con cámaras). */
export function sectoresDe(group: object): readonly SectorServicio[] {
  return "sectors" in group ? (group.sectors as readonly SectorServicio[]) : [];
}

/** Rótulo del bloque de sectores si no es "Por sector" (en IA selectiva, "Dónde se aplica"). */
export function sectoresRotulo(group: object): string | undefined {
  return "sectorsLabel" in group ? (group.sectorsLabel as string) : undefined;
}
