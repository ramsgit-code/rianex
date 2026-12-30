// Productos de agentes de Rianex (21-dic-2026, idea de Ramiro): la línea
// «Agentes de IA» empaquetada por nombre —Rianex Growth, Rianex Legal…— para
// que un sector se reconozca en un producto y vea qué lleva dentro. No son
// servicios nuevos: cada pieza de cada producto es un servicio ya publicado
// en /servicios, y el enlace lleva a su ficha. No inventar piezas que no
// tengan ficha, ni precios distintos de los publicados.
// En castellano y en inglés desde el 21-dic (los hrefs se guardan en ES y
// la vista los localiza con localizePath).

export type PiezaAgente = { nombre: string; texto: string; href: string };

export type ProductoAgente = {
  slug: string;
  nombre: string;
  /** A quién está pensado: sector o área. */
  para: string;
  /** Una frase: qué hace el agente por la empresa. */
  resumen: string;
  /** Qué resuelve, contado en una línea para la tarjeta. */
  tagline: string;
  piezas: PiezaAgente[];
  /** Caso publicado que respalda el producto, si existe. */
  caso?: { texto: string; href: string };
};

export const AGENTES_PATH = "/agentes-ia";

export const PRODUCTOS_AGENTES: ProductoAgente[] = [
  {
    slug: "growth",
    nombre: "Rianex Growth",
    para: "Equipos comerciales B2B",
    tagline: "Capta, cualifica y hace el seguimiento de cada oportunidad.",
    resumen:
      "El agente comercial: busca empresas que encajan, les escribe por email y LinkedIn con los datos verificados, cualifica a quien contesta y deja cada oportunidad en el CRM con su siguiente paso. Nadie se queda sin seguimiento. Hacerlo con una persona cuesta el sueldo de un comercial, unos 2.000 € al mes.",
    piezas: [
      { nombre: "Prospección autónoma y Go to Market B2B", texto: "Listas de empresas con el decisor, su email y su móvil verificados, y la campaña saliendo sola.", href: "/servicios/outbound-b2b" },
      { nombre: "Outbound en LinkedIn", texto: "Invitaciones y mensajes medidos, con cada aceptación convertida en una tarea comercial.", href: "/servicios/outbound-linkedin" },
      { nombre: "Cold calling con datos verificados", texto: "Teléfonos comprobados y una lista para llamar solo a quien ya ha mostrado interés.", href: "/servicios/cold-calling" },
      { nombre: "Embudo de captación", texto: "Del anuncio o el formulario al CRM, con cada lead puntuado y contestado en minutos.", href: "/servicios/embudo-de-captacion" },
      { nombre: "Generador de propuestas", texto: "La propuesta sale el mismo día de la llamada, con vuestra plantilla.", href: "/servicios/generador-de-propuestas" },
    ],
    caso: { texto: "En Kintai, con Growth4U, los contactos con móvil pasaron del 9 % al 26 % en un día.", href: "/casos-de-exito/kintai" },
  },
  {
    slug: "ops",
    nombre: "Rianex Ops",
    para: "Operaciones y administración",
    tagline: "Lee el correo, carga los pedidos y saca el papeleo.",
    resumen:
      "El agente de operaciones: lee lo que llega por correo y WhatsApp, clasifica, carga pedidos y datos en el ERP o el CRM, prepara los documentos que se hacen siempre igual y deja para una persona solo lo que no cuadra. Hacerlo con una persona cuesta el sueldo de un administrativo, unos 1.800 € al mes.",
    piezas: [
      { nombre: "Automatización de procesos con IA", texto: "Pedidos, albaranes y correos leídos y cargados solos, con revisión humana donde haga falta.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "Software de operaciones a medida", texto: "La hoja de cálculo crítica convertida en una aplicación con permisos, historial y avisos.", href: "/servicios/desarrollo-software-a-medida" },
      { nombre: "Implantación de CRM", texto: "Cada cliente con su historial y su siguiente paso en un solo sitio.", href: "/servicios/implementacion-crm-gohighlevel" },
      { nombre: "IA selectiva", texto: "Si ya tienes IA en marcha: medimos qué hace cada tarea y pasamos a reglas lo que no la necesita.", href: "/servicios/ia-selectiva" },
    ],
    caso: { texto: "En Eventos Barcelona, la IA sacó sola 17 oportunidades del correo en 7 semanas.", href: "/casos-de-exito/eventos-barcelona" },
  },
  {
    slug: "care",
    nombre: "Rianex Care",
    para: "Clínicas y centros de salud",
    tagline: "Atiende por WhatsApp, da la cita y envía el recordatorio.",
    resumen:
      "El agente de recepción: contesta por WhatsApp a cualquier hora, cualifica al paciente, le da la cita en vuestro programa, manda el recordatorio y recupera a quien se quedó a medias. La recepción deja de ser un cuello de botella. Hacerlo con una persona cuesta el sueldo de una recepcionista, unos 1.500 € al mes, y solo en su horario.",
    piezas: [
      { nombre: "Agentes de IA para WhatsApp", texto: "Respuesta en segundos, a cualquier hora, con la conversación entera guardada.", href: "/servicios/agente-ia-whatsapp" },
      { nombre: "Automatización para clínicas", texto: "Cualificación, cita en vuestro software y recordatorios que bajan las ausencias.", href: "/soluciones/clinicas" },
      { nombre: "Embudo de captación", texto: "Los leads de los anuncios contestados y puntuados antes de que se enfríen.", href: "/servicios/embudo-de-captacion" },
    ],
    caso: { texto: "En Hospital Capilar, con Growth4U, el paciente salía con la cita puesta 24/7.", href: "/casos-de-exito/hospital-capilar" },
  },
  {
    slug: "industry",
    nombre: "Rianex Industry",
    para: "Industria y logística",
    tagline: "Pedidos, calidad y trazabilidad sin teclear dos veces.",
    resumen:
      "El agente de planta y oficina técnica: lee los pedidos y albaranes que llegan, los cruza con el ERP, convierte los registros de calidad en una aplicación con historial y prepara la documentación que piden los clientes grandes.",
    piezas: [
      { nombre: "Software de operaciones y ERP a medida", texto: "Calidad, trazabilidad y partes de planta en una aplicación, no en papel ni en un Excel.", href: "/soluciones/industria-logistica" },
      { nombre: "Automatización de procesos con IA", texto: "Los documentos que entran y salen de la oficina, leídos y preparados solos.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "Control con cámaras e IA", texto: "Un modelo de visión cuenta lo que pasa delante de la cámara y lo cruza con el sistema.", href: "/servicios/control-con-camaras-ia" },
    ],
  },
  {
    slug: "resto",
    nombre: "Rianex Resto",
    para: "Restaurantes y hostelería",
    tagline: "Reservas solas y la caja cuadrada con las cámaras.",
    resumen:
      "El agente de sala: coge las reservas por WhatsApp y teléfono, confirma, recuerda y gestiona los cambios sin interrumpir el servicio; y con las cámaras, compara lo que se sirve con lo que pasa por el TPV.",
    piezas: [
      { nombre: "Agentes de IA para WhatsApp", texto: "Mesa pedida, mesa confirmada, con recordatorio y lista de espera.", href: "/servicios/agente-ia-whatsapp" },
      { nombre: "Control con cámaras e IA", texto: "Lo servido en barra frente a lo cobrado en el TPV, sin revisar horas de vídeo.", href: "/camaras-con-ia-para-restaurantes" },
      { nombre: "Automatización para negocios con cita", texto: "El mismo sistema de citas y recordatorios, para cualquier negocio con agenda.", href: "/soluciones/negocios-con-cita" },
    ],
  },
  {
    slug: "legal",
    nombre: "Rianex Legal",
    para: "Despachos, asesorías y gestorías",
    tagline: "El correo ordenado, los plazos vigilados y los escritos de base hechos.",
    resumen:
      "El agente del despacho: clasifica el correo por cliente y asunto, abre la tarea con su plazo, prepara los documentos que se hacen siempre igual y contesta las preguntas de trámite para que el equipo trabaje en lo que factura.",
    piezas: [
      { nombre: "Automatización de procesos con IA", texto: "Cada correo clasificado, con su tarea y su plazo abiertos en el sistema.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "Implantación de CRM", texto: "Clientes y expedientes con su historial, sin depender de la memoria de nadie.", href: "/servicios/implementacion-crm-gohighlevel" },
      { nombre: "Kit IA para empresas", texto: "Claude o ChatGPT con cuentas de empresa y un asistente con vuestros modelos de escrito.", href: "/servicios/kit-ia" },
      { nombre: "Formación en IA por perfiles", texto: "Cada perfil del despacho aprende lo que va a usar, con vuestros casos.", href: "/servicios/formacion-ia-empresas" },
      { nombre: "Automatización para gestorías y asesorías", texto: "La documentación de cada trimestre, reclamada, leída y archivada por cliente.", href: "/soluciones/asesorias-gestorias" },
    ],
    caso: { texto: "En Monzo, con Growth4U, validamos 535 móviles de despachos en una sesión para su SDR.", href: "/casos-de-exito/monzo" },
  },
];

const PRODUCTOS_AGENTES_EN: ProductoAgente[] = [
  {
    slug: "growth",
    nombre: "Rianex Growth",
    para: "B2B sales teams",
    tagline: "Finds, qualifies and follows up every opportunity.",
    resumen:
      "The sales agent: it finds companies that fit, writes to them by email and LinkedIn with verified data, qualifies whoever replies and leaves every opportunity in the CRM with its next step. No one slips through without follow-up. Doing it with a person costs a sales rep's salary, about €2,000 a month.",
    piezas: [
      { nombre: "Autonomous prospecting and B2B go-to-market", texto: "Company lists with the decision-maker, their email and their mobile verified, and the campaign running on its own.", href: "/servicios/outbound-b2b" },
      { nombre: "LinkedIn outbound", texto: "Measured invitations and messages, with every acceptance turned into a sales task.", href: "/servicios/outbound-linkedin" },
      { nombre: "Cold calling with verified data", texto: "Checked phone numbers and a list to call only those who have already shown interest.", href: "/servicios/cold-calling" },
      { nombre: "Lead funnel", texto: "From the ad or the form to the CRM, with every lead scored and answered in minutes.", href: "/servicios/embudo-de-captacion" },
      { nombre: "Proposal generator", texto: "The proposal goes out the same day as the call, on your template.", href: "/servicios/generador-de-propuestas" },
    ],
    caso: { texto: "At Kintai, with Growth4U, contacts with a mobile went from 9% to 26% in one day.", href: "/casos-de-exito/kintai" },
  },
  {
    slug: "ops",
    nombre: "Rianex Ops",
    para: "Operations and admin",
    tagline: "Reads the email, loads the orders and does the paperwork.",
    resumen:
      "The operations agent: it reads what arrives by email and WhatsApp, classifies it, loads orders and data into the ERP or CRM, prepares the documents that are always the same and leaves for a person only what does not add up. Doing it with a person costs an admin clerk's salary, about €1,800 a month.",
    piezas: [
      { nombre: "Process automation with AI", texto: "Orders, delivery notes and emails read and loaded on their own, with human review where it matters.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "Custom operations software", texto: "The critical spreadsheet turned into an application with permissions, history and alerts.", href: "/servicios/desarrollo-software-a-medida" },
      { nombre: "CRM implementation", texto: "Every client with their history and their next step in one place.", href: "/servicios/implementacion-crm-gohighlevel" },
      { nombre: "Selective AI", texto: "If you already run AI: we measure what each task does and turn into rules what does not need a model.", href: "/servicios/ia-selectiva" },
    ],
    caso: { texto: "At Eventos Barcelona, the AI pulled 17 opportunities out of the inbox on its own in 7 weeks.", href: "/casos-de-exito/eventos-barcelona" },
  },
  {
    slug: "care",
    nombre: "Rianex Care",
    para: "Clinics and health centres",
    tagline: "Answers on WhatsApp, books the appointment and sends the reminder.",
    resumen:
      "The reception agent: it answers on WhatsApp at any hour, qualifies the patient, books the appointment in your software, sends the reminder and recovers whoever dropped off halfway. Reception stops being a bottleneck. Doing it with a person costs a receptionist's salary, about €1,500 a month, and only during their shift.",
    piezas: [
      { nombre: "AI agents for WhatsApp", texto: "Replies in seconds, at any hour, with the whole conversation on record.", href: "/servicios/agente-ia-whatsapp" },
      { nombre: "Automation for clinics", texto: "Qualification, the appointment in your software and reminders that cut no-shows.", href: "/soluciones/clinicas" },
      { nombre: "Lead funnel", texto: "Ad leads answered and scored before they go cold.", href: "/servicios/embudo-de-captacion" },
    ],
    caso: { texto: "At Hospital Capilar, with Growth4U, the patient left with the appointment booked, 24/7.", href: "/casos-de-exito/hospital-capilar" },
  },
  {
    slug: "industry",
    nombre: "Rianex Industry",
    para: "Industry and logistics",
    tagline: "Orders, quality and traceability without typing anything twice.",
    resumen:
      "The plant-and-office agent: it reads incoming orders and delivery notes, matches them against the ERP, turns quality records into an application with history and prepares the documentation large customers ask for.",
    piezas: [
      { nombre: "Custom operations software and ERP", texto: "Quality, traceability and shift reports in an application, not on paper or in a spreadsheet.", href: "/soluciones/industria-logistica" },
      { nombre: "Process automation with AI", texto: "The documents going in and out of the office, read and prepared on their own.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "Monitoring with cameras and AI", texto: "A vision model counts what happens in front of the camera and matches it against the system.", href: "/servicios/control-con-camaras-ia" },
    ],
  },
  {
    slug: "resto",
    nombre: "Rianex Resto",
    para: "Restaurants and hospitality",
    tagline: "Bookings handled alone and the till squared with the cameras.",
    resumen:
      "The front-of-house agent: it takes bookings by WhatsApp and phone, confirms, reminds and handles changes without interrupting service; and with the cameras, it compares what is served with what goes through the till.",
    piezas: [
      { nombre: "AI agents for WhatsApp", texto: "Table requested, table confirmed, with a reminder and a waiting list.", href: "/servicios/agente-ia-whatsapp" },
      { nombre: "Monitoring with cameras and AI", texto: "What is served at the bar against what is charged at the till, without watching hours of footage.", href: "/servicios/control-con-camaras-ia" },
      { nombre: "Automation for appointment businesses", texto: "The same booking-and-reminder system, for any business that runs on a diary.", href: "/soluciones/negocios-con-cita" },
    ],
  },
  {
    slug: "legal",
    nombre: "Rianex Legal",
    para: "Law firms, accounting and tax advisory firms",
    tagline: "The inbox sorted, deadlines watched and the standard drafts done.",
    resumen:
      "The firm's agent: it classifies the email by client and matter, opens the task with its deadline, prepares the documents that are always the same and answers routine questions so the team works on what bills.",
    piezas: [
      { nombre: "Process automation with AI", texto: "Every email classified, with its task and its deadline opened in the system.", href: "/servicios/automatizacion-procesos-ia" },
      { nombre: "CRM implementation", texto: "Clients and files with their history, without depending on anyone's memory.", href: "/servicios/implementacion-crm-gohighlevel" },
      { nombre: "AI Kit for companies", texto: "Claude or ChatGPT on company accounts and an assistant trained on your draft templates.", href: "/servicios/kit-ia" },
      { nombre: "AI training by role", texto: "Each role in the firm learns what it will actually use, on your own cases.", href: "/servicios/formacion-ia-empresas" },
      { nombre: "Automation for accounting and advisory firms", texto: "Each quarter's documents chased, read and filed by client.", href: "/soluciones/asesorias-gestorias" },
    ],
    caso: { texto: "At Monzo, with Growth4U, we validated 535 accountancy-firm mobiles in one session for its SDR.", href: "/casos-de-exito/monzo" },
  },
];

/** Los productos por idioma. Los hrefs se guardan en ES; la vista los localiza. */
export const PRODUCTOS_POR_IDIOMA = { es: PRODUCTOS_AGENTES, en: PRODUCTOS_AGENTES_EN } as const;

export const AGENTE_SLUGS = PRODUCTOS_AGENTES.map((p) => p.slug);

export function getProductoAgente(slug: string) {
  return PRODUCTOS_AGENTES.find((p) => p.slug === slug) ?? null;
}
