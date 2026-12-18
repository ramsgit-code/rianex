import type { Lang } from "@/lib/i18n";
import type { CaseClient } from "@/lib/servicios";

// Contenido de las paginas de cada caso de exito (/casos-de-exito/<slug>).
//
// Fuentes: la ficha del caso en content.ts, el articulo de propuestas
// automaticas, los testimonios aprobados en la base de datos (copiados tal
// cual) y el inventario del 25-nov-2026 de los documentos de cada cliente
// (~/Documents/rianex web/inventario-2026-11-25). Cada cifra sale de un
// documento; el -32% de Hospital Capilar y el -85% de Eventos Barcelona se
// quitaron porque no habia documento que los respaldara.
// Sin precios, sin los clientes de Tribeca o EB y sin detalles de seguridad.
// Los clientes de Growth4U en los que ha trabajado Ramiro van con nombre
// desde el 18-dic-2026, siempre «con Growth4U» (ver el bloque del final).

type Item = { title: string; desc: string };

export type CasoDetalle = {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  context: string[];
  built: Item[];
  results: string[];
  /** Solo si el cliente ha dado un testimonio. */
  quote?: { text: string; author: string; role: string };
};

type Video = { src: string; poster: string; /** ISO 8601 */ duration: string; /** ISO 8601 con zona horaria, lo exige Google */ uploadDate: string };

type Caso = {
  client: CaseClient;
  /** Pagina del sector, si la hay. */
  sector?: string;
  services: string[];
  posts: string[];
  /** Video del caso (narrado en castellano). */
  video?: Video;
  es: CasoDetalle;
  en: CasoDetalle;
};

/** Fecha de publicacion de las paginas de caso, para el schema Article. */
export const CASOS_PUBLICADOS = "2026-10-03";

export const CASOS: Record<string, Caso> = {
  "hospital-capilar": {
    client: "Hospital Capilar",
    sector: "clinicas",
    services: ["agente-ia-whatsapp", "integracion-gohighlevel-hubspot", "implementacion-crm-gohighlevel"],
    posts: ["como-cualificar-leads-automaticamente", "automatizacion-para-clinicas-captacion-y-agenda"],
    es: {
      seoTitle: "Hospital Capilar con Growth4U: WhatsApp y citas en Koibox",
      metaDescription:
        "Proyecto con Growth4U: un quiz que cualifica cada lead, ocho workflows en GoHighLevel, bot de WhatsApp 24/7, recuperación de leads y citas directas en Koibox.",
      h1: "Hospital Capilar, con Growth4U: cualificación, WhatsApp 24/7 y citas en Koibox",
      answer:
        "Hospital Capilar, una clínica de Madrid, captaba muchos leads sin filtro ni visibilidad del embudo. En un proyecto con Growth4U, montamos en GoHighLevel un sistema que cualifica cada lead con un quiz, le atiende por WhatsApp a cualquier hora y agenda la cita directamente en Koibox. Nos encargamos de los ocho workflows en producción, del bot que recupera los leads que se quedaron a medias y de que el sistema no falle.",
      context: [
        "Captaban muchos leads, pero sin ningún filtro previo ni visibilidad del embudo.",
        "No sabían qué contactos merecía la pena trabajar ni en qué paso se perdían las oportunidades, así que el equipo dedicaba el mismo tiempo a un lead bueno que a uno que nunca iba a ser paciente.",
      ],
      built: [
        { title: "Quiz de cualificación", desc: "Cada lead responde un quiz que puntúa su encaje antes de hablar con nadie del equipo." },
        { title: "Ocho workflows en producción", desc: "Entrada del lead, cualificación, seguimiento, recordatorios y paso a cita, con un pipeline de ocho etapas en GoHighLevel conectado a Koibox y a Stripe." },
        { title: "WhatsApp 24/7", desc: "Un bot que contesta, resuelve dudas y lleva a la cita a cualquier hora, revisado con pruebas que simulan seis tipos de paciente distintos." },
        { title: "Recuperación de leads", desc: "Un bot que vuelve a escribir a los leads que se quedaron a medias, unos 255 en la primera tanda." },
        { title: "Citas en Koibox", desc: "Los leads cualificados agendan directamente en Koibox, el software de citas de la clínica, sin pasar por recepción." },
        { title: "Mantenimiento", desc: "Vigilancia de los workflows, arreglo de fallos (un bucle de mensajes, un recordatorio que no se marcaba como enviado) y el informe diario del embudo." },
      ],
      results: [
        "Cada lead cualificado antes de que nadie del equipo le dedique tiempo.",
        "Respuesta por WhatsApp a cualquier hora y cita directa en Koibox.",
        "Todo el embudo medido: conversión, abandono, citas y ventas.",
      ],
    },
    en: {
      seoTitle: "Hospital Capilar with Growth4U: WhatsApp and Koibox bookings",
      metaDescription:
        "A project with Growth4U: a quiz that qualifies every lead, eight GoHighLevel workflows, a 24/7 WhatsApp bot, lead recovery and bookings straight into Koibox.",
      h1: "Hospital Capilar, with Growth4U: qualification, 24/7 WhatsApp and Koibox bookings",
      answer:
        "Hospital Capilar, a clinic in Madrid, was getting plenty of leads with no filter and no visibility of the funnel. In a project with Growth4U, we built a GoHighLevel system that qualifies every lead with a quiz, answers them on WhatsApp at any hour and books the appointment straight into Koibox. We run the eight workflows in production, the bot that recovers half-finished leads, and keep the system from failing.",
      context: [
        "They were getting plenty of leads, but with no prior filter and no visibility of the funnel.",
        "They did not know which contacts were worth working or at which step opportunities were lost, so the team spent as much time on a good lead as on one that would never become a patient.",
      ],
      built: [
        { title: "Qualification quiz", desc: "Every lead answers a quiz that scores their fit before talking to anyone on the team." },
        { title: "Eight workflows in production", desc: "Lead intake, qualification, follow-up, reminders and booking, with an eight-stage pipeline in GoHighLevel connected to Koibox and Stripe." },
        { title: "24/7 WhatsApp", desc: "A bot that answers, handles questions and leads to a booking at any hour, tested with simulations of six different kinds of patient." },
        { title: "Lead recovery", desc: "A bot that writes again to leads who stopped halfway, about 255 in the first batch." },
        { title: "Bookings in Koibox", desc: "Qualified leads book straight into Koibox, the clinic's booking software, without going through reception." },
        { title: "Maintenance", desc: "Monitoring of the workflows, fixing failures (a message loop, a reminder that was not marked as sent) and the daily funnel report." },
      ],
      results: [
        "Every lead qualified before anyone on the team spends time on it.",
        "Answers on WhatsApp at any hour and bookings straight into Koibox.",
        "The whole funnel measured: conversion, drop-off, appointments and sales.",
      ],
    },
  },

  "eventos-barcelona": {
    client: "Eventos Barcelona",
    sector: "eventos",
    services: ["generador-de-propuestas", "automatizacion-procesos-ia", "outbound-linkedin", "implementacion-crm-gohighlevel"],
    posts: ["propuestas-comerciales-automaticas", "reducir-gasto-tokens-ia-selectiva"],
    video: {
      src: "/videos/caso-eventos-barcelona.mp4",
      poster: "/videos/caso-eventos-barcelona.jpg",
      duration: "PT1M13S",
      uploadDate: "2026-10-08T09:00:00+02:00",
    },
    es: {
      seoTitle: "Caso Eventos Barcelona: propuestas en minutos, no en días",
      metaDescription:
        "Propuestas que tardaban días salen en minutos, una IA en servidor propio clasifica el correo, outbound en LinkedIn y todo el proceso comercial en GoHighLevel.",
      h1: "Eventos Barcelona: de días a minutos por propuesta, y todo el proceso comercial automatizado",
      answer:
        "Eventos Barcelona tardaba días en preparar y gestionar cada propuesta, y para entonces el cliente ya había pedido presupuesto a otro. Montamos el sistema comercial completo: propuestas que salen en minutos tras la llamada, una IA en servidor propio que lee los correos que entran y crea la oportunidad en GoHighLevel, campañas de LinkedIn con las respuestas en el CRM y un panel para ver qué hacen distinto los clientes que compran.",
      context: [
        "Cada propuesta tardaba días en salir y gestionarse. Para cuando llegaba, el cliente ya se había enfriado o había pedido presupuesto a la competencia.",
        "Las solicitudes llegaban mezcladas en el mismo buzón con artistas, proveedores y publicidad, y alguien tenía que leerlas todas para saber cuáles eran clientes.",
        "Casi todo el negocio entraba por la web y por recomendación: no había un canal propio para ir a buscar clientes.",
      ],
      built: [
        { title: "Propuestas en minutos", desc: "Al colgar la llamada, el comercial rellena un formulario y sale la propuesta en web con la marca de la empresa y en PDF, se envía y queda registrada en el CRM con su estado." },
        { title: "Clasificador de correo con IA", desc: "Un modelo de IA en servidor propio lee cada correo, decide si es un cliente, un artista, un proveedor o un descarte, y abre la oportunidad en GoHighLevel. Sin coste por uso del modelo y con avisos por Telegram si algo falla." },
        { title: "Medido y corregido", desc: "211 casos de prueba sacados de correos reales. Una revisión encontró clientes clasificados como proveedores; las reglas de código que lo arreglaron cambiaron 19 decisiones de 122 correos reales, todas a mejor. En diciembre entró otra regla, que deja la venta en frío fuera de Clientes, y se probó contra 51 correos reales sin romper ninguna decisión." },
        { title: "Outbound en LinkedIn", desc: "Campañas a contactos del director, agencias internacionales y expositores de ferias del sector, con las respuestas entrando solas en un pipeline del CRM y las métricas en el panel cada día. Quien pide presupuesto pasa solo al pipeline de ventas y el equipo recibe un aviso." },
        { title: "Panel comercial", desc: "Seguimiento de lectura de cada propuesta, estados, origen de cada lead (también cuando llega sin etiquetas de campaña, deducido de la página de la que viene), la pestaña de outbound y una de indicadores con lo que hacen distinto los clientes que acaban comprando." },
        { title: "CRM y correo", desc: "Pipelines nuevos en GoHighLevel, correos de bienvenida en castellano e inglés, newsletter con informe de resultados y limpieza de datos." },
      ],
      results: [
        "Las propuestas pasaron de 1-3 días a unos 8 minutos desde el final de la llamada.",
        "En siete semanas (28-sep a 15-nov), 50 oportunidades nuevas: 25 desde la web, 17 creadas por el clasificador de IA y 8 a mano.",
        "LinkedIn: 1.298 invitaciones, 477 aceptadas (37%) y 62 conversaciones abiertas.",
        "El equipo dejó de maquetar documentos y de leer correo a mano, y dedica ese tiempo al seguimiento.",
      ],
      quote: {
        text: "Antes tardábamos hasta tres días en enviar una propuesta y perdíamos eventos por lentos. Con el sistema que montó Ramiro en GoHighLevel, la propuesta sale en minutos tras la llamada. Hemos cerrado eventos que antes se nos escapaban.",
        author: "Xavi",
        role: "Director · EB Eventos Barcelona",
      },
    },
    en: {
      seoTitle: "Eventos Barcelona case: proposals in minutes, not days",
      metaDescription:
        "Proposals that took days now go out in minutes, an AI on its own server sorts incoming email, LinkedIn outbound, and the whole sales process in GoHighLevel.",
      h1: "Eventos Barcelona: from days to minutes per proposal, and the whole sales process automated",
      answer:
        "Eventos Barcelona took days to prepare and manage each proposal, and by then the client had already asked someone else for a quote. We built the whole sales system: proposals that go out minutes after the call, an AI on its own server that reads incoming email and creates the opportunity in GoHighLevel, LinkedIn campaigns with replies flowing into the CRM, and a dashboard that shows what clients who buy do differently.",
      context: [
        "Each proposal took days to go out and be managed. By the time it arrived, the client had cooled off or asked competitors for a quote.",
        "Requests arrived in the same inbox as artists, suppliers and advertising, and someone had to read them all to know which were clients.",
        "Almost all business came from the website and referrals: there was no channel of their own to go and find clients.",
      ],
      built: [
        { title: "Proposals in minutes", desc: "After the call, the salesperson fills in a form and the proposal goes out as a branded web page and PDF, is sent and is recorded in the CRM with its status." },
        { title: "AI email classifier", desc: "An AI model on its own server reads every email, decides whether it is a client, an artist, a supplier or noise, and opens the opportunity in GoHighLevel. No per-use model cost, with Telegram alerts if anything fails." },
        { title: "Measured and fixed", desc: "211 test cases built from real emails. A review found clients filed as suppliers; the code rules that fixed it changed 19 decisions out of 122 real emails, all for the better. In December another rule went in, keeping cold sales pitches out of Clients, and it was tested against 51 real emails without breaking a single decision." },
        { title: "LinkedIn outbound", desc: "Campaigns to the director's contacts, international agencies and exhibitors at industry fairs, with replies flowing into a CRM pipeline and the metrics on the dashboard every day. Anyone who asks for a quote moves to the sales pipeline on their own and the team gets an alert." },
        { title: "Sales dashboard", desc: "Read tracking for each proposal, statuses, the source of each lead (also when it arrives without campaign tags, worked out from the page it came from), an outbound tab and an indicators tab showing what clients who end up buying do differently." },
        { title: "CRM and email", desc: "New pipelines in GoHighLevel, welcome emails in Spanish and English, a newsletter with a results report and data clean-up." },
      ],
      results: [
        "Proposals went from 1-3 days to about 8 minutes after the end of the call.",
        "In seven weeks (28 Sep to 15 Nov), 50 new opportunities: 25 from the website, 17 created by the AI classifier and 8 by hand.",
        "LinkedIn: 1,298 invitations, 477 accepted (37%) and 62 conversations opened.",
        "The team stopped laying out documents and reading email by hand, and spends that time on follow-up.",
      ],
      quote: {
        text: "It used to take us up to three days to send a proposal, and we lost events for being slow. With the system Ramiro built in GoHighLevel, the proposal goes out within minutes of the call. We have closed events that used to slip away.",
        author: "Xavi",
        role: "Director · EB Eventos Barcelona",
      },
    },
  },

  "tribeca-media": {
    client: "Tribeca Media",
    sector: "agencias-de-marketing",
    services: ["asesoramiento-ia", "ia-selectiva", "automatizacion-procesos-ia", "desarrollo-software-a-medida"],
    posts: ["revisar-sistema-de-agentes-ia-antes-de-escalar", "coste-agente-de-ia-en-produccion", "agente-ia-meta-ads-google-ads", "agentes-de-ia-con-aprobacion-humana", "reducir-gasto-tokens-ia-selectiva", "que-es-gtm-engineering"],
    video: {
      src: "/videos/caso-tribeca-media.mp4",
      poster: "/videos/caso-tribeca-media.jpg",
      duration: "PT1M23S",
      uploadDate: "2026-10-08T09:00:00+02:00",
    },
    es: {
      seoTitle: "Tribeca Media: auditoría y agentes de IA para KEYWORKERS",
      metaDescription:
        "Auditoría de una plataforma de agentes de IA, plan de corrección a precio cerrado, control del coste de IA y un agente de Meta y Google Ads con aprobación.",
      h1: "Tribeca Media: auditoría, coste de IA y agentes de performance y contenido para KEYWORKERS",
      answer:
        "Tribeca Media construye KEYWORKERS, una plataforma de agentes de IA para marketing. Empezamos con una auditoría técnica del código y del servidor en producción, que encontró problemas críticos de seguridad y de coste antes de escalar. Después vino el plan de corrección por bloques a precio cerrado, la observabilidad y el control del gasto en IA, y el Performance Agent: revisa Meta y Google Ads, propone cambios y no ejecuta nada sin aprobación.",
      context: [
        "KEYWORKERS da a cada cliente un equipo de agentes de IA para marketing que trabajan sobre sus cuentas reales de publicidad y redes.",
        "Antes de crecer necesitaban saber si la plataforma aguantaba: cuánto gastaba en IA y por qué, qué riesgos de seguridad tenía y qué había que arreglar primero.",
        "El agente de anuncios leía Meta Ads, pero no actuaba sobre las campañas ni tenía Google Ads.",
      ],
      built: [
        { title: "Auditoría técnica", desc: "16 horas sobre ocho repositorios y el servidor en producción: 3 hallazgos críticos, 9 altos y 6 medios, con dos salidas para cada uno (asumir el riesgo por escrito o corregirlo), arquitectura objetivo y un plan de cinco sprints." },
        { title: "Coste de la IA", desc: "El 64% de las llamadas iba al modelo más caro y el 73% de los tokens no estaba asignado a ningún cliente. Desde entonces cada llamada e imagen queda registrada con su coste, con tope de gasto." },
        { title: "Plan a precio cerrado y revisión independiente", desc: "Bloques de corrección con criterio de aceptación comprobable. Cuando el equipo de Tribeca hizo parte del plan por su cuenta, revisamos su trabajo y dejamos nueve puntos abiertos, cada uno con responsable." },
        { title: "Observabilidad y escalado", desc: "Chequeos de salud con avisos, logs sin credenciales, clientes procesados en paralelo, copia de seguridad fuera del servidor y 135 tests en el bloque de observabilidad." },
        { title: "Performance Agent en Meta y Google Ads", desc: "Lee las campañas, detecta lo que deja de funcionar y propone pausar, bajar presupuesto o crear campañas nuevas, que nacen en pausa. Nada se ejecuta sin el visto bueno de una persona; las aprobaciones caducan a las 24 horas y una bajada de presupuesto se puede deshacer." },
        { title: "Creatividades y contenido", desc: "Cuando un anuncio de Meta se fatiga, genera una imagen nueva y la deja lista para revisar. El Content Agent prepara piezas de contenido en vista previa, pendientes de aprobación; sus dos primeras líneas ya están desplegadas." },
      ],
      results: [
        "Los riesgos críticos, identificados y priorizados antes de escalar, con un plan de precio cerrado.",
        "El gasto en IA medido por cliente y con tope.",
        "Un agente que actúa sobre Meta y Google Ads solo con aprobación humana, en validación con un cliente piloto.",
        "El consejo de no montar el CRM mientras no hubiera clientes de pago, que ahorró un bloque de 129 horas.",
      ],
      // Reseña pública de Antonio en Sortlist (25-nov-2026).
      quote: {
        text: "La colaboración de Ramiro es espectacular.",
        author: "Antonio",
        role: "Country Manager · Tribeca Media",
      },
    },
    en: {
      seoTitle: "Tribeca Media: AI audit and agents for KEYWORKERS",
      metaDescription:
        "A technical audit of an AI agent platform, a fixed-price fix plan, AI cost control and a Meta and Google Ads agent that acts only with human approval.",
      h1: "Tribeca Media: audit, AI cost and performance and content agents for KEYWORKERS",
      answer:
        "Tribeca Media is building KEYWORKERS, a platform of AI agents for marketing. We started with a technical audit of the code and the production server, which found critical security and cost problems before scaling. Then came the fixed-price fix plan in blocks, observability and AI spend control, and the Performance Agent: it reviews Meta and Google Ads, proposes changes and executes nothing without approval.",
      context: [
        "KEYWORKERS gives each client a team of AI marketing agents that work on their real ad and social accounts.",
        "Before growing they needed to know whether the platform would hold: how much it spent on AI and why, which security risks it had and what to fix first.",
        "The ads agent read Meta Ads, but did not act on campaigns and had no Google Ads.",
      ],
      built: [
        { title: "Technical audit", desc: "16 hours on eight repositories and the production server: 3 critical, 9 high and 6 medium findings, each with two ways out (accept the risk in writing or fix it), a target architecture and a five-sprint plan." },
        { title: "AI cost", desc: "64% of calls went to the most expensive model and 73% of tokens were not assigned to any client. Since then every call and image is recorded with its cost, with a spending cap." },
        { title: "Fixed-price plan and independent review", desc: "Fix blocks with a checkable acceptance criterion. When Tribeca's team did part of the plan themselves, we reviewed their work and left nine open points, each with an owner." },
        { title: "Observability and scaling", desc: "Health checks with alerts, logs without credentials, clients processed in parallel, backups off the server and 135 tests in the observability block." },
        { title: "Performance Agent on Meta and Google Ads", desc: "Reads campaigns, spots what stops working and proposes pausing, cutting budget or creating new campaigns, which start paused. Nothing runs without a person's sign-off; approvals expire after 24 hours and a budget cut can be undone." },
        { title: "Creatives and content", desc: "When a Meta ad fatigues, it generates a new image and leaves it ready for review. The Content Agent prepares content pieces as previews pending approval; its first two lines are already deployed." },
      ],
      results: [
        "Critical risks identified and prioritised before scaling, with a fixed-price plan.",
        "AI spend measured per client, with a cap.",
        "An agent that acts on Meta and Google Ads only with human approval, being validated with a pilot client.",
        "The advice not to build the CRM until there were paying clients, which saved a 129-hour block.",
      ],
      // Reseña pública de Antonio en Sortlist (25-nov-2026), traducida.
      quote: {
        text: "Working with Ramiro has been outstanding.",
        author: "Antonio",
        role: "Country Manager · Tribeca Media",
      },
    },
  },

  growth4u: {
    client: "Growth4U",
    sector: "agencias-de-marketing",
    services: ["desarrollo-software-a-medida", "outbound-b2b", "outbound-linkedin", "implementacion-crm-gohighlevel"],
    posts: ["agentes-de-ia-con-aprobacion-humana", "revisar-sistema-de-agentes-ia-antes-de-escalar", "clay-treg-coldiq-enriquecimiento-prospeccion-b2b", "prospeccion-b2b-outbound-con-ia"],
    es: {
      seoTitle: "Caso Growth4U: plataforma de agentes de IA y outbound",
      metaDescription:
        "Para Growth4U: piezas de su plataforma de agentes de IA, funnel en GoHighLevel, listas B2B con coste por acierto y outbound en LinkedIn para sus clientes.",
      h1: "Growth4U: piezas de su plataforma de agentes de IA, su proceso comercial y el outbound de sus clientes",
      answer:
        "Growth4U es una agencia de growth de Madrid que trabaja con una plataforma propia de agentes de IA. Con su equipo técnico construimos piezas de esa plataforma: la conexión de los agentes con el CRM y las reuniones, el cobro de APIs de terceros con el saldo de cada marca, la biblioteca de documentos y la producción de vídeo que encarga un agente. Además montamos su funnel en GoHighLevel y hemos trabajado en ocho de sus clientes, de Monzo a Hospital Capilar: cada uno tiene su caso en esta web.",
      context: [
        "La agencia trabaja con una plataforma propia de agentes de IA que hace el onboarding de clientes, el contenido y las métricas. Cada pieza nueva tiene que poder usarla un agente sin ver más datos de los necesarios ni gastar sin control.",
        "La captación de la propia agencia era manual, sin cualificación ni seguimiento sistemático, y en el CRM no se sabía de dónde venía cada contacto.",
        "Sus clientes B2B necesitaban listas de empresas con el decisor, su email y su teléfono comprobados, y no había una forma estable de conseguirlos ni de saber cuánto costaba cada acierto.",
      ],
      built: [
        { title: "Agentes conectados al CRM", desc: "Integraciones por MCP para que los agentes lean el CRM y las reuniones de cada cliente con permisos ajustados a lo que necesitan, y no a todo." },
        { title: "Cobro de APIs con saldo", desc: "Un registro de APIs de terceros que se cobran del saldo prepagado de cada marca, con recibo y conciliación, apagado por defecto y activable marca a marca. Pasa 94 pruebas automáticas y está en preproducción." },
        { title: "Biblioteca de documentos", desc: "La biblioteca de entregables pasó a base de datos en menos de la mitad del plazo previsto, con visor de presentaciones y subida de archivos grandes que no pasan por el modelo y se reanudan si se corta la conexión." },
        { title: "Vídeo que encarga un agente", desc: "Un servicio que convierte piezas HTML animadas en vídeo y las herramientas para que el agente de vídeo lo encargue sin nadie en medio. El navegador que renderiza no tiene salida a internet." },
        { title: "Funnel en GoHighLevel", desc: "14 workflows, 15 plantillas de WhatsApp y 10 correos, con scoring y seguimiento automático." },
        { title: "Auditoría de atribución", desc: "En 622 contactos no había ningún campo de origen y el 37% tenía el origen vacío. Propuesta de siete campos y atribución automática con un control diario." },
        { title: "Enriquecimiento de listas B2B", desc: "Decisores, emails y móviles cruzando varias fuentes (Clay, Treg, ColdIQ, ContactOut, el BORME y verificación de teléfonos), con el coste por acierto medido en cada paso." },
        { title: "LinkedIn y llamadas en caliente", desc: "Campañas en LinkedIn con Valley y, cuando alguien acepta la invitación, una tarea de llamada para el comercial en HubSpot." },
        { title: "Clientes de la agencia", desc: "Trabajo dentro del equipo de Growth4U para Hospital Capilar, Monzo, Kintai, Teros, Hulahoop y Dozen (cada uno con su caso), y apoyo puntual a Paymatico, en su captación en GoHighLevel, y a Viday, al conectar su CRM y Meta Ads a la plataforma de agentes." },
      ],
      results: [
        "El primer vídeo que encargó el agente, sin nadie en medio, se renderizó en 86 segundos y lo aprobó el agente revisor.",
        "La migración de la biblioteca se hizo en algo más de una semana, con tres previstas.",
        "En la lista de 584 empresas de Kintai, los contactos con móvil pasaron del 9% al 26% en un día, a unos 0,17 $ por contacto.",
        "En la de Teros, email de trabajo para el 63% de los contactos y 144 emails válidos de 167 verificados.",
      ],
      quote: {
        text: "Necesitábamos un funnel de captación serio, con cualificación e IA, no un formulario más. Ramiro montó todo el proceso comercial en automático: captar, puntuar y hacer seguimiento. Ahora el equipo solo habla con leads que valen la pena.",
        author: "Philippe",
        role: "Growth Manager · Growth4U",
      },
    },
    en: {
      seoTitle: "Growth4U case: AI agent platform and outbound",
      metaDescription:
        "For Growth4U: parts of its AI agent platform, a GoHighLevel funnel, B2B lists with cost per hit and LinkedIn outbound for its clients.",
      h1: "Growth4U: parts of its AI agent platform, its sales process and its clients' outbound",
      answer:
        "Growth4U is a growth agency in Madrid that works with its own AI agent platform. Together with its tech team we built parts of that platform: connecting the agents to the CRM and meetings, charging third-party APIs to each brand's balance, the document library and video production ordered by an agent. We also built its GoHighLevel funnel and have worked on eight of its clients, from Monzo to Hospital Capilar: each one has its own case on this site.",
      context: [
        "The agency works with its own AI agent platform that handles client onboarding, content and metrics. Every new part has to be usable by an agent without seeing more data than it needs or spending without control.",
        "The agency's own lead capture was manual, with no qualification or systematic follow-up, and the CRM did not show where each contact came from.",
        "Its B2B clients needed lists of companies with the decision-maker, their email and phone checked, and there was no reliable way to get them or to know what each hit cost.",
      ],
      built: [
        { title: "Agents connected to the CRM", desc: "MCP integrations so agents can read each client's CRM and meetings with permissions scoped to what they need, not to everything." },
        { title: "API charging from a balance", desc: "A registry of third-party APIs charged to each brand's prepaid balance, with receipts and reconciliation, off by default and switched on brand by brand. It passes 94 automated tests and is in staging." },
        { title: "Document library", desc: "The deliverables library moved to a database in less than half the planned time, with a deck viewer and large file uploads that never pass through the model and resume if the connection drops." },
        { title: "Video ordered by an agent", desc: "A service that turns animated HTML pieces into video, and the tools for the video agent to order it with nobody in between. The rendering browser has no internet access." },
        { title: "GoHighLevel funnel", desc: "14 workflows, 15 WhatsApp templates and 10 emails, with scoring and automatic follow-up." },
        { title: "Attribution audit", desc: "Across 622 contacts there was no source field at all and 37% had an empty source. A proposal of seven fields and automatic attribution with a daily check." },
        { title: "B2B list enrichment", desc: "Decision-makers, emails and mobiles by crossing several sources (Clay, Treg, ColdIQ, ContactOut, the Spanish company register and phone verification), with the cost per hit measured at each step." },
        { title: "LinkedIn and warm calls", desc: "LinkedIn campaigns with Valley and, when someone accepts the invitation, a call task for the salesperson in HubSpot." },
        { title: "The agency's clients", desc: "Work inside the Growth4U team for Hospital Capilar, Monzo, Kintai, Teros, Hulahoop and Dozen (each with its own case), and occasional support for Paymatico, on its lead capture in GoHighLevel, and for Viday, connecting its CRM and Meta Ads to the agent platform." },
      ],
      results: [
        "The first video the agent ordered, with nobody in between, rendered in 86 seconds and was approved by the reviewer agent.",
        "The library migration took just over a week, against three planned.",
        "On Kintai's list of 584 companies, contacts with a mobile went from 9% to 26% in one day, at about $0.17 per contact.",
        "On Teros', a work email for 63% of contacts and 144 valid emails out of 167 verified.",
      ],
      quote: {
        text: "We needed a serious lead generation funnel, with qualification and AI, not just another form. Ramiro automated the entire sales process: capturing, scoring and following up. Now the team only talks to leads worth their time.",
        author: "Philippe",
        role: "Growth Manager · Growth4U",
      },
    },
  },
  // ── Clientes de Growth4U (18-dic-2026) ───────────────────────────────────
  // Ramiro pidió el 18-dic meter en casos todos los clientes de Growth4U en
  // los que ha trabajado, con lo que hizo en cada uno. Van siempre «con
  // Growth4U», como Hospital Capilar, y solo con cifras que están en sus
  // documentos (~/Documents/GROWTH4U y el inventario del 25-nov). Sin
  // presupuestos, precios de G4U, datos personales ni nombres internos.
  // Monzo: Monzo lidera y Growth4U ayuda; nunca atribuirse sus resultados.

  monzo: {
    client: "Monzo",
    services: ["outbound-b2b", "outbound-linkedin", "automatizacion-procesos-ia", "cold-calling"],
    posts: ["prospeccion-b2b-outbound-con-ia", "clay-treg-coldiq-enriquecimiento-prospeccion-b2b"],
    es: {
      seoTitle: "Monzo con Growth4U: captación de asesorías y gestorías",
      metaDescription:
        "Con Growth4U, para Monzo en España: listas de asesorías y gestorías para LinkedIn, móviles validados para el SDR y un resumen automático antes de cada cita.",
      h1: "Monzo, con Growth4U: listas de despachos, móviles para el SDR y resumen antes de cada cita",
      answer:
        "Monzo, el banco digital británico, está abriendo en España. Monzo lidera la entrada y Growth4U le ayuda a llegar a asesorías y gestorías. En ese proyecto montamos la lista de despachos para las campañas de LinkedIn, sacamos los móviles que necesitaba el SDR para llamar y automatizamos un resumen de cada persona y de su despacho que llega al equipo antes de la cita.",
      context: [
        "Para llegar a asesorías y gestorías hacía falta una lista de despachos de toda España que no existía, con su web, su patrón de correo y la persona a la que escribir.",
        "Cuando un despacho reservaba una cita, el equipo entraba a la llamada sin saber quién era la persona ni cómo era su despacho.",
        "El SDR iba a empezar a llamar y la base de despachos casi no tenía móviles.",
      ],
      built: [
        { title: "Lista de despachos", desc: "Despachos sacados de Google Maps, clasificados para quedarse solo con asesorías y gestorías, con el patrón de correo de cada uno verificado. Se entregaron en tres tandas listas para cargar en LinkedIn: 500, 440 y 60." },
        { title: "Resumen antes de cada cita", desc: "Cada vez que un despacho reserva, el equipo recibe en Slack el aviso con la ficha y, en el mismo hilo, un resumen de la persona y del despacho sacado de LinkedIn. El modelo de IA nunca ve el teléfono ni el correo del contacto." },
        { title: "Móviles para el SDR", desc: "Enriquecimiento de la base de gestorías con varios proveedores y validación de cada número, para que el SDR llame desde su herramienta de llamadas." },
      ],
      results: [
        "1.000 despachos en tres tandas listas para las campañas de LinkedIn.",
        "535 móviles españoles validados en una sola sesión, cuando se pedían 400 esa semana.",
        "Cada cita llega con un resumen de la persona y del despacho, sin que nadie lo prepare a mano.",
      ],
    },
    en: {
      seoTitle: "Monzo with Growth4U: reaching accountancy firms in Spain",
      metaDescription:
        "With Growth4U, for Monzo in Spain: lists of accountancy firms for LinkedIn, validated mobiles for the SDR and an automatic brief before every meeting.",
      h1: "Monzo, with Growth4U: firm lists, mobiles for the SDR and a brief before every meeting",
      answer:
        "Monzo, the British digital bank, is opening in Spain. Monzo leads the launch and Growth4U helps it reach accountancy and tax advisory firms. In that project we built the list of firms for the LinkedIn campaigns, found the mobiles the SDR needed to call, and automated a brief on each person and their firm that reaches the team before the meeting.",
      context: [
        "Reaching accountancy and tax advisory firms needed a list of firms across Spain that did not exist, with their website, their email pattern and the person to write to.",
        "When a firm booked a meeting, the team joined the call without knowing who the person was or what their firm was like.",
        "The SDR was about to start calling and the firm database had almost no mobiles.",
      ],
      built: [
        { title: "List of firms", desc: "Firms taken from Google Maps, classified to keep only accountancy and tax advisory firms, with each one's email pattern verified. Delivered in three batches ready to load into LinkedIn: 500, 440 and 60." },
        { title: "Brief before every meeting", desc: "Every time a firm books, the team gets the alert in Slack with the record and, in the same thread, a brief on the person and the firm taken from LinkedIn. The AI model never sees the contact's phone or email." },
        { title: "Mobiles for the SDR", desc: "Enrichment of the firm database with several providers and validation of every number, so the SDR can call from the calling tool." },
      ],
      results: [
        "1,000 firms in three batches ready for the LinkedIn campaigns.",
        "535 validated Spanish mobiles in a single session, when 400 were needed that week.",
        "Every meeting arrives with a brief on the person and the firm, with nobody preparing it by hand.",
      ],
    },
  },

  kintai: {
    client: "Kintai",
    services: ["outbound-b2b", "outbound-linkedin", "integracion-gohighlevel-hubspot"],
    posts: ["clay-treg-coldiq-enriquecimiento-prospeccion-b2b", "prospeccion-b2b-outbound-con-ia"],
    es: {
      seoTitle: "Kintai con Growth4U: lista B2B con decisor, email y móvil",
      metaDescription:
        "Con Growth4U, para Kintai: 584 empresas con su decisor, email verificado y móvil, el triple de móviles en un día y la lista cruzada con HubSpot y LinkedIn.",
      h1: "Kintai, con Growth4U: decisores, emails y móviles verificados para su prospección B2B",
      answer:
        "Kintai, una fintech de Barcelona que da liquidez a pymes y autónomos con líneas de crédito y anticipo de facturas, necesitaba prospectar con una lista de empresas en la que faltaban decisores, emails y teléfonos. En un proyecto con Growth4U, completamos y verificamos 584 empresas cruzando varias fuentes, con el coste de cada acierto medido, y dejamos la lista lista para enviar: cruzada con HubSpot, sin duplicados y con las personas que no hay que contactar fuera.",
      context: [
        "La lista de partida tenía 584 empresas y 759 contactos, pero 183 empresas no tenían a nadie con quien hablar.",
        "Solo el 9 % de los contactos tenía móvil, y muchos correos no estaban verificados: enviar así quemaba el dominio.",
        "Los contactos tenían que entrar en HubSpot y en las campañas de LinkedIn sin pisar a los que ya estaban.",
      ],
      built: [
        { title: "Decisores", desc: "Por varias vías y midiendo cada una: Clay encontró el decisor en 43 de 69 empresas (62 %) y la lectura del Registro Mercantil con IA, en 76 de 101 (75 %)." },
        { title: "Email en cascada con doble verificación", desc: "Varios proveedores en orden, y cada correo verificado dos veces antes de darlo por bueno." },
        { title: "Móviles verificados", desc: "Varios proveedores de teléfono y una comprobación de cada número para quedarse solo con móviles españoles reales." },
        { title: "Lista lista para enviar", desc: "Cada contacto clasificado en enviar, revisar o no subir, con una regla de limpieza de nombres y las listas de no contactar." },
        { title: "Cruce con HubSpot y LinkedIn", desc: "Los contactos de las campañas de LinkedIn cruzados con HubSpot: 668 nuevos, 61 que ya estaban y 33 dudosos para revisar a mano. Y los interesados de LinkedIn, en una lista para llamar." },
      ],
      results: [
        "Contactos con móvil del 9 % al 26 % en un día, a unos 0,17 $ por móvil.",
        "325 emails válidos para contactos que no tenían ninguno, por unos 3 $ en total.",
        "668 contactos nuevos listos para HubSpot sin duplicar los 61 que ya existían.",
      ],
    },
    en: {
      seoTitle: "Kintai with Growth4U: B2B list with decision-maker and mobile",
      metaDescription:
        "With Growth4U, for Kintai: 584 companies with their decision-maker, verified email and mobile, three times more mobiles in a day, matched with HubSpot.",
      h1: "Kintai, with Growth4U: verified decision-makers, emails and mobiles for B2B prospecting",
      answer:
        "Kintai, a Barcelona fintech that gives small businesses and the self-employed working capital through credit lines and invoice advances, needed to prospect from a company list that was missing decision-makers, emails and phones. In a project with Growth4U, we completed and verified 584 companies by crossing several sources, measuring the cost of each hit, and left the list ready to send: matched with HubSpot, with no duplicates and with the people who must not be contacted taken out.",
      context: [
        "The starting list had 584 companies and 759 contacts, but 183 companies had nobody to talk to.",
        "Only 9% of contacts had a mobile, and many emails were unverified: sending like that would burn the domain.",
        "Contacts had to go into HubSpot and the LinkedIn campaigns without overwriting the ones already there.",
      ],
      built: [
        { title: "Decision-makers", desc: "Several routes, each one measured: Clay found the decision-maker in 43 of 69 companies (62%) and reading the Spanish company register with AI, in 76 of 101 (75%)." },
        { title: "Cascading email with double verification", desc: "Several providers in order, and every email verified twice before it counts." },
        { title: "Verified mobiles", desc: "Several phone providers and a check of every number to keep only real Spanish mobiles." },
        { title: "A list ready to send", desc: "Every contact classified as send, review or do not upload, with a name clean-up rule and the do-not-contact lists." },
        { title: "Matched with HubSpot and LinkedIn", desc: "Contacts from the LinkedIn campaigns matched against HubSpot: 668 new, 61 already there and 33 doubtful ones to review by hand. And the interested people from LinkedIn, in a list to call." },
      ],
      results: [
        "Contacts with a mobile from 9% to 26% in one day, at about $0.17 per mobile.",
        "325 valid emails for contacts that had none, for about $3 in total.",
        "668 new contacts ready for HubSpot without duplicating the 61 that already existed.",
      ],
    },
  },

  teros: {
    client: "Teros",
    services: ["outbound-b2b", "outbound-linkedin", "cold-calling", "integracion-gohighlevel-hubspot"],
    posts: ["clay-treg-coldiq-enriquecimiento-prospeccion-b2b", "prospeccion-b2b-outbound-con-ia"],
    es: {
      seoTitle: "Teros con Growth4U: prospección B2B y llamadas en caliente",
      metaDescription:
        "Con Growth4U, para Teros: listas B2B con email y móvil verificados, una tarea de llamada en HubSpot cuando alguien acepta en LinkedIn y medición por creador.",
      h1: "Teros, con Growth4U: listas verificadas, llamadas en caliente desde LinkedIn y medición del lanzamiento",
      answer:
        "Teros, una plataforma española de agentes de IA para empresas, empezó a prospectar agencias y empresas de servicios B2B. En un proyecto con Growth4U, montamos sus listas con el decisor, el email y el móvil verificados, conectamos LinkedIn con HubSpot para que cada invitación aceptada se convierta en una llamada del comercial, y medimos por creador el lanzamiento que hicieron con creadores de contenido.",
      context: [
        "Para prospectar hacían falta empresas con su decisor y una forma de contactarle, y los perfiles de LinkedIn no siempre estaban al día.",
        "Cuando alguien aceptaba la invitación en LinkedIn, el comercial no se enteraba a tiempo de que era el momento de llamar.",
        "En el lanzamiento con creadores de contenido querían saber qué traía cada creador.",
      ],
      built: [
        { title: "Listas verificadas", desc: "Primera semana: 400 empresas, más 253 que llegaron de LinkedIn, con email de trabajo, móvil, centralita y verificación de cada correo." },
        { title: "Revisión de decisores", desc: "Una muestra de decisores comprobada a mano antes de cargarlos: 4 de 6 perfiles de LinkedIn estaban desactualizados, así que ahora solo se escribe a un decisor si hay una prueba de que sigue en el puesto." },
        { title: "Llamadas en caliente", desc: "Cada día, la aceptación de la invitación de LinkedIn pasa a un campo de HubSpot que alimenta un segmento y un workflow, y el comercial recibe la tarea de llamar." },
        { title: "HubSpot conectado a la web", desc: "Una app de HubSpot para llevar el formulario y el calendario de la página de contacto al pipeline de ventas." },
        { title: "Medición del lanzamiento", desc: "Un enlace con UTM por creador (26 comprobados uno a uno), un panel con visitas y copias del comando de instalación por creador y un resumen diario en el canal del cliente." },
      ],
      results: [
        "Email de trabajo para el 63 % de los contactos en la primera semana, y 144 válidos de 167 verificados.",
        "Centralita para 223 de 250 empresas.",
        "Cada invitación aceptada en LinkedIn se convierte en una tarea de llamada en HubSpot, sin que nadie la cree a mano.",
      ],
    },
    en: {
      seoTitle: "Teros with Growth4U: B2B prospecting and warm calls",
      metaDescription:
        "With Growth4U, for Teros: B2B lists with verified email and mobile, a HubSpot call task when someone accepts on LinkedIn, and per-creator launch tracking.",
      h1: "Teros, with Growth4U: verified lists, warm calls from LinkedIn and launch tracking",
      answer:
        "Teros, a Spanish platform of AI agents for businesses, started prospecting agencies and B2B service companies. In a project with Growth4U, we built its lists with verified decision-maker, email and mobile, connected LinkedIn to HubSpot so that every accepted invitation becomes a call from the salesperson, and measured creator by creator the launch they ran with content creators.",
      context: [
        "Prospecting needed companies with their decision-maker and a way to reach them, and LinkedIn profiles were not always up to date.",
        "When someone accepted the LinkedIn invitation, the salesperson did not find out in time that it was the moment to call.",
        "For the launch with content creators they wanted to know what each creator brought in.",
      ],
      built: [
        { title: "Verified lists", desc: "First week: 400 companies, plus 253 that came from LinkedIn, with work email, mobile, switchboard and every email verified." },
        { title: "Decision-maker review", desc: "A sample of decision-makers checked by hand before loading them: 4 of 6 LinkedIn profiles were out of date, so now we only write to a decision-maker if there is proof they are still in the role." },
        { title: "Warm calls", desc: "Every day, the LinkedIn invitation acceptance moves to a HubSpot field that feeds a segment and a workflow, and the salesperson gets the task to call." },
        { title: "HubSpot connected to the website", desc: "A HubSpot app that takes the contact page's form and calendar into the sales pipeline." },
        { title: "Launch tracking", desc: "A UTM link per creator (26 checked one by one), a dashboard with visits and copies of the install command per creator, and a daily summary in the client's channel." },
      ],
      results: [
        "A work email for 63% of contacts in the first week, and 144 valid out of 167 verified.",
        "A switchboard number for 223 of 250 companies.",
        "Every accepted LinkedIn invitation becomes a call task in HubSpot, with nobody creating it by hand.",
      ],
    },
  },

  hulahoop: {
    client: "Hulahoop",
    services: ["integracion-gohighlevel-hubspot", "outbound-linkedin", "outbound-b2b", "email-marketing"],
    posts: ["clay-treg-coldiq-enriquecimiento-prospeccion-b2b", "prospeccion-b2b-outbound-con-ia"],
    es: {
      seoTitle: "Hulahoop con Growth4U: atribución de leads y outbound medido",
      metaDescription:
        "Con Growth4U, para Hulahoop: cada lead entra en GoHighLevel con su canal y su fuente, 1.252 mensajes de LinkedIn con UTM y una comparativa de proveedores.",
      h1: "Hulahoop, con Growth4U: atribución automática de leads, outbound medido y CRM en GoHighLevel",
      answer:
        "Hulahoop, una fintech de Barcelona del sector del entretenimiento, captaba leads por varios canales sin saber de cuál venía cada uno. En un proyecto con Growth4U, montamos la atribución automática en GoHighLevel con un control diario, pusimos UTM a los enlaces de 1.252 mensajes pendientes de sus campañas de LinkedIn sin tocarlos a mano y comparamos proveedores de datos para sus nuevos nichos.",
      context: [
        "Los leads entraban en GoHighLevel sin canal ni fuente, así que no se sabía qué campaña traía clientes.",
        "Las campañas de LinkedIn tenían miles de mensajes programados con enlaces sin UTM: lo que llegaba desde ahí no se podía medir.",
        "Para abrir nichos nuevos había que elegir proveedor de datos sin saber cuál encontraba más decisores.",
      ],
      built: [
        { title: "Atribución automática", desc: "Cada lead nuevo recibe en GoHighLevel su canal y su fuente, y una revisión diaria avisa en el canal del cliente si alguno se queda sin origen." },
        { title: "UTM en las campañas de LinkedIn", desc: "Revisión de 3.878 mensajes sin enviar de 17 campañas: 1.371 llevaban un enlace que había que cambiar. Se cambiaron por código, releyendo cada mensaje antes y después y con opción de deshacer." },
        { title: "Comprobación independiente", desc: "Una revisión aparte del cambio dio 1.380 de 1.381 comprobaciones correctas antes de darlo por bueno." },
        { title: "Comparativa de proveedores de datos", desc: "Una muestra de 150 contactos por nicho (directores financieros, farmacias, clínicas dentales y estéticas, desarrolladores) pasada por Clay, Treg y ColdIQ para ver cuál encuentra más decisores." },
        { title: "CRM y correo", desc: "Plantillas de correo con foto y firma, dominio y DNS de envío en la subcuenta, y flujos de alta por socio." },
      ],
      results: [
        "Cada lead entra con su canal y su fuente, con un control diario.",
        "1.252 mensajes de LinkedIn con su enlace medido, sin tocarlos a mano.",
        "Una comparativa con una muestra real para elegir el proveedor de datos de cada nicho.",
      ],
    },
    en: {
      seoTitle: "Hulahoop with Growth4U: lead attribution and measured outbound",
      metaDescription:
        "With Growth4U, for Hulahoop: every lead enters GoHighLevel with its channel and source, 1,252 LinkedIn messages with UTMs and a data provider comparison.",
      h1: "Hulahoop, with Growth4U: automatic lead attribution, measured outbound and CRM in GoHighLevel",
      answer:
        "Hulahoop, a Barcelona fintech in the entertainment sector, was getting leads from several channels without knowing which one each came from. In a project with Growth4U, we set up automatic attribution in GoHighLevel with a daily check, added UTMs to the links of 1,252 pending messages in its LinkedIn campaigns without editing them by hand, and compared data providers for its new niches.",
      context: [
        "Leads entered GoHighLevel with no channel or source, so nobody knew which campaign brought clients.",
        "The LinkedIn campaigns had thousands of scheduled messages with links without UTMs: whatever came from there could not be measured.",
        "Opening new niches meant choosing a data provider without knowing which one found more decision-makers.",
      ],
      built: [
        { title: "Automatic attribution", desc: "Every new lead gets its channel and source in GoHighLevel, and a daily review alerts the client's channel if any is left without a source." },
        { title: "UTMs in the LinkedIn campaigns", desc: "A review of 3,878 unsent messages across 17 campaigns: 1,371 carried a link that had to change. They were changed by code, rereading every message before and after, with an undo option." },
        { title: "Independent check", desc: "A separate review of the change passed 1,380 of 1,381 checks before it was signed off." },
        { title: "Data provider comparison", desc: "A sample of 150 contacts per niche (finance directors, pharmacies, dental and aesthetic clinics, developers) run through Clay, Treg and ColdIQ to see which finds more decision-makers." },
        { title: "CRM and email", desc: "Email templates with photo and signature, sending domain and DNS in the sub-account, and onboarding flows per partner." },
      ],
      results: [
        "Every lead comes in with its channel and source, with a daily check.",
        "1,252 LinkedIn messages with a measured link, without editing them by hand.",
        "A comparison on a real sample to choose the data provider for each niche.",
      ],
    },
  },

  dozen: {
    client: "Dozen",
    services: ["embudo-de-captacion", "automatizacion-procesos-ia"],
    posts: ["agentes-de-ia-con-aprobacion-humana"],
    es: {
      seoTitle: "Dozen con Growth4U: campañas de Meta y Google Ads con control",
      metaDescription:
        "Con Growth4U, para Dozen: campaña de Meta montada por código y en pausa hasta el visto bueno, y campañas de Google Ads con el aviso de riesgo en cada anuncio.",
      h1: "Dozen, con Growth4U: campañas de Meta y Google Ads para un producto regulado, sin publicar nada sin visto bueno",
      answer:
        "Dozen es una plataforma de inversión en empresas no cotizadas, un producto regulado en el que cada anuncio pasa por su equipo legal. En un proyecto con Growth4U, montamos por código la campaña de Meta de uno de sus productos, entera en pausa hasta el visto bueno, y preparamos las campañas de Google Ads con los textos aprobados por legal y el aviso de riesgo fijado en todos los anuncios.",
      context: [
        "En inversión, cada texto de anuncio tiene que aprobarlo legal, y un cambio a mano en el administrador de anuncios puede saltarse esa revisión.",
        "La campaña de Meta tenía que salir con vídeos, públicos, conjuntos y un formulario de registro aprobado, en pocos días.",
        "Google Ads necesitaba textos nuevos, más cortos que los de Meta, sin perder el aviso de riesgo.",
      ],
      built: [
        { title: "Campaña de Meta por código", desc: "Vídeos, públicos, campaña, conjuntos, creatividades y anuncios creados por la API de Meta, todo en pausa. Activar es un paso aparte que solo se ejecuta con el visto bueno escrito, y repetir un paso no duplica nada." },
        { title: "Google Ads listo para importar", desc: "Tres campañas de búsqueda con 59 palabras clave, 58 negativas por campaña y un anuncio adaptable por grupo, generadas por código que comprueba longitudes y palabras prohibidas." },
        { title: "Textos para legal", desc: "Los anuncios de Google salen de los de Meta ya aprobados, recortados a la longitud de Google, y se entregan en una página para que legal los revise antes de publicar." },
      ],
      results: [
        "Ningún anuncio sale sin el visto bueno de legal y de la agencia.",
        "El aviso de riesgo, fijado en todos los anuncios de Google para que salga siempre.",
        "La campaña de Meta se puede rehacer o revisar entera sin tocar el administrador de anuncios a mano.",
      ],
    },
    en: {
      seoTitle: "Dozen with Growth4U: Meta and Google Ads with sign-off",
      metaDescription:
        "With Growth4U, for Dozen: a Meta campaign built by code and paused until sign-off, and Google Ads campaigns with the risk warning pinned in every ad.",
      h1: "Dozen, with Growth4U: Meta and Google Ads campaigns for a regulated product, with nothing live without sign-off",
      answer:
        "Dozen is a platform for investing in unlisted companies, a regulated product where every ad goes through its legal team. In a project with Growth4U, we built one of its products' Meta campaign by code, fully paused until sign-off, and prepared the Google Ads campaigns with the copy approved by legal and the risk warning pinned in every ad.",
      context: [
        "In investment, every ad copy has to be approved by legal, and a manual change in the ads manager can skip that review.",
        "The Meta campaign had to go out with videos, audiences, ad sets and an approved sign-up form, within a few days.",
        "Google Ads needed new copy, shorter than Meta's, without losing the risk warning.",
      ],
      built: [
        { title: "Meta campaign by code", desc: "Videos, audiences, campaign, ad sets, creatives and ads created through the Meta API, all paused. Activating is a separate step that only runs with written sign-off, and repeating a step duplicates nothing." },
        { title: "Google Ads ready to import", desc: "Three search campaigns with 59 keywords, 58 negatives per campaign and one responsive ad per group, generated by code that checks lengths and banned words." },
        { title: "Copy for legal", desc: "The Google ads come from the already approved Meta ads, cut to Google's length, and are delivered on a page for legal to review before publishing." },
      ],
      results: [
        "No ad goes live without sign-off from legal and the agency.",
        "The risk warning pinned in every Google ad so it always shows.",
        "The Meta campaign can be rebuilt or reviewed in full without touching the ads manager by hand.",
      ],
    },
  },
};

export const CASO_SLUGS = Object.keys(CASOS);

export function getCaso(slug: string, lang: Lang) {
  const c = CASOS[slug];
  if (!c) return null;
  return { ...c[lang], client: c.client, sector: c.sector, services: c.services, posts: c.posts, video: c.video };
}

/**
 * Clientes de Growth4U en los que Ramiro ha trabajado dentro de su equipo.
 * No son clientes directos de Rianex: en la web van siempre «con Growth4U».
 * Desde el 18-dic llevan su logo en /casos-de-exito (con permiso, según
 * Ramiro), en blanco como los demás; en la portada siguen solo los propios.
 */
export const CON_GROWTH4U: readonly string[] = ["Hospital Capilar", "Monzo", "Kintai", "Teros", "Hulahoop", "Dozen"];

/** Slug de la pagina de un cliente, para enlazar desde otras paginas. */
export function casoSlug(client: string) {
  return CASO_SLUGS.find((s) => CASOS[s].client === client);
}
