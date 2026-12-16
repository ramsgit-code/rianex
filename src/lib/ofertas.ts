import type { Lang } from "@/lib/i18n";

// Ofertas cerradas (/ofertas y /en/ofertas): trabajos con alcance, plazo y
// precio de partida publicados.
//
// Fuente unica de precios, plazos y pruebas: el posicionamiento decidido por
// Ramiro el 25-nov-2026. Precios recomendados, sin IVA, pendientes de su
// validacion. Las pruebas usan solo las cifras aprobadas y solo estos
// nombres: Eventos Barcelona, Tribeca Media, Growth4U y Hospital Capilar.
// Nunca clientes de esas empresas.
//
// Las lineas van en el mismo orden que en la web, LinkedIn y el bot. El slug
// de cada oferta es su ancla: /ofertas#auditoria-agentes-ia.
//
// Clinicas e inmobiliarias (9-dic-2026, radar del 8-dic): son los sectores que
// esta contactando la prospeccion. Ninguna de las dos tiene caso propio de
// Rianex; la prueba es el caso de Hospital Capilar, siempre «con Growth4U» y
// sin cifras. Precios orientativos del radar, pendientes de validar.

// Las ofertas se agrupan por los cuatro TRABAJOS de content.ts
// (servicios.groups, mismos ids). En cada trabajo, la oferta `destacada` se
// enseña entera y el resto plegadas (16-dic-2026: vender trabajos, no catálogo).
export type LineaId = "atender" | "seguimiento" | "operaciones" | "responsable";

type LineaCopy = { name: string; summary: string };

export const LINEAS: { id: LineaId; es: LineaCopy; en: LineaCopy }[] = [
  {
    id: "atender",
    es: {
      name: "Atender y agendar",
      summary: "Contestar a quien escribe en WhatsApp, en la web o en un portal, cualificarlo y darle cita.",
    },
    en: {
      name: "Answering and booking",
      summary: "Replying to whoever writes on WhatsApp, the website or a listings portal, qualifying them and booking them in.",
    },
  },
  {
    id: "seguimiento",
    es: {
      name: "Seguimiento comercial",
      summary:
        "Encontrar empresas que encajan, escribirles en el momento oportuno y tener el seguimiento registrado en el CRM.",
    },
    en: {
      name: "Sales follow-up",
      summary:
        "Finding companies that fit, writing to them at the right moment and keeping the follow-up logged in the CRM.",
    },
  },
  {
    id: "operaciones",
    es: {
      name: "Operaciones y papeleo",
      summary: "Correo, pedidos y documentos, y la aplicación a medida cuando la hoja de cálculo ya no da más.",
    },
    en: {
      name: "Operations and paperwork",
      summary: "Email, orders and documents, and a custom app when the spreadsheet can no longer cope.",
    },
  },
  {
    id: "responsable",
    es: {
      name: "Responsable de IA externo",
      summary:
        "Revisar la IA que ya usas, controlar lo que gasta y dar una segunda opinión sobre el trabajo de otro proveedor.",
    },
    en: {
      name: "Outsourced head of AI",
      summary:
        "Reviewing the AI you already use, controlling what it spends and giving a second opinion on another provider's work.",
    },
  },
];

/** Importe en euros, sin IVA. `from`: es un precio de partida ("desde"). */
export type Precio = { amount: number; from: boolean };

/**
 * De donde sale la prueba: un caso publicado, una herramienta que usamos en
 * Rianex o la experiencia de quien lo hace.
 */
export type ProofKind = "caso" | "propio" | "fundador";

type OfertaCopy = {
  name: string;
  forWho: string;
  problem: string;
  deliverables: string[];
  timeline: string;
  proof: string;
  /** Enlaces sin prefijo de idioma; la vista los localiza. */
  links: { label: string; href: string }[];
};

export type Oferta = {
  slug: string;
  linea: LineaId;
  /** La oferta que representa a su trabajo: se enseña entera en /ofertas. */
  destacada?: boolean;
  /** Precio del proyecto o de la puesta en marcha. */
  price: Precio;
  /** El precio principal es una puesta en marcha seguida de una cuota. */
  setup?: boolean;
  /** Cuota mensual, si la hay. */
  monthly?: Precio;
  proofKind: ProofKind;
  es: OfertaCopy;
  en: OfertaCopy;
};

const CASO_TRIBECA = "/casos-de-exito/tribeca-media";
const CASO_EB = "/casos-de-exito/eventos-barcelona";
const CASO_HC = "/casos-de-exito/hospital-capilar";

export const OFERTAS: Oferta[] = [
  // El orden del array ya no agrupa por trabajo: cada oferta lleva su `linea`
  // y ofertasDeLinea() pone la destacada primero.
  // Temporal (radar del 14-dic-2026): ayuda de digitalizacion basica del ICE
  // para microempresas de Castilla y Leon (BOCYL 28-10-2026, BDNS 937837;
  // bases Orden EYH/575/2026). Solo vale para proyectos pagados en 2026:
  // QUITARLA el 1-ene-2027 o cambiarla si sale otra convocatoria.
  {
    slug: "primer-crm-ayuda-ice-castilla-y-leon",
    linea: "seguimiento",
    price: { amount: 2500, from: true },
    proofKind: "caso",
    es: {
      name: "Primer CRM con la ayuda del ICE (Castilla y León)",
      forWho:
        "Empresas y autónomos de Castilla y León con menos de 10 personas que todavía no trabajan con un CRM. La ayuda de digitalización básica del ICE es para las primeras herramientas digitales de la empresa.",
      problem:
        "Los clientes y los presupuestos viven en el correo, en el WhatsApp y en una hoja de cálculo, y el seguimiento depende de la memoria de quien atendió. El ICE paga 1.800 € a fondo perdido de un proyecto de 2.500 € o más, pero solo si está hecho, facturado y pagado antes del 31 de diciembre de 2026.",
      deliverables: [
        "Un CRM (GoHighLevel o HubSpot) con vuestro proceso de venta real y los contactos importados.",
        "La automatización de una tarea que hoy se hace a mano: el alta de un cliente, el recordatorio de una cita o el aviso cuando alguien pide presupuesto.",
        "Una mañana de formación para quien lo va a usar cada día.",
        "Presupuesto y factura desglosados con los conceptos que cubren las bases (Orden EYH/575/2026): software, consultoría de implantación y formación.",
        "La documentación del proyecto lista para que presentéis la solicitud, que está abierta hasta el 15 de febrero de 2027. Se concede por orden de llegada mientras quede presupuesto.",
        "Antes de firmar comprobamos que vuestra actividad no está entre las excluidas (informática y telecomunicaciones, entre otras) y que no cobrasteis la ayuda de digitalización básica de 2024.",
      ],
      timeline: "2 semanas. Para facturar y cobrar en 2026, hay que firmar antes del 18 de diciembre.",
      proof:
        "Eventos Barcelona: todo su proceso comercial en GoHighLevel, con los correos de clientes que entran solos como oportunidad y las propuestas que salen en minutos.",
      links: [
        { label: "Cómo funciona la ayuda del ICE", href: "/ayuda-digitalizacion-castilla-y-leon" },
        { label: "Leer el caso de Eventos Barcelona", href: CASO_EB },
        { label: "Implantación de CRM", href: "/servicios/implementacion-crm-gohighlevel" },
      ],
    },
    en: {
      name: "First CRM with the ICE grant (Castilla y León)",
      forWho:
        "Companies and self-employed professionals in Castilla y León with fewer than 10 people that do not use a CRM yet. The ICE basic digitalisation grant covers a company's first digital tools.",
      problem:
        "Clients and quotes live in email, WhatsApp and a spreadsheet, and follow-up depends on whoever took the call remembering it. The ICE pays a €1,800 non-repayable grant towards a project of €2,500 or more, but only if it is delivered, invoiced and paid before 31 December 2026.",
      deliverables: [
        "A CRM (GoHighLevel or HubSpot) set up with your real sales process and your contacts imported.",
        "Automation of one task that is done by hand today: onboarding a client, an appointment reminder or an alert when someone asks for a quote.",
        "A morning of training for the people who will use it every day.",
        "A quote and invoice itemised with the concepts the rules cover (Order EYH/575/2026): software, implementation consulting and training.",
        "The project paperwork ready for you to file the application, which is open until 15 February 2027. Grants are awarded in order of arrival while the budget lasts.",
        "Before signing we check that your activity is not excluded (IT and telecoms, among others) and that you did not receive the 2024 basic digitalisation grant.",
      ],
      timeline: "2 weeks. To invoice and be paid in 2026, it must be signed before 18 December.",
      proof:
        "Eventos Barcelona: its whole sales process in GoHighLevel, with client emails turning into opportunities on their own and proposals that go out in minutes.",
      links: [
        { label: "Read the Eventos Barcelona case", href: CASO_EB },
        { label: "CRM implementation", href: "/servicios/implementacion-crm-gohighlevel" },
      ],
    },
  },
  {
    slug: "recepcion-whatsapp-clinicas",
    linea: "atender",
    destacada: true,
    price: { amount: 2500, from: true },
    setup: true,
    monthly: { amount: 150, from: false },
    proofKind: "caso",
    es: {
      name: "Captación de pacientes por WhatsApp para clínicas",
      forWho:
        "Clínicas dentales, de fisioterapia y de estética de una a tres sedes, donde la misma recepción atiende el teléfono, el mostrador y el WhatsApp.",
      problem:
        "Los pacientes nuevos escriben por la tarde, por la noche o en fin de semana, y en puentes y vacaciones la respuesta tarda días. Mientras tanto piden cita en otra clínica, y nadie sabe cuántos pacientes se han ido así.",
      deliverables: [
        "Respuesta por WhatsApp en el momento, a cualquier hora, a las dudas de siempre: tratamientos, precios, horarios y cómo llegar.",
        "Recogida del nombre, el tratamiento que busca y cuándo puede venir, con la cita propuesta en vuestra agenda o la petición lista para que recepción la confirme.",
        "Paso a una persona de todo lo que no sea una duda habitual. El asistente no interpreta síntomas ni orienta sobre tratamientos.",
        "Lista diaria para recepción con las conversaciones y las peticiones de cita pendientes.",
        "Consentimiento registrado y la historia clínica fuera de la conversación: el asistente no la consulta ni la guarda.",
        "Operación mensual: revisamos las conversaciones, ajustamos las respuestas y os contamos cuántas citas ha dado el sistema y cuántas se han perdido.",
      ],
      timeline: "3 semanas",
      proof:
        "Hospital Capilar, una clínica de Madrid, en un proyecto con Growth4U: un bot de WhatsApp que contesta a cualquier hora y da la cita directamente en Koibox, su software de citas. Antes de ponerlo en marcha lo probamos con seis tipos de paciente simulados.",
      links: [
        { label: "Leer el caso de Hospital Capilar", href: CASO_HC },
        { label: "Automatización para clínicas", href: "/soluciones/clinicas" },
      ],
    },
    en: {
      name: "WhatsApp patient intake for clinics",
      forWho:
        "Dental, physiotherapy and aesthetic clinics with one to three sites, where the same front desk handles the phone, walk-ins and WhatsApp.",
      problem:
        "New patients write in the afternoon, at night or at the weekend, and over bank holidays and vacations the reply takes days. Meanwhile they book with another clinic, and nobody knows how many patients were lost that way.",
      deliverables: [
        "Instant WhatsApp replies, at any hour, to the usual questions: treatments, prices, opening hours and how to get there.",
        "The patient's name, the treatment they want and when they can come, with an appointment offered in your calendar or a request ready for the front desk to confirm.",
        "Anything beyond the usual questions goes to a person. The assistant does not interpret symptoms or advise on treatments.",
        "A daily list for the front desk with the conversations and pending appointment requests.",
        "Recorded consent, and the medical record kept out of the conversation: the assistant neither reads nor stores it.",
        "Monthly operation: we review the conversations, adjust the replies and tell you how many appointments the system booked and how many were lost.",
      ],
      timeline: "3 weeks",
      proof:
        "Hospital Capilar, a clinic in Madrid, in a project with Growth4U: a WhatsApp bot that answers at any hour and books appointments straight into Koibox, the clinic's booking software. Before it went live we tested it with six simulated kinds of patient.",
      links: [
        { label: "Read the Hospital Capilar case", href: CASO_HC },
        { label: "Automation for clinics", href: "/soluciones/clinicas" },
      ],
    },
  },
  {
    slug: "clasificador-correo-ia",
    linea: "operaciones",
    destacada: true,
    price: { amount: 4500, from: true },
    monthly: { amount: 150, from: false },
    proofKind: "caso",
    es: {
      name: "Clasificador de correo con IA en servidor propio",
      forWho:
        "Empresas que reciben clientes, proveedores y colaboradores en el mismo buzón y pasan cada petición al CRM a mano.",
      problem:
        "Las oportunidades llegan por correo mezcladas con todo lo demás y alguna se queda sin registrar en el CRM.",
      deliverables: [
        "Lectura del buzón y clasificación de cada correo con IA: cliente, proveedor, colaborador, spam u otro.",
        "Alta o actualización de la oportunidad en tu CRM, sin duplicados.",
        "Modelo de IA en un servidor propio: el correo no sale a un proveedor de IA externo y no hay coste por uso.",
        "Batería de pruebas con correos reales que se pasa antes de cada cambio.",
        "Avisos por Telegram de los errores y de los correos que la IA no sabe clasificar.",
        "Operación mensual: revisamos los correos dudosos y los errores, ampliamos la batería de pruebas y os contamos cuántas oportunidades ha creado.",
      ],
      timeline: "3-4 semanas",
      proof:
        "Eventos Barcelona: la IA en servidor propio que lee su correo creó 17 de las 50 oportunidades nuevas en 7 semanas. El flujo tiene 211 casos de prueba y una corrección medida que cambió 19 decisiones sobre 122 correos reales.",
      links: [{ label: "Leer el caso de Eventos Barcelona", href: CASO_EB }],
    },
    en: {
      name: "AI email classifier on your own server",
      forWho:
        "Companies that get clients, suppliers and partners in the same inbox and copy each request into the CRM by hand.",
      problem:
        "Opportunities arrive by email mixed in with everything else, and some never make it into the CRM.",
      deliverables: [
        "The inbox is read and every email is classified by AI: client, supplier, partner, spam or other.",
        "The opportunity is created or updated in your CRM, with no duplicates.",
        "The AI model runs on your own server: email never goes to an outside AI provider and there is no per-use cost.",
        "A test suite built from real emails that runs before every change.",
        "Telegram alerts for errors and for emails the AI cannot classify.",
        "Monthly operation: we review doubtful emails and errors, extend the test suite and tell you how many opportunities it created.",
      ],
      timeline: "3-4 weeks",
      proof:
        "Eventos Barcelona: the AI on its own server that reads its email created 17 of the 50 new opportunities in 7 weeks. The flow has 211 test cases and a measured fix that changed 19 decisions across 122 real emails.",
      links: [{ label: "Read the Eventos Barcelona case", href: CASO_EB }],
    },
  },

  {
    slug: "leads-portales-inmobiliarias",
    linea: "atender",
    price: { amount: 2500, from: true },
    setup: true,
    monthly: { amount: 150, from: false },
    proofKind: "caso",
    es: {
      name: "Respuesta en minutos a los leads de portales inmobiliarios",
      forWho:
        "Inmobiliarias de 3 a 20 agentes que reciben consultas de Idealista, Fotocasa o su web y las contestan cuando un comercial queda libre.",
      problem:
        "Quien pregunta por un piso escribe a varias agencias a la vez y queda con la que contesta primero. Si la respuesta llega al día siguiente, la visita ya es de otra.",
      deliverables: [
        "Lectura de cada aviso de Idealista, Fotocasa o del formulario de la web, y respuesta por WhatsApp en minutos, también de noche y en fin de semana.",
        "Preguntas antes de proponer la visita: presupuesto, zona, si tiene la hipoteca aprobada y si tiene que vender otra vivienda antes.",
        "Dos huecos de visita propuestos en la agenda del comercial, con recordatorio.",
        "Contacto y conversación dados de alta en vuestro CRM (GoHighLevel, HubSpot o el que uséis) y aviso al agente que lleva el inmueble.",
        "Paso a una persona cuando la conversación se sale de lo previsto: negociar el precio, valorar un inmueble o una queja.",
        "Operación mensual: revisamos las conversaciones, ajustamos las preguntas y os contamos cuántos leads se han contestado y cuántas visitas se han agendado.",
      ],
      timeline: "3 semanas",
      proof:
        "Es el sistema que montamos con Growth4U para Hospital Capilar, una clínica de Madrid: cualifica a cada contacto, le contesta por WhatsApp a cualquier hora y le da cita sin pasar por recepción. En una inmobiliaria cambian las preguntas y la cita es una visita.",
      links: [
        { label: "Leer el caso de Hospital Capilar", href: CASO_HC },
        { label: "Automatización para inmobiliarias", href: "/soluciones/inmobiliarias" },
      ],
    },
    en: {
      name: "Property portal leads answered in minutes",
      forWho:
        "Estate agencies with 3 to 20 agents that get enquiries from Idealista, Fotocasa or their website and answer them whenever an agent is free.",
      problem:
        "Someone asking about a flat writes to several agencies at once and books with whoever answers first. If the reply comes the next day, the viewing has gone to someone else.",
      deliverables: [
        "Every alert from Idealista, Fotocasa or your website form is read and answered on WhatsApp within minutes, nights and weekends included.",
        "Questions before a viewing is offered: budget, area, whether the mortgage is approved and whether they need to sell another home first.",
        "Two viewing slots offered from the agent's calendar, with a reminder.",
        "The contact and the conversation logged in your CRM (GoHighLevel, HubSpot or whichever you use) and an alert to the agent handling the property.",
        "Handover to a person when the conversation goes off script: price negotiation, a valuation or a complaint.",
        "Monthly operation: we review the conversations, adjust the questions and tell you how many leads were answered and how many viewings were booked.",
      ],
      timeline: "3 weeks",
      proof:
        "It is the system we built with Growth4U for Hospital Capilar, a clinic in Madrid: it qualifies every contact, answers them on WhatsApp at any hour and books the appointment without going through the front desk. In an estate agency the questions change and the appointment is a viewing.",
      links: [
        { label: "Read the Hospital Capilar case", href: CASO_HC },
        { label: "Automation for estate agencies", href: "/soluciones/inmobiliarias" },
      ],
    },
  },
  {
    slug: "outbound-linkedin-listas",
    linea: "seguimiento",
    destacada: true,
    price: { amount: 2500, from: true },
    setup: true,
    monthly: { amount: 600, from: true },
    proofKind: "caso",
    es: {
      name: "Outbound en LinkedIn con listas enriquecidas",
      forWho:
        "Empresas B2B con un cliente ideal claro que quieren abrir conversaciones con decisores todas las semanas.",
      problem:
        "La lista de prospección tiene emails que rebotan y casi ningún móvil, y las invitaciones de LinkedIn salen a mano cuando hay tiempo.",
      deliverables: [
        "Lista de empresas y decisores según tu cliente ideal.",
        "Enriquecimiento con email verificado y móvil, con el coste por contacto acertado medido.",
        "Mensajes por sector y secuencia de invitación y seguimiento desde tu cuenta de LinkedIn, con topes diarios.",
        "Aceptaciones y respuestas volcadas en tu CRM.",
        "Informe mensual de invitaciones, aceptación y conversaciones.",
      ],
      timeline: "A fijar en la consultoría gratuita",
      proof:
        "Eventos Barcelona: 1.298 invitaciones, 477 aceptadas (37 %) y 62 conversaciones. Growth4U: los contactos con móvil pasaron del 9 % al 26 % en un día, a unos 0,17 $ por contacto, y 144 de 167 emails salieron válidos.",
      links: [
        { label: "Leer el caso de Eventos Barcelona", href: CASO_EB },
        { label: "Servicio de outbound en LinkedIn", href: "/servicios/outbound-linkedin" },
      ],
    },
    en: {
      name: "LinkedIn outbound with enriched lists",
      forWho:
        "B2B companies with a clear ideal customer that want to open conversations with decision-makers every week.",
      problem:
        "The prospect list is full of bouncing emails and almost no mobile numbers, and LinkedIn invitations go out by hand whenever someone has time.",
      deliverables: [
        "A list of companies and decision-makers that match your ideal customer.",
        "Enrichment with a verified email and mobile number, with the cost per valid contact measured.",
        "Messages by industry and an invitation and follow-up sequence from your LinkedIn account, with daily caps.",
        "Acceptances and replies logged in your CRM.",
        "A monthly report on invitations, acceptance and conversations.",
      ],
      timeline: "Agreed in the free consultation",
      proof:
        "Eventos Barcelona: 1,298 invitations, 477 accepted (37%) and 62 conversations. Growth4U: contacts with a mobile number went from 9% to 26% in one day, at about $0.17 per contact, and 144 of 167 emails came back valid.",
      links: [
        { label: "Read the Eventos Barcelona case", href: CASO_EB },
        { label: "LinkedIn outbound service", href: "/servicios/outbound-linkedin" },
      ],
    },
  },
  {
    slug: "radar-contenido",
    linea: "seguimiento",
    price: { amount: 3100, from: false },
    monthly: { amount: 190, from: false },
    proofKind: "propio",
    es: {
      name: "Radar de contenido para una marca",
      forWho:
        "Agencias de marketing (un radar por marca), direcciones de marketing y consultoras que publican cada semana en LinkedIn o en su blog.",
      problem:
        "Cada semana alguien tiene que leer el sector, decidir de qué hablar y empezar el post desde cero.",
      deliverables: [
        "Informe semanal con las noticias, empresas y herramientas del sector que importan a la marca.",
        "Borradores de post y briefs de artículo a partir de esas noticias.",
        "Seguimiento de los competidores que nos indiques.",
        "Resumen por Telegram o correo; el radar aprende de las respuestas del equipo y deja de traer lo que se descarta.",
        "Informe publicado en una página privada con acceso por enlace.",
      ],
      timeline: "3-4 semanas",
      proof:
        "Es el radar que usamos en Rianex: cada lunes nos llega el informe con borradores y lo vamos ajustando con nuestras respuestas.",
      links: [],
    },
    en: {
      name: "Content radar for a brand",
      forWho:
        "Marketing agencies (one radar per brand), in-house marketing teams and consultancies that publish every week on LinkedIn or their blog.",
      problem:
        "Every week someone has to read up on the industry, decide what to talk about and start the post from a blank page.",
      deliverables: [
        "A weekly report with the industry news, companies and tools that matter to the brand.",
        "Post drafts and article briefs based on that news.",
        "Tracking of the competitors you point us to.",
        "A summary by Telegram or email; the radar learns from the team's replies and stops bringing what gets discarded.",
        "The report published on a private page with link access.",
      ],
      timeline: "3-4 weeks",
      proof:
        "It is the radar we use at Rianex: every Monday we get the report with drafts and keep tuning it with our replies.",
      links: [],
    },
  },
  {
    slug: "senales-compra-empresas",
    linea: "seguimiento",
    price: { amount: 3500, from: true },
    monthly: { amount: 290, from: false },
    proofKind: "propio",
    es: {
      name: "Señales de compra de empresas",
      forWho:
        "Pymes B2B que venden a empresas españolas: software, consultoría o servicios industriales.",
      problem:
        "Las empresas que acaban de constituirse, ampliar capital, ganar un contrato o abrir vacantes son las que compran, y nadie las vigila a diario.",
      deliverables: [
        "Recogida diaria de señales del BORME, la Plataforma de Contratación del Sector Público, noticias y LinkedIn.",
        "Puntuación de cada señal con IA según tu cliente ideal.",
        "Empresa, decisor y datos de contacto de las señales que superan el corte.",
        "Mensajes redactados y secuencia de LinkedIn y correo con topes diarios, con panel para pausar o vetar cualquier envío.",
        "Aviso aparte de las licitaciones que encajan, para preparar la oferta.",
        "Operación mensual: vigilamos las fuentes, afinamos la puntuación con lo que descartáis y os contamos cuántas señales han acabado en conversación.",
      ],
      timeline: "3-4 semanas",
      proof:
        "Es el sistema con el que buscamos clientes en Rianex: de lunes a viernes, a primera hora, nos manda por Telegram las señales del día.",
      links: [],
    },
    en: {
      name: "Company buying signals",
      forWho:
        "B2B SMEs that sell to Spanish companies: software, consulting or industrial services.",
      problem:
        "Companies that have just been incorporated, raised capital, won a contract or opened vacancies are the ones that buy, and nobody watches for them every day.",
      deliverables: [
        "Daily collection of signals from BORME (the Spanish companies register), the public procurement platform, news and LinkedIn.",
        "Each signal scored by AI against your ideal customer.",
        "Company, decision-maker and contact details for the signals above the cut-off.",
        "Drafted messages and a LinkedIn and email sequence with daily caps, with a panel to pause or veto any send.",
        "A separate alert for matching public tenders, so you can prepare the bid.",
        "Monthly operation: we watch the sources, tune the scoring with what you discard and tell you how many signals turned into a conversation.",
      ],
      timeline: "3-4 weeks",
      proof:
        "It is the system we use to find clients at Rianex: every weekday morning it sends us the day's signals by Telegram.",
      links: [],
    },
  },

  {
    slug: "app-interna-hoja-de-calculo",
    linea: "operaciones",
    price: { amount: 6000, from: true },
    monthly: { amount: 200, from: false },
    proofKind: "fundador",
    es: {
      name: "App interna que sustituye una hoja de cálculo",
      forWho:
        "Empresas que llevan producción, comisiones, pedidos o turnos en una hoja de cálculo que comparten varias personas.",
      problem:
        "La hoja crece, alguien rompe una fórmula, nadie sabe quién cambió qué y el cierre de mes depende de una sola persona.",
      deliverables: [
        "Aplicación web con usuarios y permisos por rol.",
        "Las reglas de cálculo de la hoja pasadas a código y probadas con tus datos.",
        "Historial de cambios: quién tocó qué y cuándo.",
        "Migración de los datos actuales y exportación a Excel.",
        "Alojamiento y mantenimiento con la cuota mensual.",
      ],
      timeline: "2-4 semanas",
      proof:
        "Detrás hay un ingeniero industrial que coordina la migración del ERP de la cadena de suministro de Nissan, con cuadros de mando para responsables en varios países.",
      links: [{ label: "Quién está detrás", href: "/sobre-mi" }],
    },
    en: {
      name: "Internal app to replace a spreadsheet",
      forWho:
        "Companies that run production, commissions, orders or shifts on a spreadsheet shared by several people.",
      problem:
        "The spreadsheet grows, someone breaks a formula, nobody knows who changed what and the month-end close depends on one person.",
      deliverables: [
        "A web app with users and role-based permissions.",
        "The spreadsheet's calculation rules turned into code and tested with your data.",
        "A change log: who changed what, and when.",
        "Migration of your current data and export to Excel.",
        "Hosting and maintenance covered by the monthly fee.",
      ],
      timeline: "2-4 weeks",
      proof:
        "Behind it is an industrial engineer who coordinates the ERP migration in Nissan's supply chain, with dashboards for managers in several countries.",
      links: [{ label: "Who is behind it", href: "/sobre-mi" }],
    },
  },

  {
    slug: "auditoria-agentes-ia",
    linea: "responsable",
    destacada: true,
    price: { amount: 2000, from: true },
    proofKind: "caso",
    es: {
      name: "Auditoría técnica de un sistema de agentes de IA",
      forWho:
        "Empresas y agencias que tienen agentes de IA en producción, o a punto de estarlo, y van a sumar clientes o usuarios.",
      problem:
        "Un sistema de agentes que aguanta con tres clientes puede romperse, exponer datos o disparar el coste con treinta, y nadie de fuera lo ha revisado.",
      deliverables: [
        "Revisión del código, la base de datos y el servidor en producción.",
        "Informe de hallazgos ordenados por gravedad: críticos, altos y medios.",
        "Medición del coste de los modelos y de dónde se va el gasto.",
        "Arquitectura de destino y plan de corrección por fases, con horas estimadas.",
        "Presupuesto cerrado para la corrección, si quieres que la hagamos nosotros.",
      ],
      timeline: "2 semanas",
      proof:
        "Tribeca Media: auditoría técnica de 16 horas con 3 hallazgos críticos, 9 altos y 6 medios, y un plan de corrección a precio cerrado.",
      links: [{ label: "Leer el caso de Tribeca Media", href: CASO_TRIBECA }],
    },
    en: {
      name: "Technical audit of an AI agent system",
      forWho:
        "Companies and agencies with AI agents in production, or about to be, that are going to add clients or users.",
      problem:
        "An agent system that holds up with three clients can break, expose data or blow up its costs with thirty, and nobody from outside has reviewed it.",
      deliverables: [
        "Review of the code, the database and the production server.",
        "A findings report ranked by severity: critical, high and medium.",
        "Measurement of model costs and where the spend goes.",
        "A target architecture and a phased fix plan with estimated hours.",
        "A fixed quote for the fixes, if you want us to do them.",
      ],
      timeline: "2 weeks",
      proof:
        "Tribeca Media: a 16-hour technical audit with 3 critical, 9 high and 6 medium findings, and a fixed-price fix plan.",
      links: [{ label: "Read the Tribeca Media case", href: CASO_TRIBECA }],
    },
  },
  {
    slug: "auditoria-gasto-ia",
    linea: "responsable",
    price: { amount: 1500, from: true },
    proofKind: "caso",
    es: {
      name: "Auditoría del gasto en IA",
      forWho:
        "Empresas cuya factura de OpenAI, Anthropic u otro proveedor de modelos crece cada mes sin que nadie sepa qué parte está justificada.",
      problem:
        "La factura de IA sube con el uso y nadie sabe qué llamadas la pagan, qué cliente la consume ni qué tareas podrían ir a un modelo más barato o sin IA.",
      deliverables: [
        "Registro de las llamadas a los modelos: cuántas, a qué modelo y para qué tarea.",
        "Reparto del gasto por cliente, tarea y modelo.",
        "Lista de tareas que pueden pasar a un modelo más barato, a reglas en código o a proceso por lotes.",
        "Plan de ahorro con el impacto estimado de cada cambio.",
      ],
      timeline: "1-2 semanas",
      proof:
        "Tribeca Media: el 64 % de las llamadas iba al modelo caro y el 73 % de los tokens se consumía sin cliente asignado.",
      links: [
        { label: "Leer el caso de Tribeca Media", href: CASO_TRIBECA },
        { label: "Cómo trabajamos la IA selectiva", href: "/servicios/ia-selectiva" },
      ],
    },
    en: {
      name: "AI spend audit",
      forWho:
        "Companies whose OpenAI, Anthropic or other model provider bill grows every month without anyone knowing which part is justified.",
      problem:
        "The AI bill rises with usage and nobody knows which calls drive it, which client consumes it or which tasks could go to a cheaper model or need no AI at all.",
      deliverables: [
        "A log of model calls: how many, to which model and for which task.",
        "Spend broken down by client, task and model.",
        "A list of tasks that can move to a cheaper model, to rules in code or to batch processing.",
        "A savings plan with the estimated impact of each change.",
      ],
      timeline: "1-2 weeks",
      proof:
        "Tribeca Media: 64% of calls went to the expensive model and 73% of tokens were used with no client assigned.",
      links: [
        { label: "Read the Tribeca Media case", href: CASO_TRIBECA },
        { label: "How we approach selective AI", href: "/servicios/ia-selectiva" },
      ],
    },
  },
  {
    slug: "revision-independiente-ia",
    linea: "responsable",
    price: { amount: 1500, from: true },
    proofKind: "caso",
    es: {
      name: "Revisión independiente de un desarrollo con IA",
      forWho:
        "Empresas que han encargado un desarrollo con IA a otro proveedor o a su equipo interno y quieren una segunda opinión antes de darlo por bueno.",
      problem:
        "Quien construye el sistema es quien dice que está terminado, y dirección no tiene forma de comprobarlo.",
      deliverables: [
        "Comprobación en el código y en el servidor de lo que se ha dado por hecho.",
        "Lista de puntos abiertos, cada uno con su responsable.",
        "Resumen para dirección: qué está bien, qué falta y qué riesgo tiene cada punto.",
        "Calendario propuesto para cerrar lo pendiente.",
      ],
      timeline: "1-2 semanas",
      proof:
        "Tribeca Media: revisamos de forma independiente el trabajo de su equipo y dejamos 9 puntos abiertos, cada uno con su responsable.",
      links: [{ label: "Leer el caso de Tribeca Media", href: CASO_TRIBECA }],
    },
    en: {
      name: "Independent review of an AI build",
      forWho:
        "Companies that have commissioned an AI build from another provider or their in-house team and want a second opinion before signing it off.",
      problem:
        "The people who build the system are the ones who say it is finished, and management has no way to check.",
      deliverables: [
        "Verification in the code and on the server of what has been reported as done.",
        "A list of open items, each with an owner.",
        "A summary for management: what is fine, what is missing and the risk of each item.",
        "A proposed schedule to close what is pending.",
      ],
      timeline: "1-2 weeks",
      proof:
        "Tribeca Media: we independently reviewed their team's work and left 9 open items, each with an owner.",
      links: [{ label: "Read the Tribeca Media case", href: CASO_TRIBECA }],
    },
  },
];

export const OFERTA_SLUGS = OFERTAS.map((o) => o.slug);

export function ofertasDeLinea(linea: LineaId) {
  const de = OFERTAS.filter((o) => o.linea === linea);
  return [...de.filter((o) => o.destacada), ...de.filter((o) => !o.destacada)];
}

/** 2000 -> "2.000 €" / "€2,000". A mano: Intl en es-ES no agrupa los miles de 4 cifras. */
export function eur(amount: number, lang: Lang): string {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "es" ? "." : ",");
  return lang === "es" ? `${grouped} €` : `€${grouped}`;
}

const T = {
  es: { from: "desde", vat: "+ IVA", month: "/mes", setup: "Implantación", operation: "operación" },
  en: { from: "from", vat: "+ VAT", month: "/month", setup: "Implementation", operation: "operation" },
} as const;

/**
 * Rotulo del precio principal: "Implantación" si despues hay operacion
 * mensual (service as software, dic-2026) o "Proyecto" si es un trabajo
 * cerrado sin cuota, como las auditorias.
 */
export function rotuloPrecio(o: Oferta, lang: Lang): string {
  if (o.setup || o.monthly) return T[lang].setup;
  return lang === "es" ? "Proyecto" : "Project";
}

/** "desde 2.000 € + IVA" / "from €2,000 + VAT" */
export function precioProyecto(o: Oferta, lang: Lang): string {
  const t = T[lang];
  return `${o.price.from ? `${t.from} ` : ""}${eur(o.price.amount, lang)} ${t.vat}`;
}

/** "150 €/mes + IVA", "desde 600 €/mes + IVA"; null si no hay cuota. */
export function precioCuota(o: Oferta, lang: Lang): string | null {
  if (!o.monthly) return null;
  const t = T[lang];
  return `${o.monthly.from ? `${t.from} ` : ""}${eur(o.monthly.amount, lang)}${t.month} ${t.vat}`;
}

/** Precio en una linea, para llms.txt y textos cortos. */
export function precioTexto(o: Oferta, lang: Lang): string {
  const t = T[lang];
  const cuota = precioCuota(o, lang);
  const proyecto = `${o.setup || cuota ? `${t.setup.toLowerCase()} ` : ""}${precioProyecto(o, lang)}`;
  return cuota ? `${proyecto} ${lang === "es" ? "y" : "and"} ${t.operation} ${cuota}` : proyecto;
}
