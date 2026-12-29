import type { Lang } from "@/lib/i18n";
import type { CaseClient } from "@/lib/servicios";

// Contenido de las paginas por sector (/soluciones/<slug>).
//
// Misma regla que servicios.ts: nada de cifras ni clientes que no esten ya
// publicados. Clinicas sale del articulo de clinicas y del caso de Hospital
// Capilar; eventos, del caso y del articulo de Eventos Barcelona; agencias de
// marketing, de los casos de Tribeca Media y Growth4U. Academias
// no tiene caso ni articulo propio todavia, asi que describe el metodo sin
// prometer resultados.
//
// Inmobiliarias y negocios con cita previa tampoco tienen caso: salen de las
// landings de nichos.ts y de la ficha del agente de WhatsApp en servicios.ts
// (plazo, precio y preguntas), sin cifras de resultado ni caseClient.
//
// Industria y logistica (25-nov-2026): sin caso ni caseClient. La unica prueba
// es la trayectoria del fundador (Nissan, Michelin, UCAV) tal y como la fija
// POSICIONAMIENTO; Nissan y Michelin no son clientes y asi se dice.
//
// 16-dic-2026: las dos paginas que mas pesan en el posicionamiento cambian de
// enfoque sin cambiar de URL. Agencias pasa de «automatizamos tu agencia» a
// «somos tu equipo de IA» (trabajo 04: auditar, construir y operar), con las
// cifras de Tribeca Media y Growth4U. Industria pasa de «automatizacion con
// IA» a software de operaciones y ERP a medida por modulos, y dice a las
// claras que todavia no hay caso de cliente industrial. Nissan, sin cifras.

type Item = { title: string; desc: string };
type Faq = { q: string; a: string };

/**
 * Ejemplo resuelto con datos inventados (radar del 14-dic-2026, idea de
 * Javadex): el lector se reconoce en una tabla o en una conversación antes de
 * leer qué es un agente. Siempre marcado como ejemplo: no es de ningún cliente.
 */
export type SectorEjemplo = {
  title: string;
  /** Rótulo del ejemplo, p. ej. «Informe de noviembre · cliente de ejemplo». */
  label: string;
  /** Tabla: cabecera y filas. */
  head?: string[];
  rows?: string[][];
  /** Conversación o secuencia: hora y qué pasa. */
  steps?: { when: string; text: string }[];
  /** Lo que sale al final (el comentario redactado, la petición lista…). */
  outcome: { label: string; text: string };
  note: string;
};

/** Cifras ya publicadas en la ficha de un caso, enlazadas a ella. Nunca nuevas. */
export type SectorPruebas = {
  title: string;
  items: { metric: string; label: string; client: string; href: string }[];
};

/** Como se empieza: pasos con el plazo y el precio que la web ya publica. */
export type SectorPasos = {
  title: string;
  lead?: string;
  items: { title: string; desc: string; meta: string }[];
};

/** De donde viene el metodo cuando no hay caso de cliente; la nota lo dice. */
export type SectorOrigen = {
  title: string;
  items: Item[];
  note: string;
};

export type SectorDetalle = {
  seoTitle: string;
  metaDescription: string;
  h1: string;
  answer: string;
  proofs?: SectorPruebas;
  ways?: SectorPasos;
  background?: SectorOrigen;
  painsTitle: string;
  pains: Item[];
  automationsTitle: string;
  automations: Item[];
  care?: { title: string; items: string[] };
  /**
   * Bloque para quien no compra para sí, sino para sus clientes (radar del
   * 21-dic-2026: agencias que quieren vender IA y no tienen quién la construya).
   * Sin marca blanca, reventa ni comisiones: decisión de Ramiro del 3-dic.
   */
  forClients?: { title: string; text: string; items: string[] };
  example?: SectorEjemplo;
  metricsTitle: string;
  metrics: string[];
  timeline: string;
  faqs: Faq[];
};

type Sector = {
  /** Indice del sector en content.soluciones.items. */
  index: number;
  caseClient?: CaseClient;
  services: string[];
  posts: string[];
  es: SectorDetalle;
  en: SectorDetalle;
};

export const SECTORES: Record<string, Sector> = {
  "agencias-de-marketing": {
    index: 0,
    caseClient: "Tribeca Media",
    services: ["asesoramiento-ia", "ia-selectiva", "automatizacion-procesos-ia", "desarrollo-software-a-medida", "embudo-de-captacion", "agente-ia-whatsapp"],
    posts: [
      "revisar-sistema-de-agentes-ia-antes-de-escalar",
      "coste-agente-de-ia-en-produccion",
      "agentes-de-ia-con-aprobacion-humana",
      "agente-ia-meta-ads-google-ads",
      "automatizar-reporting-agencia-marketing-ia",
      "como-crear-una-agencia-de-ia",
    ],
    es: {
      seoTitle: "IA para agencias de marketing: tu equipo de IA externo",
      metaDescription:
        "Auditamos los agentes de IA de tu agencia, construimos lo que falta y lo operamos cada mes, con el coste medido por cliente. Casos: Tribeca Media y Growth4U.",
      h1: "El equipo de IA de tu agencia de marketing",
      answer:
        "Rianex hace de equipo de IA de una agencia de marketing. Si ya tienes agentes en marcha, los auditamos: qué riesgos tienen, cuánto cuestan y qué hay que arreglar primero. Si te faltan, los construimos a precio cerrado, con una persona que aprueba cada acción sobre las cuentas de tus clientes. Después nos quedamos a operarlos: revisamos lo que hacen, medimos el coste de la IA por cliente y cada mes te contamos el resultado. Es el trabajo que hacemos hoy en Tribeca Media y en Growth4U, dos agencias con plataforma propia de agentes.",
      proofs: {
        title: "Lo que ya hemos hecho en dos agencias",
        items: [
          {
            metric: "64%",
            label: "de las llamadas a la IA iba al modelo más caro cuando auditamos su plataforma. Desde entonces cada llamada queda registrada con su coste y hay tope de gasto.",
            client: "Tribeca Media",
            href: "/casos-de-exito/tribeca-media",
          },
          {
            metric: "0",
            label: "cambios en Meta y Google Ads sin el visto bueno de una persona. El agente propone, la aprobación caduca a las 24 horas y una bajada de presupuesto se puede deshacer.",
            client: "Tribeca Media",
            href: "/casos-de-exito/tribeca-media",
          },
          {
            metric: "94",
            label: "pruebas automáticas pasa el cobro de APIs con saldo por marca, una de las cuatro piezas de su plataforma que hemos construido con su equipo técnico. Está en preproducción.",
            client: "Growth4U",
            href: "/casos-de-exito/growth4u",
          },
        ],
      },
      example: {
        title: "Así se ve el coste de la IA por cliente",
        label: "Resumen de noviembre · datos de ejemplo",
        head: ["Cliente", "Llamadas a la IA", "Coste del mes", "Tope"],
        rows: [
          ["Cliente A", "4.120", "38 €", "60 €"],
          ["Cliente B", "9.870", "112 €", "120 €"],
          ["Sin asignar", "0", "0 €", "—"],
        ],
        outcome: {
          label: "Lo que te contamos a final de mes",
          text: "«El cliente B ha llegado al 93 % de su tope porque sus informes usan el modelo más caro. Proponemos pasar los resúmenes a un modelo más barato y comprobar que el resultado es el mismo antes de cambiarlo.» Que no quede ninguna llamada sin cliente asignado es lo primero que se arregla.",
        },
        note: "Datos de ejemplo, no de un cliente.",
      },
      painsTitle: "¿En cuál de estas está tu agencia?",
      pains: [
        { title: "Agentes que nadie ha revisado", desc: "Un sistema que aguanta con tres clientes puede exponer datos o disparar el coste con treinta, y quien lo ha construido es quien dice que está bien." },
        { title: "Una factura de IA que sube", desc: "Nadie sabe qué cliente la consume, qué llamadas la pagan ni qué tareas podrían ir a un modelo más barato o resolverse sin IA." },
        { title: "Clientes que te piden IA", desc: "Quieren agentes, automatizaciones o un asistente en WhatsApp, y tu equipo es de marketing: no tiene quién lo construya ni quién lo mantenga después." },
        { title: "Un equipo técnico que no llega", desc: "Tienes plataforma y desarrolladores, pero las piezas se acumulan: integraciones, cobros, permisos, pruebas. Hace falta alguien que cierre bloques completos." },
      ],
      automationsTitle: "Qué construimos y operamos",
      automations: [
        { title: "Agente de performance con aprobación", desc: "Revisa Meta y Google Ads, detecta lo que deja de funcionar y propone pausar, bajar presupuesto o crear campañas, que nacen en pausa. Nada se ejecuta sin que una persona lo apruebe." },
        { title: "Coste de la IA por cliente", desc: "Cada llamada y cada imagen, registrada con su coste y asignada a un cliente, con tope de gasto. Sabes qué cuenta deja margen y cuál se lo come." },
        { title: "Agentes conectados al CRM", desc: "Integraciones para que los agentes lean el CRM y las reuniones de cada cliente con permisos ajustados a lo que necesitan, y no a todo." },
        { title: "Captación y respuesta a los leads", desc: "Cada lead entra en GoHighLevel con una puntuación y su seguimiento, y un agente de WhatsApp contesta y agenda. Para la agencia o para sus clientes." },
        { title: "Informes y propuestas que se hacen solos", desc: "Los datos de las plataformas y del CRM en el mismo informe cada semana, y la propuesta en web y PDF minutos después de la llamada, con la marca de la agencia." },
        { title: "Vigilancia de lo que ya funciona", desc: "Chequeos de salud con avisos, pruebas automáticas antes de cada cambio y copia de seguridad fuera del servidor, para enterarte de un fallo antes que tu cliente." },
      ],
      ways: {
        title: "Cómo empezamos",
        lead: "Si todavía no tienes nada montado, se empieza por la consultoría gratuita de 30 minutos. Si ya tienes agentes en marcha, por la auditoría.",
        items: [
          {
            title: "Auditoría de lo que tienes",
            meta: "2 semanas · desde 2.000 € + IVA",
            desc: "Revisamos el código, la base de datos y el servidor en producción, medimos el coste de los modelos y entregamos los hallazgos ordenados por gravedad, con un plan de corrección por fases.",
          },
          {
            title: "Construcción a precio cerrado",
            meta: "Por bloques · mitad al empezar, mitad a la entrega",
            desc: "Cada bloque tiene un criterio de aceptación que se puede comprobar. Lo hacemos nosotros o con tu equipo técnico, y si lo hace tu equipo revisamos su trabajo de forma independiente.",
          },
          {
            title: "Operación cada mes",
            meta: "Cuota mensual",
            desc: "Revisamos lo que hacen los agentes, corregimos los fallos y controlamos el coste, sin que nadie de la agencia tenga que vigilarlos. Cada mes te contamos el resultado contra lo que medimos al empezar.",
          },
        ],
      },
      forClients: {
        title: "Para vender IA a vuestros clientes",
        text: "Si un cliente os pide un agente, una automatización o un asistente de WhatsApp y en la agencia no hay quién lo construya, lo hacemos nosotros por proyecto. Vosotros seguís llevando la relación con el cliente; nosotros, la parte técnica: el diseño, la puesta en marcha y la operación de cada mes.",
        items: [
          "Precio cerrado por proyecto, con el alcance por escrito antes de empezar.",
          "El coste de la IA de ese cliente, medido aparte y con tope, para que sepáis qué margen os deja.",
          "Coordinados con quien lleva la cuenta en la agencia: nada se ejecuta sobre las cuentas del cliente sin el visto bueno de una persona.",
        ],
      },
      care: {
        title: "Lo que hay que tocar con cuidado",
        items: [
          "Son las cuentas de tus clientes: cada acción del agente la aprueba una persona con permiso, y la aprobación caduca si nadie la usa.",
          "Subir presupuesto nunca es automático. Bajarlo o pausar sí se propone, y se puede deshacer.",
          "Cada cliente con sus cuentas, sus límites y su coste de IA, medido por separado y con tope diario.",
          "Todo queda registrado: qué propuso el agente, quién lo aprobó y qué se ejecutó.",
        ],
      },
      metricsTitle: "Qué medimos",
      metrics: [
        "Coste de IA por cliente y por tarea, y qué parte va al modelo más caro.",
        "Acciones que proponen los agentes, y cuántas se aprueban, se rechazan o caducan.",
        "Horas al mes que el equipo deja de dedicar a revisar campañas, montar informes y preparar propuestas.",
      ],
      timeline:
        "La auditoría se entrega en 2 semanas. Un primer agente o una primera automatización suele estar en marcha en 4 a 8 semanas desde la consultoría, según cuántas cuentas y herramientas haya que conectar.",
      faqs: [
        {
          q: "¿Trabajáis con nuestro equipo técnico o en su lugar?",
          a: "De las dos formas. En Growth4U construimos piezas de su plataforma de agentes con su equipo técnico: la conexión con el CRM, el cobro de APIs con saldo, la biblioteca de documentos y la producción de vídeo. En Tribeca Media hicimos la auditoría y el plan de corrección, y cuando su equipo hizo una parte por su cuenta revisamos ese trabajo y dejamos nueve puntos abiertos, cada uno con responsable.",
        },
        {
          q: "¿La IA toca las campañas de mis clientes sin control?",
          a: "No. El agente propone y una persona con permiso aprueba cada acción. En Tribeca Media las aprobaciones caducan a las 24 horas, cada acción queda registrada, subir presupuesto nunca es automático y una bajada se puede deshacer.",
        },
        {
          q: "¿Podéis hacer la IA que nos piden nuestros clientes?",
          a: "Sí. La construimos y la operamos nosotros, coordinados con quien lleva la cuenta en tu agencia. En Growth4U, además de las piezas de su plataforma, montamos su funnel en GoHighLevel y llevamos el outbound de varios de sus clientes B2B, con listas enriquecidas y verificadas.",
        },
        {
          q: "¿Y si la auditoría dice que algo no hay que construirlo?",
          a: "Se dice. En Tribeca Media aconsejamos no montar el CRM mientras no hubiera clientes de pago, y eso ahorró un bloque de 129 horas. La auditoría da dos salidas para cada hallazgo: asumir el riesgo por escrito o corregirlo.",
        },
        {
          q: "¿Funciona con varias cuentas de clientes?",
          a: "Sí. Cada cliente con sus cuentas, sus límites y su coste: en Tribeca Media el gasto en IA se mide por cliente y tiene un tope diario.",
        },
        {
          q: "¿Con qué herramientas trabajáis?",
          a: "Meta Ads y Google Ads; GoHighLevel o HubSpot como CRM; Claude u OpenAI para los agentes, y n8n, Make o Zapier para conectar el resto. Partimos de lo que ya usáis.",
        },
      ],
    },
    en: {
      seoTitle: "AI for marketing agencies: your external AI team",
      metaDescription:
        "We audit your agency's AI agents, build what is missing and run it every month, with AI cost measured per client. Cases: Tribeca Media and Growth4U.",
      h1: "The AI team for your marketing agency",
      answer:
        "Rianex works as the AI team of a marketing agency. If you already have agents running, we audit them: what risks they carry, what they cost and what to fix first. If you are missing them, we build them at a fixed price, with a person approving every action on your clients' accounts. Then we stay to run them: we review what they do, measure AI cost per client and report the result every month. It is the work we do today at Tribeca Media and Growth4U, two agencies with their own agent platform.",
      proofs: {
        title: "What we have already done at two agencies",
        items: [
          {
            metric: "64%",
            label: "of AI calls went to the most expensive model when we audited their platform. Since then every call is logged with its cost, and there is a spending cap.",
            client: "Tribeca Media",
            href: "/casos-de-exito/tribeca-media",
          },
          {
            metric: "0",
            label: "changes in Meta and Google Ads without a person's sign-off. The agent proposes, the approval expires after 24 hours and a budget cut can be undone.",
            client: "Tribeca Media",
            href: "/casos-de-exito/tribeca-media",
          },
          {
            metric: "94",
            label: "automated tests pass on API billing against each brand's balance, one of the four pieces of their platform we have built with their technical team. It is in pre-production.",
            client: "Growth4U",
            href: "/casos-de-exito/growth4u",
          },
        ],
      },
      example: {
        title: "What AI cost per client looks like",
        label: "November summary · sample data",
        head: ["Client", "AI calls", "Cost this month", "Cap"],
        rows: [
          ["Client A", "4,120", "€38", "€60"],
          ["Client B", "9,870", "€112", "€120"],
          ["Unassigned", "0", "€0", "—"],
        ],
        outcome: {
          label: "What we tell you at the end of the month",
          text: "“Client B has reached 93% of its cap because its reports use the most expensive model. We suggest moving the summaries to a cheaper model and checking the result is the same before switching.” Making sure no call is left without a client assigned is the first thing we fix.",
        },
        note: "Sample data, not from a client.",
      },
      painsTitle: "Which of these is your agency in?",
      pains: [
        { title: "Agents nobody has reviewed", desc: "A system that holds up with three clients can expose data or blow up the bill with thirty, and whoever built it is the one saying it is fine." },
        { title: "An AI bill that keeps growing", desc: "Nobody knows which client consumes it, which calls pay for it or which tasks could go to a cheaper model or be solved without AI." },
        { title: "Clients asking you for AI", desc: "They want agents, automations or a WhatsApp assistant, and yours is a marketing team: it has nobody to build it or to maintain it afterwards." },
        { title: "A technical team that is stretched", desc: "You have a platform and developers, but the pieces pile up: integrations, billing, permissions, tests. You need someone who closes whole blocks." },
      ],
      automationsTitle: "What we build and run",
      automations: [
        { title: "Performance agent with approval", desc: "Reviews Meta and Google Ads, spots what stops working and proposes pausing, cutting budget or creating campaigns, which start paused. Nothing runs until a person approves it." },
        { title: "AI cost per client", desc: "Every call and every image, logged with its cost and assigned to a client, with a spending cap. You know which account leaves margin and which one eats it." },
        { title: "Agents connected to the CRM", desc: "Integrations so agents read each client's CRM and meetings with permissions fitted to what they need, not to everything." },
        { title: "Lead capture and replies", desc: "Every lead lands in GoHighLevel with a score and its follow-up, and a WhatsApp agent answers and books. For the agency or for its clients." },
        { title: "Reports and proposals that build themselves", desc: "Platform and CRM data in the same report every week, and the proposal as a web page and PDF minutes after the call, with the agency's branding." },
        { title: "Watching over what already works", desc: "Health checks with alerts, automated tests before every change and a backup off the server, so you hear about a failure before your client does." },
      ],
      ways: {
        title: "How we start",
        lead: "If you have nothing in place yet, we start with the free 30-minute consultation. If you already have agents running, with the audit.",
        items: [
          {
            title: "Audit of what you have",
            meta: "2 weeks · from €2,000 + VAT",
            desc: "We review the code, the database and the production server, measure what the models cost and deliver the findings ranked by severity, with a phased correction plan.",
          },
          {
            title: "Fixed-price build",
            meta: "In blocks · half upfront, half on delivery",
            desc: "Each block has an acceptance criterion that can be checked. We do it ourselves or with your technical team, and if your team does it we review their work independently.",
          },
          {
            title: "Run every month",
            meta: "Monthly fee",
            desc: "We review what the agents do, fix failures and keep the cost under control, so nobody at the agency has to watch over them. Every month we report the result against what we measured at the start.",
          },
        ],
      },
      forClients: {
        title: "To sell AI to your clients",
        text: "If a client asks you for an agent, an automation or a WhatsApp assistant and nobody at the agency can build it, we do it per project. You keep the client relationship; we handle the technical side: the design, the launch and the monthly operation.",
        items: [
          "A fixed price per project, with the scope in writing before we start.",
          "That client's AI cost, measured separately and capped, so you know what margin it leaves you.",
          "Coordinated with whoever runs the account at the agency: nothing is executed on the client's accounts without a person's sign-off.",
        ],
      },
      care: {
        title: "What needs careful handling",
        items: [
          "These are your clients' accounts: every agent action is approved by an authorised person, and the approval expires if nobody uses it.",
          "Raising budget is never automatic. Cutting it or pausing is proposed, and can be undone.",
          "Each client with its own accounts, limits and AI cost, measured separately with a daily cap.",
          "Everything is logged: what the agent proposed, who approved it and what was executed.",
        ],
      },
      metricsTitle: "What we measure",
      metrics: [
        "AI cost per client and per task, and what share goes to the most expensive model.",
        "Actions the agents propose, and how many are approved, rejected or expire.",
        "Hours a month the team stops spending on reviewing campaigns, building reports and preparing proposals.",
      ],
      timeline:
        "The audit is delivered in 2 weeks. A first agent or automation is usually running 4 to 8 weeks after the consultation, depending on how many accounts and tools need connecting.",
      faqs: [
        {
          q: "Do you work with our technical team or instead of it?",
          a: "Both ways. At Growth4U we build pieces of their agent platform with their technical team: the CRM connection, API billing against a balance, the document library and video production. At Tribeca Media we did the audit and the correction plan, and when their team did part of it on their own we reviewed that work and left nine open points, each with an owner.",
        },
        {
          q: "Does the AI touch my clients' campaigns without control?",
          a: "No. The agent proposes and an authorised person approves every action. At Tribeca Media approvals expire after 24 hours, every action is logged, raising budget is never automatic and a cut can be undone.",
        },
        {
          q: "Can you deliver the AI our clients ask us for?",
          a: "Yes. We build it and run it, coordinated with whoever owns the account at your agency. At Growth4U, besides the pieces of their platform, we set up their GoHighLevel funnel and run outbound for several of their B2B clients, with enriched and verified lists.",
        },
        {
          q: "What if the audit says something should not be built?",
          a: "We say so. At Tribeca Media we advised against building the CRM until there were paying clients, which saved a 129-hour block. The audit gives two ways out for each finding: accept the risk in writing or fix it.",
        },
        {
          q: "Does it work with several client accounts?",
          a: "Yes. Each client with its own accounts, limits and cost: at Tribeca Media AI spend is measured per client and has a daily cap.",
        },
        {
          q: "Which tools do you work with?",
          a: "Meta Ads and Google Ads; GoHighLevel or HubSpot as CRM; Claude or OpenAI for the agents, and n8n, Make or Zapier to connect the rest. We start from what you already use.",
        },
      ],
    },
  },

  clinicas: {
    index: 2,
    caseClient: "Hospital Capilar",
    services: ["embudo-de-captacion", "agente-ia-whatsapp", "integracion-gohighlevel-hubspot"],
    posts: [
      "reducir-no-shows-clinica",
      "automatizacion-para-clinicas-captacion-y-agenda",
      "como-cualificar-leads-automaticamente",
      "rgpd-y-automatizacion-con-ia",
      "automatizar-atencion-al-cliente-con-ia",
      "roi-automatizacion-procesos-ia",
    ],
    es: {
      seoTitle: "Automatización para clínicas: captación y agenda",
      metaDescription:
        "Respuesta inmediata, recordatorios, lista de espera y precualificación para clínicas, conectados a tu software clínico, cuidando los datos de salud.",
      h1: "Automatización para clínicas y hospitales",
      answer:
        "En una clínica el dinero se pierde en tres sitios: la llamada que nadie cogió, el hueco que queda vacío y el paciente que no vuelve. Automatizamos la respuesta inmediata, los recordatorios con confirmación, la lista de espera y la precualificación sobre GoHighLevel, conectados a tu software clínico y sin sacar la historia clínica del sitio donde tiene que estar. Después lo operamos nosotros: recepción no tiene que vigilar ningún bot, y cada mes te contamos cuántas citas ha dado el sistema y cuántas se han perdido.",
      example: {
        title: "Así entra un paciente nuevo",
        label: "WhatsApp de la clínica · paciente de ejemplo",
        steps: [
          { when: "Martes, 22:14", text: "«¿Cuánto cuesta una ortodoncia invisible?»" },
          { when: "22:14", text: "Respuesta al momento con el rango de precio de la clínica y dos preguntas: si es para un adulto o para un niño, y si ya tiene un estudio hecho." },
          { when: "22:16", text: "El paciente contesta y deja la franja en la que puede venir." },
        ],
        outcome: {
          label: "Miércoles, 9:00",
          text: "La petición de primera visita está en la lista de recepción, con lo que ha contestado. Recepción solo confirma la hora.",
        },
        note: "Conversación de ejemplo, no de un paciente real.",
      },
      painsTitle: "Dónde se pierde el dinero",
      pains: [
        { title: "La llamada que nadie cogió", desc: "Quien busca una clínica llama a varias y se queda con la primera que le atiende. Ese paciente no aparece en ningún informe porque nunca llegó a existir." },
        { title: "El contacto fuera de horario", desc: "Una parte grande de las solicitudes entra por la tarde, por la noche o el fin de semana. Si la respuesta llega el lunes a las diez, llega tarde." },
        { title: "El hueco vacío", desc: "Sin recordatorios automáticos, casi ninguna clínica sabe cuántas ausencias tiene a la semana. Cada una es agenda que ya no se puede vender." },
        { title: "El paciente que no vuelve", desc: "Terminó su tratamiento, quedó contento y nadie le volvió a escribir. Recuperar pacientes antiguos es lo más barato que existe y lo que menos se hace." },
      ],
      automationsTitle: "Qué automatizamos, por orden de retorno",
      automations: [
        { title: "Respuesta inmediata", desc: "Venga del formulario, de WhatsApp o de una llamada perdida, en menos de un minuto hay una respuesta que ofrece el siguiente paso." },
        { title: "Recordatorios con confirmación", desc: "Al reservar, 48 horas antes y el mismo día. La respuesta del paciente actualiza la agenda sin que nadie lo teclee." },
        { title: "Lista de espera", desc: "Cuando alguien cancela, se avisa a quien esperaba hueco para ese tratamiento. La cancelación se convierte en cita, no en agenda vacía." },
        { title: "Precualificación", desc: "Antes de la primera llamada se sabe qué tratamiento busca, con qué urgencia y si encaja con lo que ofrecéis." },
        { title: "Seguimiento después del tratamiento", desc: "Un mensaje a los tres meses. Recupera pacientes y genera reseñas, que es lo que trae a los siguientes." },
      ],
      care: {
        title: "Lo que hay que tocar con cuidado",
        items: [
          "Los datos de salud son categoría especial (artículo 9 del RGPD): pedir cita para un tratamiento ya dice algo sobre la salud de alguien.",
          "El CRM gestiona el contacto, el interés y la cita. La historia clínica vive en el software clínico y no se cruza con el CRM comercial.",
          "Los mensajes automáticos no nombran el tratamiento: basta con «tienes cita mañana a las 10».",
          "Un agente informa de servicios, precios y disponibilidad, y agenda. No interpreta síntomas ni orienta sobre un tratamiento.",
          "Consentimiento explícito y registrado, para poder demostrarlo.",
        ],
      },
      metricsTitle: "Qué medimos",
      metrics: [
        "Cuántas solicitudes entran al mes y por qué canal.",
        "Cuánto se tarda de media en dar la primera respuesta.",
        "Qué porcentaje de citas acaba en ausencia.",
        "Cuántos pacientes no han vuelto en los últimos doce meses.",
      ],
      timeline:
        "Entre 4 y 8 semanas desde el diagnóstico. Si solo se puede empezar por una cosa, los recordatorios con confirmación: es lo más barato de montar y lo más rápido de notar.",
      faqs: [
        {
          q: "¿Qué conviene automatizar primero en una clínica?",
          a: "Los recordatorios de cita con confirmación. Es lo más barato de montar, lo más rápido de notar y lo que menos roza la parte delicada de los datos. Después, la respuesta inmediata a las solicitudes que entran fuera de horario.",
        },
        {
          q: "¿Sustituye a mi software clínico?",
          a: "No, se conecta a él. El CRM gestiona la captación y la conversación, y la agenda sigue siendo la del software clínico, sincronizada en un solo sentido. Que la agenda viva en dos sitios que se escriben mutuamente acaba en citas duplicadas.",
        },
        {
          q: "¿Se pueden automatizar procesos con datos de salud?",
          a: "Sí, con cuidado: consentimiento explícito y registrado, la historia clínica fuera del CRM comercial y mensajes que no nombran el tratamiento. Con mucho volumen o datos sensibles, los agentes pueden desplegarse en un servidor propio en la Unión Europea.",
        },
        {
          q: "¿Puede un agente de IA atender a los pacientes?",
          a: "Puede informar de servicios, precios y disponibilidad, y agendar la cita, también fuera de horario. No debe interpretar síntomas ni orientar sobre un tratamiento: eso no es una limitación técnica, es dónde está la línea.",
        },
        {
          q: "¿Por qué hay una cuota mensual si hay quien vende el asistente en un pago único?",
          a: "Porque un asistente que da citas hay que tocarlo a menudo: cambian los precios, los tratamientos, los horarios y los festivos. Con la cuota revisamos las conversaciones, ajustamos las respuestas y cada mes os contamos cuántas citas ha dado y cuántas se han perdido. El sistema y los datos son vuestros.",
        },
      ],
    },
    en: {
      seoTitle: "Automation for clinics: patient intake and booking",
      metaDescription:
        "Instant replies, reminders with confirmation, waitlists and pre-qualification for clinics, connected to your clinical software and careful with health data.",
      h1: "Automation for clinics and hospitals",
      answer:
        "A clinic loses money in three places: the call nobody picked up, the slot left empty and the patient who never comes back. We automate instant response, reminders with confirmation, waiting lists and pre-qualification on GoHighLevel, connected to your clinical software and without moving medical records out of where they belong. Then we run it: the front desk does not have to watch over any bot, and every month we tell you how many appointments the system booked and how many were lost.",
      example: {
        title: "How a new patient comes in",
        label: "The clinic's WhatsApp · sample patient",
        steps: [
          { when: "Tuesday, 22:14", text: "“How much does clear aligner treatment cost?”" },
          { when: "22:14", text: "An instant reply with the clinic's price range and two questions: is it for an adult or a child, and do they already have a dental assessment." },
          { when: "22:16", text: "The patient replies and gives the times they can come in." },
        ],
        outcome: {
          label: "Wednesday, 9:00",
          text: "The first-visit request is on the front desk's list, with the patient's answers. The front desk only confirms the time.",
        },
        note: "Sample conversation, not a real patient.",
      },
      painsTitle: "Where the money is lost",
      pains: [
        { title: "The call nobody picked up", desc: "People looking for a clinic call several and stay with the first one that answers. That patient never shows up in any report because they never existed." },
        { title: "Out-of-hours enquiries", desc: "A large share of requests arrive in the evening, at night or at weekends. If the reply comes on Monday at ten, it is too late." },
        { title: "The empty slot", desc: "Without automated reminders, almost no clinic knows how many no-shows it has each week. Every one is calendar time that can no longer be sold." },
        { title: "The patient who does not return", desc: "They finished treatment, were happy and nobody wrote to them again. Winning back past patients is the cheapest thing there is and the least done." },
      ],
      automationsTitle: "What we automate, by return",
      automations: [
        { title: "Instant response", desc: "Whether it comes from a form, WhatsApp or a missed call, within a minute there is a reply offering the next step." },
        { title: "Reminders with confirmation", desc: "When booking, 48 hours before and on the day. The patient's reply updates the calendar without anyone typing it." },
        { title: "Waiting list", desc: "When someone cancels, whoever was waiting for that treatment is notified. The cancellation becomes an appointment, not an empty slot." },
        { title: "Pre-qualification", desc: "Before the first call you know which treatment they want, how urgent it is and whether it fits what you offer." },
        { title: "Post-treatment follow-up", desc: "A message after three months. It brings patients back and generates reviews, which is what brings the next ones." },
      ],
      care: {
        title: "What needs careful handling",
        items: [
          "Health data is a special category (GDPR article 9): booking a treatment already says something about someone's health.",
          "The CRM handles the contact, the interest and the appointment. Medical records live in the clinical software and are not mixed with the sales CRM.",
          "Automated messages do not name the treatment: “you have an appointment tomorrow at 10” is enough.",
          "An agent gives information on services, prices and availability, and books. It does not interpret symptoms or advise on treatment.",
          "Explicit, recorded consent, so it can be proven.",
        ],
      },
      metricsTitle: "What we measure",
      metrics: [
        "How many requests come in each month and through which channel.",
        "How long the first response takes on average.",
        "What percentage of appointments end in a no-show.",
        "How many patients have not returned in the last twelve months.",
      ],
      timeline:
        "Between 4 and 8 weeks from the assessment. If you can only start with one thing, reminders with confirmation: cheapest to set up and quickest to notice.",
      faqs: [
        {
          q: "What should a clinic automate first?",
          a: "Appointment reminders with confirmation. They are the cheapest to set up, the quickest to notice and touch the sensitive data least. Next, instant response to requests that arrive out of hours.",
        },
        {
          q: "Does it replace my clinical software?",
          a: "No, it connects to it. The CRM handles acquisition and conversation, and the calendar remains the clinical software's, synced in one direction. A calendar living in two places that write to each other ends in double bookings.",
        },
        {
          q: "Can processes involving health data be automated?",
          a: "Yes, carefully: explicit and recorded consent, medical records kept out of the sales CRM and messages that do not name the treatment. With high volume or sensitive data, agents can run on your own server in the European Union.",
        },
        {
          q: "Can an AI agent talk to patients?",
          a: "It can give information on services, prices and availability, and book the appointment, out of hours too. It must not interpret symptoms or advise on treatment: that is not a technical limit, it is where the line is.",
        },
        {
          q: "Why is there a monthly fee when some sell the assistant as a one-off payment?",
          a: "Because an assistant that books appointments needs regular changes: prices, treatments, opening hours and holidays change. With the monthly fee we review the conversations, adjust the replies and every month tell you how many appointments it booked and how many were lost. The system and the data are yours.",
        },
      ],
    },
  },

  eventos: {
    index: 1,
    caseClient: "Eventos Barcelona",
    services: ["generador-de-propuestas", "implementacion-crm-gohighlevel", "automatizacion-procesos-ia"],
    posts: [
      "propuestas-comerciales-automaticas",
      "automatizar-procesos-con-ia-por-donde-empezar",
      "proyectos-de-ia-a-medida-ejemplos-plazos-precio",
      "clasificar-correo-con-ia",
    ],
    es: {
      seoTitle: "Automatización para empresas de eventos",
      metaDescription:
        "Del formulario tras la llamada a la propuesta en web y PDF en minutos, con seguimiento automático. El caso de Eventos Barcelona.",
      h1: "Automatización para empresas de eventos",
      answer:
        "En eventos gana quien responde primero: el cliente pide presupuesto a varios proveedores y se queda con quien llega antes. Automatizamos el tramo que va de la llamada a la propuesta. Un formulario de intake genera la propuesta en web y PDF en minutos dentro de GoHighLevel, y el seguimiento avisa si el cliente no la abre o no contesta. Después lo operamos nosotros: ajustamos plantillas y precios cuando cambian y cada mes ves cuántas propuestas han salido y cuánto han tardado.",
      painsTitle: "Por qué se pierden eventos",
      pains: [
        { title: "La propuesta es lenta", desc: "Entre la llamada, el análisis, la maquetación y la revisión se van de 1 a 3 días en empresas que trabajan bien. En las que tienen más carga, más." },
        { title: "Cada una sale distinta", desc: "Cada comercial la hace a su manera: cambia el formato, el cálculo de precios y el margen aplicado. No hay dos propuestas iguales." },
        { title: "Se pierde el momento", desc: "El cliente está interesado justo al colgar. Dos días después ha hablado con otros y ya tomó una dirección." },
        { title: "Nadie sabe si se leyó", desc: "La propuesta se envía y nadie sabe si se abrió. El comercial llama «por si tienes dudas» sin información real." },
      ],
      automationsTitle: "Qué automatizamos",
      automations: [
        { title: "Intake después de la llamada", desc: "El comercial rellena en 3 a 5 minutos el tipo de servicio, fechas, aforo, ciudad, detalles del evento y margen." },
        { title: "Propuesta generada", desc: "Web con URL propia y la marca de la empresa, con PDF descargable, creada a partir del intake." },
        { title: "Envío inmediato", desc: "El cliente recibe el enlace por correo y el CRM registra el envío." },
        { title: "Seguimiento", desc: "Si en 48 horas no la abre, recordatorio. Si la abre y no contesta en 72 horas, aviso al comercial." },
        { title: "Pipeline de propuestas", desc: "Cada propuesta con su estado en GoHighLevel: enviada, abierta, en negociación, aceptada o rechazada." },
      ],
      metricsTitle: "Qué medimos",
      metrics: [
        "Tiempo desde el final de la llamada hasta que el cliente tiene la propuesta.",
        "Propuestas enviadas, abiertas y aceptadas cada mes.",
        "Cuántas se quedan sin respuesta y en qué estado.",
      ],
      timeline:
        "La implementación completa lleva entre 3 y 4 semanas, según la complejidad del catálogo de servicios.",
      faqs: [
        {
          q: "¿Cuánto tarda en salir una propuesta?",
          a: "En Eventos Barcelona pasó de 1 a 3 días a unos 8 minutos desde el final de la llamada.",
        },
        {
          q: "¿Quién rellena el formulario?",
          a: "El comercial, no el cliente, justo después de la llamada. Son los datos que cambian en cada evento: servicio, fechas, aforo, ciudad, detalles y margen. Le lleva entre 3 y 5 minutos.",
        },
        {
          q: "¿Cómo sé si el cliente ha visto la propuesta?",
          a: "El CRM registra la apertura. Si no la abre en 48 horas, sale un recordatorio; si la abre y no contesta en 72, se avisa al comercial para que llame con información real.",
        },
        {
          q: "¿Sirve si cada evento es distinto?",
          a: "Sí. Lo que cambia de un evento a otro va en el intake; la estructura de la propuesta, los precios y las condiciones se repiten. El generador elimina el montaje, no el criterio: una persona revisa antes de enviar.",
        },
      ],
    },
    en: {
      seoTitle: "Automation for event companies",
      metaDescription:
        "From the form after the call to a web and PDF proposal in minutes, with automatic follow-up. The Eventos Barcelona case.",
      h1: "Automation for event companies",
      answer:
        "In events, whoever answers first wins: the client asks several suppliers for a quote and stays with whoever arrives first. We automate the stretch from the call to the proposal. An intake form generates the proposal as a web page and PDF in minutes inside GoHighLevel, and follow-up alerts you if the client does not open it or reply. Then we run it: we update templates and prices when they change, and every month you see how many proposals went out and how long they took.",
      painsTitle: "Why events are lost",
      pains: [
        { title: "The proposal is slow", desc: "Between the call, analysis, layout and review, 1 to 3 days go by in companies that work well. In busier ones, longer." },
        { title: "Every one is different", desc: "Each salesperson does it their way: format, pricing and margin change. No two proposals are alike." },
        { title: "The moment is lost", desc: "The client is interested right after the call. Two days later they have talked to others and already chosen a direction." },
        { title: "Nobody knows if it was read", desc: "The proposal goes out and nobody knows whether it was opened. The salesperson calls “in case you have questions” with no real information." },
      ],
      automationsTitle: "What we automate",
      automations: [
        { title: "Intake after the call", desc: "The salesperson fills in service type, dates, capacity, city, event details and margin in 3 to 5 minutes." },
        { title: "Generated proposal", desc: "A web page with its own URL and the company's branding, plus a downloadable PDF, built from the intake." },
        { title: "Instant delivery", desc: "The client gets the link by email and the CRM records it." },
        { title: "Follow-up", desc: "If it is not opened in 48 hours, a reminder. If it is opened with no reply in 72 hours, the salesperson is alerted." },
        { title: "Proposal pipeline", desc: "Every proposal with its status in GoHighLevel: sent, opened, negotiating, accepted or rejected." },
      ],
      metricsTitle: "What we measure",
      metrics: [
        "Time from the end of the call until the client has the proposal.",
        "Proposals sent, opened and accepted each month.",
        "How many go unanswered, and at what stage.",
      ],
      timeline:
        "The full implementation takes 3 to 4 weeks, depending on how complex the service catalogue is.",
      faqs: [
        {
          q: "How long does a proposal take to go out?",
          a: "At Eventos Barcelona it went from 1–3 days to about 8 minutes from the end of the call.",
        },
        {
          q: "Who fills in the form?",
          a: "The salesperson, not the client, right after the call. It holds what changes for each event: service, dates, capacity, city, details and margin. It takes 3 to 5 minutes.",
        },
        {
          q: "How do I know the client has seen the proposal?",
          a: "The CRM records when it is opened. If it is not opened in 48 hours a reminder goes out; if it is opened with no reply in 72, the salesperson is alerted to call with real information.",
        },
        {
          q: "Does it work if every event is different?",
          a: "Yes. What changes between events goes into the intake; the proposal structure, prices and terms repeat. The generator removes the assembly, not the judgement: a person reviews before sending.",
        },
      ],
    },
  },

  academias: {
    index: 3,
    services: ["embudo-de-captacion", "agente-ia-whatsapp", "implementacion-crm-gohighlevel"],
    posts: [
      "como-cualificar-leads-automaticamente",
      "whatsapp-automatizacion-ventas",
      "agentes-de-ia-para-empresas-cuando-compensan",
      "automatizar-atencion-al-cliente-con-ia",
    ],
    es: {
      seoTitle: "Automatización para academias y formación",
      metaDescription:
        "Respuesta inmediata, cualificación y seguimiento automático de interesados hasta la matrícula, para academias y centros de formación, medido en GoHighLevel.",
      h1: "Automatización para academias y centros de formación",
      answer:
        "En una academia el problema suele ser el mismo: muchos interesados, pocos matriculados y nadie con una lista de quién quedó pendiente. Automatizamos la respuesta inmediata a cada solicitud, la cualificación según el curso y el momento del interesado, y el seguimiento por correo y WhatsApp hasta la matrícula, todo medido en GoHighLevel. Después lo operamos nosotros y cada mes ves cuántas solicitudes han acabado en matrícula.",
      painsTitle: "Dónde se quedan los interesados",
      pains: [
        { title: "Solicitudes sin respuesta a tiempo", desc: "Muchas llegan por la tarde, de noche o en fin de semana. Quien busca formación pregunta en varios sitios y se queda con quien contesta primero." },
        { title: "Interesados que nadie sigue", desc: "Pidieron información y nadie volvió a escribirles, y nadie sabe cuántos se pierden así." },
        { title: "Las mismas preguntas cada día", desc: "Fechas, horarios, precio, modalidad, plazas libres. Son repetitivas, pero exigen mirar algo, y el equipo se quema contestándolas." },
        { title: "Sin saber dónde se pierden", desc: "Sin el embudo medido no hay forma de saber si el problema está en la respuesta, en la información o en el seguimiento." },
      ],
      automationsTitle: "Qué automatizamos",
      automations: [
        { title: "Centralizar las solicitudes", desc: "Formulario, WhatsApp, correo y redes llegando a un mismo CRM, con una lista clara de quién está pendiente." },
        { title: "Respuesta inmediata", desc: "Cada interesado recibe al momento la información del curso que pidió y el siguiente paso." },
        { title: "Cualificación", desc: "Qué curso busca, cuándo quiere empezar y si encaja, para que el equipo dedique su tiempo a quien está cerca de matricularse." },
        { title: "Agente para las preguntas repetidas", desc: "Responde fechas, horarios y plazas consultando la información real, y pasa a una persona lo que no es rutina." },
        { title: "Seguimiento hasta la matrícula", desc: "Secuencia por correo y WhatsApp para quien aún no está listo, que vuelve al equipo cuando muestra intención." },
      ],
      metricsTitle: "Qué medimos",
      metrics: [
        "Cuántas solicitudes entran al mes y por qué canal.",
        "Cuánto se tarda en dar la primera respuesta.",
        "Qué parte de los interesados llega a hablar con alguien.",
        "Qué parte acaba matriculándose, y en qué paso se pierden los demás.",
      ],
      timeline: "Entre 4 y 8 semanas según el número de cursos y canales.",
      faqs: [
        {
          q: "¿Qué conviene automatizar primero en una academia?",
          a: "Centralizar las solicitudes y responder al momento. Si los interesados llegan por cuatro canales distintos, ninguna automatización puede con ello; con todo en un sitio, la respuesta inmediata ya recupera buena parte de lo que se escapa.",
        },
        {
          q: "¿Puede un agente de IA responder dudas sobre los cursos?",
          a: "Sí, las repetitivas que exigen consultar algo: fechas, horarios, precio o plazas. Lo que depende de matices, como orientar sobre qué formación le conviene a alguien, pasa a una persona.",
        },
        {
          q: "¿Qué pasa con quien no se matricula ahora?",
          a: "No se descarta: entra en una secuencia de seguimiento por correo y WhatsApp y vuelve al equipo cuando muestra intención, por ejemplo cuando se acerca la fecha de inicio que le interesaba.",
        },
      ],
    },
    en: {
      seoTitle: "Automation for academies and training centres",
      metaDescription:
        "Instant response, qualification and automatic follow-up of enquiries through to enrolment, for academies and training centres, measured in GoHighLevel.",
      h1: "Automation for academies and training centres",
      answer:
        "Academies usually share the same problem: many enquiries, few enrolments and nobody with a list of who is still pending. We automate the instant reply to every enquiry, qualification by course and timing, and email and WhatsApp follow-up through to enrolment, all measured in GoHighLevel. Then we run it, and every month you see how many enquiries turned into enrolments.",
      painsTitle: "Where enquiries get stuck",
      pains: [
        { title: "Enquiries not answered in time", desc: "Many arrive in the evening, at night or at weekends. People looking for training ask in several places and go with whoever answers first." },
        { title: "Enquiries nobody follows up", desc: "They asked for information and nobody wrote back, and nobody knows how many are lost that way." },
        { title: "The same questions every day", desc: "Dates, schedules, price, format, free places. They repeat, but require checking something, and the team burns out answering them." },
        { title: "No idea where they drop", desc: "Without a measured funnel there is no way to know whether the problem is the response, the information or the follow-up." },
      ],
      automationsTitle: "What we automate",
      automations: [
        { title: "Centralise enquiries", desc: "Forms, WhatsApp, email and social landing in one CRM, with a clear list of who is pending." },
        { title: "Instant response", desc: "Every enquiry immediately gets the information about the course they asked for and the next step." },
        { title: "Qualification", desc: "Which course, when they want to start and whether it fits, so the team spends its time on people close to enrolling." },
        { title: "Agent for repeated questions", desc: "Answers dates, schedules and places by checking the real information, and hands anything non-routine to a person." },
        { title: "Follow-up to enrolment", desc: "An email and WhatsApp sequence for those not ready yet, who return to the team when they show intent." },
      ],
      metricsTitle: "What we measure",
      metrics: [
        "How many enquiries come in each month and through which channel.",
        "How long the first response takes.",
        "What share of enquiries gets to talk to someone.",
        "What share ends up enrolling, and at which step the rest drop.",
      ],
      timeline: "Between 4 and 8 weeks depending on the number of courses and channels.",
      faqs: [
        {
          q: "What should an academy automate first?",
          a: "Centralise enquiries and reply instantly. If enquiries come through four different channels no automation can cope; with everything in one place, the instant reply alone recovers much of what slips away.",
        },
        {
          q: "Can an AI agent answer questions about courses?",
          a: "Yes, the repetitive ones that need checking something: dates, schedules, price or places. Anything that depends on nuance, such as advising which training suits someone, goes to a person.",
        },
        {
          q: "What happens to people who do not enrol now?",
          a: "They are not discarded: they enter an email and WhatsApp follow-up sequence and return to the team when they show intent, for example when the start date they were interested in approaches.",
        },
      ],
    },
  },

  inmobiliarias: {
    index: 4,
    services: ["agente-ia-whatsapp", "implementacion-crm-gohighlevel", "embudo-de-captacion"],
    posts: [
      "automatizar-respuesta-leads-idealista-inmobiliaria",
      "como-cualificar-leads-automaticamente",
      "whatsapp-automatizacion-ventas",
      "agentes-de-ia-para-empresas-cuando-compensan",
    ],
    es: {
      seoTitle: "Automatización con IA para inmobiliarias",
      metaDescription:
        "Un agente de IA para inmobiliarias responde al momento a los leads de los portales, cualifica por presupuesto y zona, agenda la visita y lo deja en el CRM.",
      h1: "Automatización con IA para inmobiliarias",
      answer:
        "La automatización con IA para inmobiliarias hace que cada contacto de los portales o de la web reciba respuesta en minutos, también el fin de semana, sin depender de que un comercial esté libre. Un agente de IA contesta por WhatsApp o correo, pregunta presupuesto, zona, plazo y financiación, y agenda la visita con quien encaja. Inmuebles, compradores, propietarios y operaciones quedan en un solo CRM, GoHighLevel o HubSpot. Después lo operamos nosotros y cada mes ves cuántos leads se han contestado y cuántas visitas se han agendado.",
      example: {
        title: "Así llega un comprador a la visita",
        label: "Aviso de Idealista · comprador de ejemplo",
        steps: [
          { when: "Sábado, 21:37", text: "Llega el aviso del portal: «Me interesa el piso de tres habitaciones. ¿Sigue disponible?»" },
          { when: "21:39", text: "Respuesta por WhatsApp: el piso sigue publicado, y tres preguntas antes de hablar de visita: presupuesto, si tiene la hipoteca aprobada y si tiene que vender otra vivienda antes." },
          { when: "21:46", text: "Contesta que llega a 250.000 €, que el banco ya le ha dado la preaprobación y que no tiene que vender nada. Se le proponen dos huecos en la agenda del comercial y elige el martes a las 18:00." },
        ],
        outcome: {
          label: "Lunes, 9:00",
          text: "El comprador y la conversación están en el CRM, la visita está en la agenda del comercial que lleva el piso y a él le ha llegado el aviso. El martes por la mañana el comprador recibe el recordatorio.",
        },
        note: "Conversación de ejemplo, no de un comprador real.",
      },
      painsTitle: "Dónde se pierden operaciones",
      pains: [
        { title: "El lead que se enfría", desc: "Quien pregunta por un piso escribe a varias agencias. Si contestas al día siguiente, ya ha quedado con otra." },
        { title: "Visitas que no encajan", desc: "Se enseñan pisos a quien no tiene el presupuesto ni la financiación, y la tarde se va en visitas que no acaban en nada." },
        { title: "Contactos repartidos", desc: "Los leads viven en el correo de cada agente, en WhatsApp y en una hoja de cálculo. Cuando alguien se va, se lleva su cartera." },
        { title: "Propietarios sin noticias", desc: "El propietario no sabe cuántas visitas ha tenido su inmueble y llama para preguntar." },
      ],
      automationsTitle: "Qué automatizamos",
      automations: [
        { title: "Respuesta inmediata", desc: "El aviso del portal o el formulario de la web se lee solo, se crea el contacto y sale una respuesta por WhatsApp o correo en minutos, también de noche y en fin de semana." },
        { title: "Cualificación", desc: "Presupuesto, zona, plazo y si necesita financiación, antes de proponer una visita. El comercial enseña pisos a quien puede comprarlos." },
        { title: "Visitas agendadas", desc: "El comprador elige hueco en la agenda del comercial y recibe recordatorio; si cancela, el hueco se libera." },
        { title: "El CRM de la agencia", desc: "Inmuebles, compradores, propietarios y operaciones en GoHighLevel o HubSpot, con el pipeline a la vista. La cartera es de la agencia, no del correo de cada agente." },
        { title: "Informe al propietario", desc: "Las visitas y el interés que ha tenido su inmueble, enviados solos cada semana." },
      ],
      metricsTitle: "Qué medimos",
      metrics: [
        "Cuántos leads entran al mes y por qué portal o canal.",
        "Cuánto tarda cada lead en recibir la primera respuesta.",
        "Qué parte de los leads llega a visita y qué parte de las visitas acaba en operación.",
        "Cuántos contactos siguen sin seguimiento y desde cuándo.",
      ],
      timeline:
        "Entre 4 y 8 semanas desde la consultoría. Lo primero suele ser la respuesta inmediata a los leads de los portales: es lo que antes se nota.",
      faqs: [
        {
          q: "¿Qué hace un agente de IA en una inmobiliaria?",
          a: "Responde al momento a quien pregunta por un inmueble, informa de lo que está publicado, pregunta presupuesto, zona, plazo y financiación, y agenda la visita en la agenda del comercial. No negocia ni valora inmuebles: eso es cosa del comercial, y lo que se sale de ahí pasa a una persona.",
        },
        {
          q: "¿Se conecta con los portales inmobiliarios?",
          a: "Los portales avisan de cada contacto por correo, y ese aviso es la entrada: el sistema lo lee, crea el contacto y responde. Si tu software inmobiliario tiene API, también se conecta a él.",
        },
        {
          q: "¿De quién son los datos de los compradores?",
          a: "De la agencia. Se guardan en tu CRM, con el consentimiento registrado, y las cuentas están a tu nombre, no al nuestro.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "Contestar y cualificar los leads de los portales tiene precio cerrado: desde 2.500 € + IVA de implantación y 390 € al mes de operación, en 3 semanas. Si además hay que montar el CRM de la agencia y el resto del proceso, la implementación completa va de 5.000 € a 25.000 € y la operación gestionada se paga con una cuota mensual. El precio exacto se confirma tras la consultoría gratuita, no antes.",
        },
      ],
    },
    en: {
      seoTitle: "AI automation for real estate agencies",
      metaDescription:
        "An AI agent for real estate agencies replies to portal leads at once, qualifies by budget and area, books the viewing and logs it all in the CRM.",
      h1: "AI automation for real estate agencies",
      answer:
        "AI automation for real estate agencies means every enquiry from the property portals or your website gets a reply within minutes, weekends included, without waiting for an agent to be free. An AI agent answers on WhatsApp or email, asks about budget, area, timing and financing, and books the viewing with the buyers who fit. Properties, buyers, owners and deals sit in a single CRM, GoHighLevel or HubSpot. Then we run it, and every month you see how many leads were answered and how many viewings were booked.",
      example: {
        title: "How a buyer gets to the viewing",
        label: "Idealista alert · sample buyer",
        steps: [
          { when: "Saturday, 21:37", text: "The portal alert comes in: “I'm interested in the three-bedroom flat. Is it still available?”" },
          { when: "21:39", text: "A WhatsApp reply: the flat is still listed, and three questions before any talk of a viewing: budget, whether the mortgage is approved and whether they need to sell another home first." },
          { when: "21:46", text: "They reply that they can go up to €250,000, that the bank has already pre-approved them and that they have nothing to sell. They are offered two slots in the agent's calendar and pick Tuesday at 18:00." },
        ],
        outcome: {
          label: "Monday, 9:00",
          text: "The buyer and the conversation are in the CRM, the viewing is in the calendar of the agent handling the flat and the agent has been notified. On Tuesday morning the buyer gets a reminder.",
        },
        note: "Sample conversation, not a real buyer.",
      },
      painsTitle: "Where deals are lost",
      pains: [
        { title: "The lead that goes cold", desc: "Someone asking about a flat writes to several agencies. If you reply the next day, they have already arranged a viewing with another." },
        { title: "Viewings that do not fit", desc: "Flats are shown to people without the budget or the financing, and the afternoon goes on viewings that lead nowhere." },
        { title: "Scattered contacts", desc: "Leads live in each agent's inbox, in WhatsApp and in a spreadsheet. When someone leaves, their portfolio leaves with them." },
        { title: "Owners left without news", desc: "The owner does not know how many viewings the property has had, and calls to ask." },
      ],
      automationsTitle: "What we automate",
      automations: [
        { title: "Instant response", desc: "The portal notification or the website form is read automatically, the contact is created and a reply goes out on WhatsApp or email within minutes, at night and at weekends too." },
        { title: "Qualification", desc: "Budget, area, timing and whether they need financing, before a viewing is offered. The agent shows flats to people who can buy them." },
        { title: "Booked viewings", desc: "The buyer picks a slot in the agent's calendar and gets a reminder; if they cancel, the slot is freed." },
        { title: "The agency's CRM", desc: "Properties, buyers, owners and deals in GoHighLevel or HubSpot, with the pipeline in view. The portfolio belongs to the agency, not to each agent's inbox." },
        { title: "Owner report", desc: "The viewings and interest the property has had, sent automatically every week." },
      ],
      metricsTitle: "What we measure",
      metrics: [
        "How many leads come in each month, and from which portal or channel.",
        "How long each lead waits for the first reply.",
        "What share of leads reaches a viewing, and what share of viewings ends in a deal.",
        "How many contacts have had no follow-up, and since when.",
      ],
      timeline:
        "Between 4 and 8 weeks from the consultation. The first piece is usually the instant reply to portal leads: it is what you notice soonest.",
      faqs: [
        {
          q: "What does an AI agent do in a real estate agency?",
          a: "It replies at once to anyone asking about a property, gives the information that is published, asks about budget, area, timing and financing, and books the viewing in the agent's calendar. It does not negotiate or value properties: that is the agent's job, and anything beyond it goes to a person.",
        },
        {
          q: "Does it connect to the property portals?",
          a: "The portals notify you of each enquiry by email, and that notification is the entry point: the system reads it, creates the contact and replies. If your real estate software has an API, it connects to that too.",
        },
        {
          q: "Who owns the buyers' data?",
          a: "The agency. It is stored in your CRM, with consent recorded, and the accounts are in your name, not ours.",
        },
        {
          q: "How much does it cost?",
          a: "Answering and qualifying portal leads has a fixed price: from €2,500 + VAT to implement and €390 a month to run, in 3 weeks. If the agency's CRM and the rest of the process also need building, a full build runs from €5,000 to €25,000, and managed operation is a monthly fee. The exact price is confirmed after the free consultation, not before.",
        },
      ],
    },
  },

  "negocios-con-cita": {
    index: 5,
    services: ["agente-ia-whatsapp", "automatizacion-procesos-ia", "implementacion-crm-gohighlevel"],
    posts: [
      "agente-de-voz-whatsapp-agenda-citas",
      "automatizar-recepcion-clinica",
      "whatsapp-automatizacion-ventas",
      "ai-act-chatbot-decir-que-es-ia",
      "automatizar-atencion-al-cliente-con-ia",
    ],
    es: {
      seoTitle: "Agente de IA para negocios con cita previa",
      metaDescription:
        "Agente de IA que contesta por WhatsApp y teléfono, da la cita en tu agenda y envía el recordatorio de citas automático. Para peluquerías, estética y fisios.",
      h1: "Agente de IA para negocios con cita previa",
      answer:
        "Un agente de IA para negocios con cita previa contesta por WhatsApp y por teléfono a cualquier hora, resuelve las dudas de siempre y da la cita en tu agenda mientras atiendes a un cliente. Después envía un recordatorio de citas automático que el cliente confirma con un mensaje, y cubre las cancelaciones con la lista de espera. Lo montamos para peluquerías, centros de estética, fisioterapia, consultas y centros deportivos, y lo operamos nosotros: no tienes que estar pendiente de ningún bot, y cada mes ves cuántas citas se han dado y cuántos huecos se han recuperado.",
      painsTitle: "Dónde se pierden citas",
      pains: [
        { title: "El teléfono que no puedes coger", desc: "Estás con un cliente y suena el teléfono. Quien llama no deja mensaje: llama al siguiente." },
        { title: "Mensajes a deshoras", desc: "Se piden citas por WhatsApp a las once de la noche y se contestan al día siguiente, cuando ya han reservado en otro sitio." },
        { title: "El hueco vacío", desc: "Una cita a la que no viene nadie es una hora que ya no se puede volver a vender." },
        { title: "El cliente que no repite", desc: "Quedó contento, pero nadie le recordó que ya tocaba volver." },
      ],
      automationsTitle: "Qué automatizamos",
      automations: [
        { title: "Agente de WhatsApp y voz", desc: "Contesta, resuelve las dudas de siempre (precios, horarios y servicios) y da la cita en tu agenda. Lo que se sale de lo normal pasa a una persona." },
        { title: "Recordatorio de citas automático", desc: "Sale al reservar y el día antes, y el cliente confirma con un mensaje. Si cancela, el hueco se libera solo." },
        { title: "Lista de espera", desc: "Cuando se libera un hueco, se avisa a quien lo estaba esperando." },
        { title: "Vuelta del cliente", desc: "Un mensaje cuando toca repetir: el corte, la revisión o la siguiente sesión." },
        { title: "Reseñas", desc: "Después de la cita, se pide la reseña a los clientes contentos." },
      ],
      care: {
        title: "Lo que hay que tocar con cuidado",
        items: [
          "El agente dice que es una IA en el primer mensaje o al empezar la llamada: lo exige el AI Act desde agosto de 2026.",
          "Qué decide el agente solo y qué pasa siempre por una persona se fija contigo antes de construir.",
          "Si tratas datos de salud, como en fisioterapia o en una consulta, los mensajes automáticos no nombran el tratamiento: basta con «tienes cita mañana a las 10».",
          "El agente necesita la API oficial de WhatsApp Business. Mantienes tu número, pero deja de usarse en la app del móvil.",
        ],
      },
      metricsTitle: "Qué medimos",
      metrics: [
        "Cuántos mensajes y llamadas entran, y cuántos se quedan sin contestar.",
        "Cuánto tarda la primera respuesta, dentro y fuera de horario.",
        "Qué parte de las citas acaba en ausencia.",
        "Cuántas cancelaciones se cubren con la lista de espera.",
        "Cuántos clientes vuelven después del mensaje de repetición.",
      ],
      timeline:
        "Entre 4 y 8 semanas desde el diagnóstico. El primer agente suele estar atendiendo en la semana 4.",
      faqs: [
        {
          q: "¿Cómo funciona el recordatorio de citas automático?",
          a: "El cliente recibe un mensaje al reservar y otro el día antes, y confirma o cancela contestando. La respuesta actualiza la agenda sin que nadie lo teclee: si cancela, el hueco se libera y se avisa a quien estaba en la lista de espera.",
        },
        {
          q: "¿Puede agendar citas en mi calendario?",
          a: "Sí. Consulta los huecos libres y reserva directamente en tu agenda: el calendario de GoHighLevel o HubSpot, Google Calendar o tu software de citas si tiene API. Después envía la confirmación y los recordatorios.",
        },
        {
          q: "¿Sirve la app de WhatsApp Business del móvil?",
          a: "No. El agente necesita la API oficial de WhatsApp Business, que se da de alta con Meta directamente o a través de una plataforma como GoHighLevel. Puedes mantener tu número actual: se migra a la API. Lo que no se puede es seguir usándolo a la vez en la app del móvil.",
        },
        {
          q: "¿Cuánto cuesta un agente de IA para WhatsApp?",
          a: "La implantación entra en el rango de 5.000 € a 25.000 €, y después la operación (vigilar el agente, corregir fallos y mejorarlo) va con una cuota mensual. Lo que más mueve el precio es cuántos sistemas tiene que consultar el agente y cuántas excepciones tiene tu proceso. Aparte están los costes de uso, que pagas directamente: Meta cobra por mensaje entregado según categoría y país: las plantillas que inicia tu empresa siempre, y contestar dentro de la ventana de 24 horas solo a partir de las primeras 1.000 respuestas gratis al mes por número, a céntimos por mensaje, Vapi cobra por minuto de llamada si hay agente de voz y el modelo de IA cobra por uso, o tiene coste fijo si va en servidor propio.",
        },
      ],
    },
    en: {
      seoTitle: "AI agent for appointment-based businesses",
      metaDescription:
        "An AI agent that answers on WhatsApp and the phone, books into your calendar and sends automatic appointment reminders. For salons, beauty centres and physios.",
      h1: "AI agent for appointment-based businesses",
      answer:
        "An AI agent for appointment-based businesses answers on WhatsApp and on the phone at any hour, handles the usual questions and books the appointment into your calendar while you are with a customer. It then sends an automatic appointment reminder the customer confirms with a message, and fills cancellations from the waiting list. We build it for hair salons, beauty centres, physiotherapy, private practices and sports centres, and we run it: you do not have to keep an eye on any bot, and every month you see how many appointments were booked and how many slots were recovered.",
      painsTitle: "Where appointments are lost",
      pains: [
        { title: "The phone you cannot pick up", desc: "You are with a customer and the phone rings. The caller leaves no message: they call the next place." },
        { title: "Messages out of hours", desc: "People ask for appointments on WhatsApp at eleven at night and get an answer the next day, once they have booked somewhere else." },
        { title: "The empty slot", desc: "An appointment nobody turns up to is an hour that can no longer be sold." },
        { title: "The customer who does not come back", desc: "They left happy, but nobody reminded them it was time to return." },
      ],
      automationsTitle: "What we automate",
      automations: [
        { title: "WhatsApp and voice agent", desc: "It answers, handles the usual questions (prices, opening hours and services) and books the appointment into your calendar. Anything out of the ordinary goes to a person." },
        { title: "Automatic appointment reminders", desc: "Sent when booking and the day before, and the customer confirms with a message. If they cancel, the slot is freed automatically." },
        { title: "Waiting list", desc: "When a slot is freed, whoever was waiting for it is notified." },
        { title: "Bringing customers back", desc: "A message when it is time to return: the haircut, the check-up or the next session." },
        { title: "Reviews", desc: "After the appointment, happy customers are asked for a review." },
      ],
      care: {
        title: "What needs careful handling",
        items: [
          "The agent says it is an AI in the first message or at the start of the call: the AI Act has required it since August 2026.",
          "What the agent decides on its own and what always goes to a person is agreed with you before building.",
          "If you handle health data, as in physiotherapy or a private practice, automated messages do not name the treatment: “you have an appointment tomorrow at 10” is enough.",
          "The agent needs the official WhatsApp Business API. You keep your number, but it stops being used in the phone app.",
        ],
      },
      metricsTitle: "What we measure",
      metrics: [
        "How many messages and calls come in, and how many go unanswered.",
        "How long the first reply takes, in and out of hours.",
        "What share of appointments ends in a no-show.",
        "How many cancellations are filled from the waiting list.",
        "How many customers return after the come-back message.",
      ],
      timeline:
        "Between 4 and 8 weeks from the diagnosis. The first agent is usually answering by week 4.",
      faqs: [
        {
          q: "How do automatic appointment reminders work?",
          a: "The customer gets a message when booking and another the day before, and confirms or cancels by replying. The reply updates the calendar without anyone typing it: if they cancel, the slot is freed and whoever was on the waiting list is notified.",
        },
        {
          q: "Can it book appointments in my calendar?",
          a: "Yes. It checks free slots and books straight into your calendar: GoHighLevel or HubSpot calendars, Google Calendar or your booking software if it has an API. Then it sends the confirmation and reminders.",
        },
        {
          q: "Does the WhatsApp Business phone app work?",
          a: "No. The agent needs the official WhatsApp Business API, set up with Meta directly or through a platform such as GoHighLevel. You can keep your current number: it is migrated to the API. What you cannot do is keep using it in the phone app at the same time.",
        },
        {
          q: "How much does an AI agent for WhatsApp cost?",
          a: "The implementation falls within the €5,000 to €25,000 range, and after that the operation (watching over the agent, fixing failures and improving it) is a monthly fee. What moves the price most is how many systems the agent has to check and how many exceptions your process has. Usage costs are separate and you pay them directly: Meta charges per delivered message by category and country: templates your business initiates always, and replies inside the 24-hour window only after the first 1,000 free replies a month per number, at cents per message, Vapi charges per call minute if there is a voice agent, and the AI model charges per use, or has a fixed cost on your own server.",
        },
      ],
    },
  },

  "industria-logistica": {
    index: 6,
    services: ["desarrollo-software-a-medida", "automatizacion-procesos-ia", "control-con-camaras-ia", "asesoramiento-ia"],
    posts: [
      "medir-un-proceso-antes-de-automatizarlo",
      "ejemplos-automatizacion-procesos-con-ia",
      "propuestas-licitaciones-con-ia",
      "camaras-con-ia-para-controlar-tu-negocio",
      "agentes-de-ia-vps-propio-o-nube",
      "automatizar-pedidos-y-albaranes-con-ia",
      "automatizar-facturas-con-ia",
    ],
    es: {
      seoTitle: "ERP y software de operaciones a medida para industria",
      metaDescription:
        "Software a medida para fabricantes, distribuidoras y logística: la aplicación que sustituye a la hoja de cálculo, conectada a tu ERP, y pedidos leídos con IA.",
      h1: "Software de operaciones y ERP a medida para industria y logística",
      answer:
        "Rianex construye software de operaciones a medida para fabricantes, distribuidoras y operadores logísticos: la aplicación de pedidos, planificación, calidad o almacén que hoy vive en hojas de cálculo, conectada al ERP que ya tienes. Cuando un ERP estándar no encaja con tu forma de trabajar, hacemos un sistema de gestión propio por módulos, empezando por el proceso que más duele. Donde hay documentos que teclear, la IA los lee y una persona los valida. Se empieza midiendo el proceso y cerrando por escrito el alcance y el precio; después construimos y lo operamos cada mes. El método viene de planta: el fundador coordina la migración del ERP en la cadena de suministro de Nissan.",
      painsTitle: "Cuándo hace falta software propio",
      pains: [
        { title: "El ERP no llega a planta", desc: "El ERP lleva la contabilidad y el stock, pero la planificación, las incidencias y el seguimiento de proveedores viven en hojas y correos que no hablan con él." },
        { title: "La hoja que lo sostiene todo", desc: "Producción, pedidos o turnos en una hoja que comparten varias personas. Alguien rompe una fórmula, nadie sabe quién cambió qué y el cierre de mes depende de una sola persona." },
        { title: "Pedidos que se teclean", desc: "Llegan por correo en PDF o en Excel, cada cliente con su formato, y alguien los pasa al ERP línea a línea. Un error en una referencia se descubre cuando el camión ya ha salido." },
        { title: "Un ERP estándar que no encaja", desc: "Pagas módulos que no usas y, aun así, el proceso que te diferencia queda fuera o hay que hacerlo como dice el programa y no como trabaja tu planta." },
      ],
      automationsTitle: "Qué construimos",
      automations: [
        { title: "La aplicación que sustituye a la hoja", desc: "Aplicación web con usuarios y permisos por rol, las reglas de cálculo de la hoja pasadas a código y probadas con tus datos, e historial de quién cambió qué. Los datos actuales se migran y se pueden seguir exportando a Excel." },
        { title: "Módulos de gestión a medida", desc: "Pedidos, planificación, almacén o trazabilidad como módulos de un sistema propio. Cada módulo entra en producción antes de empezar el siguiente, y el código y los datos quedan a nombre de tu empresa." },
        { title: "Pedidos y documentos al ERP", desc: "La IA lee el pedido en PDF o en el cuerpo del correo, extrae cliente, referencias, cantidades y fechas, y lo deja en el ERP para que una persona lo valide. Lo mismo con albaranes, facturas de proveedor, certificados y listas de materiales. Lo que no cuadra con el maestro de artículos se marca, no se inventa." },
        { title: "Seguimiento de proveedores y OTIF", desc: "Peticiones de confirmación de fecha automáticas, lectura de las respuestas y aviso cuando una entrega se mueve. El OTIF por proveedor sale solo, cada semana." },
        { title: "Partes de calidad e incidencias", desc: "Una aplicación para registrar incidencias desde planta o almacén, con foto, y seguirlas hasta el cierre, en lugar de hojas sueltas." },
        { title: "Cuadros de mando para responsables", desc: "Los datos del ERP, del MES y de las hojas que sigan existiendo, en un panel que se actualiza solo con los indicadores que cada responsable revisa." },
        { title: "Muelles y almacén con cámaras", desc: "Las cámaras que ya tienes miden cuánto tarda un camión en el muelle o cuándo se ocupa una zona, con avisos al momento y sin reconocimiento facial." },
      ],
      ways: {
        title: "Cómo se empieza",
        lead: "Primero, la consultoría gratuita de 30 minutos, para ver si hay proyecto. Si lo hay, el orden es este.",
        items: [
          {
            title: "Medición y alcance",
            meta: "Sin coste aparte",
            desc: "Medimos el proceso antes de tocarlo (cuántos pedidos, cuántos minutos, cuántos errores), revisamos cómo se puede conectar el ERP y entregamos por escrito el alcance por módulos, con precio cerrado.",
          },
          {
            title: "Primer módulo en producción",
            meta: "2 a 8 semanas · precio cerrado",
            desc: "El proceso que más horas consume o que más errores mete en el ERP. Como referencia publicada, una aplicación que sustituye a una hoja de cálculo parte de 6.000 € + IVA y se entrega en 2 a 4 semanas.",
          },
          {
            title: "Operación cada mes",
            meta: "Cuota mensual",
            desc: "Alojamiento, mantenimiento y cambios, y la vigilancia de que cada dato llega bien al ERP. Cada mes te contamos las horas y los errores que se han quitado.",
          },
        ],
      },
      background: {
        title: "De dónde viene el método",
        items: [
          { title: "Migración de un ERP", desc: "Ramiro Pérez Rodero, ingeniero industrial y fundador de Rianex, coordina la migración del ERP en la cadena de suministro de Nissan, entre logística, calidad, ingeniería y producción, y ha definido los requisitos funcionales de un ERP interno con un equipo técnico externo." },
          { title: "Simulación de planta", desc: "En Michelin redujo un 6 % el tiempo de ciclo de una línea con una simulación validada con datos de planta." },
          { title: "Industria 4.0", desc: "Es profesor de Industria 4.0 en el Máster en Ingeniería Industrial de la Universidad Católica de Ávila (UCAV)." },
        ],
        note: "Es la trayectoria del fundador: Nissan y Michelin no son clientes de Rianex. Todavía no hay publicado un caso de cliente industrial; el software que tenemos en producción es de otros sectores y está en los casos de éxito.",
      },
      care: {
        title: "Lo que hay que tocar con cuidado",
        items: [
          "El ERP es la fuente de verdad: empezamos leyendo y nada se escribe en él sin validación.",
          "Los datos de producción y de clientes pueden quedarse en tus servidores, con modelos de IA que se ejecutan en local cuando hace falta.",
          "Cada dato que extrae la IA lleva al lado el documento de origen, para revisarlo en segundos.",
          "Todo queda registrado: qué entró, qué se cambió y quién lo aprobó.",
        ],
      },
      metricsTitle: "Qué medimos",
      metrics: [
        "Minutos por pedido desde que llega el correo hasta que está en el ERP, y errores de grabación.",
        "OTIF por proveedor y con cuántos días de antelación se conoce un retraso.",
        "Horas a la semana dedicadas a mantener hojas de cálculo, montar informes y consolidar incidencias.",
      ],
      timeline:
        "Una aplicación que sustituye a una hoja de cálculo suele estar en 2 a 4 semanas. Un primer proceso conectado al ERP, como la entrada de pedidos o el seguimiento de proveedores, en 4 a 8 semanas desde la consultoría, según cómo se pueda conectar el ERP.",
      faqs: [
        {
          q: "¿Hacéis un ERP completo a medida?",
          a: "Por módulos, y solo cuando tiene sentido. Si un ERP estándar cubre tu proceso, te lo decimos y lo conectamos: no construimos lo que ya se puede comprar. Cuando el proceso que te diferencia no cabe en uno estándar, lo hacemos a medida empezando por el módulo que más duele, y cada módulo entra en producción antes de empezar el siguiente.",
        },
        {
          q: "¿Os conectáis con SAP u otro ERP?",
          a: "Sí, por la vía que permita el ERP: API, servicios web, un conector de integración o una base de datos de consulta. Empezamos leyendo, que no tiene riesgo, y solo escribimos en el ERP con validación y registro de cada cambio. Si el ERP no tiene API, trabajamos con las exportaciones que ya genera.",
        },
        {
          q: "¿Tenéis casos en industria?",
          a: "Todavía no hay publicado un caso de cliente industrial, y preferimos decirlo. Lo que hay es la trayectoria de quien dirige los proyectos: Ramiro Pérez Rodero es ingeniero industrial y coordina la migración del ERP en la cadena de suministro de Nissan, en Michelin redujo un 6 % el tiempo de ciclo con simulación y es profesor de Industria 4.0 en el máster de la UCAV. Nissan y Michelin no son clientes de Rianex. El software que tenemos en producción es de otros sectores y se puede ver en los casos de éxito.",
        },
        {
          q: "¿Los datos pueden quedarse en nuestras instalaciones?",
          a: "Sí. La aplicación y el modelo de IA pueden ejecutarse en un servidor vuestro, sin enviar datos a servicios externos. Ya tenemos en producción un clasificador de correo con IA que funciona así, en un servidor propio y sin coste por uso.",
        },
        {
          q: "¿Por dónde se empieza?",
          a: "Por el proceso que más horas consume o que más errores mete en el ERP, medido antes de tocarlo: cuántos pedidos, cuántos minutos y cuántos errores. En la consultoría gratuita de 30 minutos vemos cuál es y qué datos hacen falta; si hay proyecto, lo primero es dejarlo medido y con el alcance y el precio cerrados por escrito.",
        },
      ],
    },
    en: {
      seoTitle: "Custom ERP and operations software for manufacturing",
      metaDescription:
        "Custom software for manufacturers, distributors and logistics: the app that replaces the spreadsheet, connected to your ERP, and orders read with AI.",
      h1: "Custom operations software and ERP for manufacturing and logistics",
      answer:
        "Rianex builds custom operations software for manufacturers, distributors and logistics operators: the order, planning, quality or warehouse app that lives in spreadsheets today, connected to the ERP you already have. When a standard ERP does not fit the way you work, we build your own management system in modules, starting with the process that hurts most. Where documents have to be keyed in, AI reads them and a person validates them. It starts by measuring the process and agreeing the scope and the price in writing; then we build it and run it every month. The method comes from the plant floor: the founder coordinates the ERP migration in Nissan's supply chain.",
      painsTitle: "When you need your own software",
      pains: [
        { title: "The ERP does not reach the plant", desc: "The ERP handles accounting and stock, but planning, incidents and supplier follow-up live in sheets and emails that do not talk to it." },
        { title: "The sheet that holds everything up", desc: "Production, orders or shifts in a sheet several people share. Someone breaks a formula, nobody knows who changed what and month-end depends on one person." },
        { title: "Orders typed by hand", desc: "They arrive by email as PDF or Excel, each customer with its own format, and someone keys them into the ERP line by line. A wrong part number is found once the lorry has already left." },
        { title: "A standard ERP that does not fit", desc: "You pay for modules you do not use and, even so, the process that sets you apart is left out or has to be done the way the software says, not the way your plant works." },
      ],
      automationsTitle: "What we build",
      automations: [
        { title: "The app that replaces the sheet", desc: "A web app with users and role-based permissions, the sheet's calculation rules moved into code and tested with your data, and a history of who changed what. Current data is migrated and can still be exported to Excel." },
        { title: "Custom management modules", desc: "Orders, planning, warehouse or traceability as modules of your own system. Each module goes live before the next one starts, and the code and data are held in your company's name." },
        { title: "Orders and documents into the ERP", desc: "AI reads the order in a PDF or the email body, extracts customer, part numbers, quantities and dates, and leaves it in the ERP for a person to validate. The same goes for delivery notes, supplier invoices, certificates and bills of materials. Anything that does not match the item master is flagged, not made up." },
        { title: "Supplier follow-up and OTIF", desc: "Automatic requests to confirm dates, reading the replies and an alert when a delivery moves. OTIF per supplier comes out on its own, every week." },
        { title: "Quality reports and incidents", desc: "An app to log incidents from the plant or warehouse, with a photo, and follow them through to closure, instead of loose sheets." },
        { title: "Dashboards for managers", desc: "Data from the ERP, the MES and whatever sheets remain, in a dashboard that updates itself with the indicators each manager actually checks." },
        { title: "Docks and warehouse with cameras", desc: "The cameras you already have measure how long a lorry takes at the dock or when an area fills up, with instant alerts and no facial recognition." },
      ],
      ways: {
        title: "How it starts",
        lead: "First, the free 30-minute consultation, to see whether there is a project. If there is, this is the order.",
        items: [
          {
            title: "Measurement and scope",
            meta: "Not charged separately",
            desc: "We measure the process before touching it (how many orders, how many minutes, how many errors), review how the ERP can be connected and deliver in writing the scope in modules, at a fixed price.",
          },
          {
            title: "First module live",
            meta: "2 to 8 weeks · fixed price",
            desc: "The process that takes the most hours or puts the most errors into the ERP. As a published reference, an app that replaces a spreadsheet starts at €6,000 + VAT and is delivered in 2 to 4 weeks.",
          },
          {
            title: "Run every month",
            meta: "Monthly fee",
            desc: "Hosting, maintenance and changes, and checking that every piece of data reaches the ERP correctly. Every month we report on the hours and errors removed.",
          },
        ],
      },
      background: {
        title: "Where the method comes from",
        items: [
          { title: "An ERP migration", desc: "Ramiro Pérez Rodero, industrial engineer and founder of Rianex, coordinates the ERP migration in Nissan's supply chain, across logistics, quality, engineering and production, and has defined the functional requirements of an in-house ERP with an external technical team." },
          { title: "Plant simulation", desc: "At Michelin he cut a line's cycle time by 6% with a simulation validated against plant data." },
          { title: "Industry 4.0", desc: "He teaches Industry 4.0 on the Master's in Industrial Engineering at the Catholic University of Ávila (UCAV)." },
        ],
        note: "This is the founder's background: Nissan and Michelin are not Rianex clients. There is no published case with an industrial client yet; the software we have in production is from other sectors and can be seen in the case studies.",
      },
      care: {
        title: "What needs careful handling",
        items: [
          "The ERP is the source of truth: we start by reading and nothing is written to it without validation.",
          "Production and customer data can stay on your own servers, with AI models running locally when needed.",
          "Every piece of data the AI extracts sits next to its source document, so it can be checked in seconds.",
          "Everything is logged: what came in, what changed and who approved it.",
        ],
      },
      metricsTitle: "What we measure",
      metrics: [
        "Minutes per order from the email arriving to the order being in the ERP, and keying errors.",
        "OTIF per supplier and how many days in advance a delay becomes known.",
        "Hours a week spent maintaining spreadsheets, building reports and consolidating incidents.",
      ],
      timeline:
        "An app that replaces a spreadsheet is usually ready in 2 to 4 weeks. A first process connected to the ERP, such as order intake or supplier follow-up, in 4 to 8 weeks after the consultation, depending on how the ERP can be connected.",
      faqs: [
        {
          q: "Do you build a complete custom ERP?",
          a: "In modules, and only when it makes sense. If a standard ERP covers your process, we tell you and connect it: we do not build what can already be bought. When the process that sets you apart does not fit a standard one, we build it to measure starting with the module that hurts most, and each module goes live before the next one starts.",
        },
        {
          q: "Do you connect to SAP or other ERPs?",
          a: "Yes, through whatever the ERP allows: an API, web services, an integration connector or a read-only database. We start by reading, which carries no risk, and only write to the ERP with validation and a log of every change. If the ERP has no API, we work with the exports it already produces.",
        },
        {
          q: "Do you have case studies in manufacturing?",
          a: "There is no published case with an industrial client yet, and we would rather say so. What there is is the background of the person leading the projects: Ramiro Pérez Rodero is an industrial engineer who coordinates the ERP migration in Nissan's supply chain, cut cycle time by 6% at Michelin through simulation and teaches Industry 4.0 on the UCAV master's programme. Nissan and Michelin are not Rianex clients. The software we have in production is from other sectors and can be seen in the case studies.",
        },
        {
          q: "Can the data stay on our premises?",
          a: "Yes. The app and the AI model can run on a server of yours, with no data sent to outside services. We already have an AI email classifier in production that works this way, on its own server and with no per-use cost.",
        },
        {
          q: "Where do we start?",
          a: "With the process that takes the most hours or puts the most errors into the ERP, measured before we touch it: how many orders, how many minutes and how many errors. In the free 30-minute consultation we work out which one it is and what data is needed; if there is a project, the first step is to leave it measured, with the scope and the price agreed in writing.",
        },
      ],
    },
  },
  // Gestorías (29-dic-2026, radar del 28-dic): sin caso de cliente del sector, y
  // asi se dice. La prueba es el clasificador de Eventos Barcelona. El precio de
  // adaptarlo a clientes y trimestres no esta validado: se da el de la oferta y
  // el de un proyecto a medida, nunca uno propio. /blog/ia-para-gestorias-y-
  // asesorias explica; esta pagina vende.
  "asesorias-gestorias": {
    index: 7,
    services: ["automatizacion-procesos-ia", "implementacion-crm-gohighlevel", "kit-ia", "formacion-ia-empresas"],
    posts: [
      "ia-para-gestorias-y-asesorias",
      "clasificar-correo-con-ia",
      "automatizar-facturas-con-ia",
      "extraer-datos-pdf-con-ia",
      "rgpd-y-automatizacion-con-ia",
    ],
    es: {
      seoTitle: "Automatización con IA para gestorías y asesorías",
      metaDescription:
        "Reclamamos los documentos que faltan, leemos lo que llega al buzón y lo dejamos en la carpeta de cada cliente y trimestre, sin cambiar tu programa.",
      h1: "Automatización con IA para gestorías y asesorías",
      answer:
        "Montamos para tu gestoría el sistema que reclama a cada cliente los documentos que le faltan y archiva los que llegan. Lee el buzón, reconoce de qué cliente y de qué trimestre es cada documento, lo deja en su carpeta y avisa de lo que sigue pendiente antes de cada plazo. Los asientos, las nóminas y los modelos se quedan en el programa que ya usas, y el criterio y la presentación son de una persona. Después lo operamos nosotros y cada mes ves cuántos documentos entraron solos y cuántos hubo que revisar.",
      example: {
        title: "Así se ve el trimestre a diez días del plazo",
        label: "Panel de documentación · datos de ejemplo",
        head: ["Cliente", "Ha llegado", "Falta", "Avisos"],
        rows: [
          ["Cliente A", "Emitidas, recibidas, banco", "Nada", "0"],
          ["Cliente B", "Emitidas, recibidas", "Extracto de diciembre", "2"],
          ["Cliente C", "Emitidas", "Recibidas y extractos", "3"],
        ],
        outcome: {
          label: "Lo que recibe el equipo",
          text: "«El cliente C lleva tres avisos sin contestar: toca llamarle. En el correo de ayer del cliente B hay un PDF que no se lee bien; está apartado para que alguien lo mire.»",
        },
        note: "Datos de ejemplo, no de un cliente.",
      },
      painsTitle: "Dónde se va el trimestre",
      pains: [
        { title: "Pedir lo mismo tres veces", desc: "Facturas, extractos y contratos se reclaman uno a uno, por correo y por teléfono, y nadie tiene a la vista qué cliente va tarde." },
        { title: "Adjuntos sin nombre", desc: "Llega un correo con siete PDF desde una dirección personal y alguien tiene que averiguar de quién son, de qué trimestre y dónde van." },
        { title: "El buzón común", desc: "Fiscal, laboral, contable y avisos de la Administración entran por el mismo sitio, y una persona dedica parte de la mañana a repartirlos." },
        { title: "Todo cae en las mismas semanas", desc: "Los cierres de enero, abril, julio y octubre juntan a todos los clientes a la vez, y lo que llega el último día se contabiliza con prisa." },
      ],
      automationsTitle: "Qué automatizamos",
      automations: [
        { title: "Reclamar la documentación que falta", desc: "Cada cliente tiene su lista. El sistema sabe qué ha llegado, pide solo lo que falta, lo repite antes de cada plazo y avisa cuando toca llamar. Son reglas y avisos; casi no lleva IA." },
        { title: "Leer y archivar lo que llega", desc: "La IA reconoce qué es cada documento, de qué cliente y de qué trimestre, y lo deja en su carpeta con un nombre que se entiende. Lo ilegible o dudoso se aparta para una persona." },
        { title: "Repartir el correo", desc: "Cada mensaje, etiquetado por cliente y por tema (fiscal, laboral o contable), con su tarea abierta a quien lo lleva." },
        { title: "Respuestas en borrador", desc: "«¿Qué te tengo que mandar?», «¿me ha salido a pagar?». La IA prepara la respuesta con los datos del expediente y una persona la revisa y la envía." },
        { title: "Aviso de notificaciones y plazos", desc: "Aviso cuando hay una notificación electrónica nueva, con cliente, organismo y fecha límite. El sistema no la abre: abrirla la da por notificada, y eso lo decide una persona." },
        { title: "Alta de un cliente nuevo", desc: "Un formulario recoge los datos, crea la ficha y la carpeta, y prepara el encargo y la lista de documentos que hay que pedir." },
      ],
      background: {
        title: "De dónde sale el método",
        items: [
          { title: "Un buzón leído con IA", desc: "En Eventos Barcelona, la IA que lee su correo creó 17 de las 50 oportunidades nuevas en 7 semanas." },
          { title: "Probado con correos reales", desc: "Ese flujo tiene 211 casos de prueba, que se pasan antes de cada cambio." },
          { title: "En servidor propio", desc: "El modelo que lee el correo está en un servidor propio, así que los mensajes no salen a un proveedor de IA externo." },
        ],
        note: "Eventos Barcelona es una empresa de eventos. Todavía no tenemos publicado un caso de una gestoría: el mecanismo es el mismo y cambian las etiquetas, las carpetas y los plazos.",
      },
      care: {
        title: "Lo que hay que tocar con cuidado",
        items: [
          "Los datos son de tus clientes y tú los tratas por encargo suyo. Antes de empezar, su autorización tiene que cubrirnos como subencargados, y a cualquier otro proveedor que vaya a ver sus datos.",
          "El sistema no abre notificaciones electrónicas ni presenta modelos: lo hace una persona.",
          "Ninguna nómina ni documento sale hacia un cliente sin que alguien confirme el destinatario.",
          "Las consultas fiscales no se contestan de memoria: o el borrador enlaza la norma, o lo escribe una persona.",
        ],
      },
      metricsTitle: "Qué medimos",
      metrics: [
        "Cuántas veces hay que pedir cada documento, y a qué clientes.",
        "Con cuántos días de margen llega la documentación antes de cada plazo.",
        "Qué parte de los documentos se archiva sola y qué parte necesita a una persona.",
        "Horas al mes que se van en reclamar papeles y repartir correo, antes y después.",
      ],
      timeline:
        "Entre 4 y 8 semanas para un proyecto a medida, y 3-4 semanas para el clasificador de correo. No conviene estrenar nada en pleno cierre: enero sirve para medir, y si se monta en febrero y marzo puede estar en marcha antes del plazo del 20 de abril.",
      faqs: [
        {
          q: "¿Tenemos que cambiar de programa de contabilidad?",
          a: "No. Trabajamos alrededor del que ya usas. Lo que se puede conectar depende de si tiene API o importa ficheros, y eso se mira antes de dar un precio. Si tu programa ya lee facturas y propone asientos, te diremos que uses eso y no lo montaremos otra vez.",
        },
        {
          q: "¿Los documentos de nuestros clientes pasan por ChatGPT?",
          a: "Con el clasificador de correo en servidor propio, no: el modelo de IA lee los mensajes en ese servidor y no salen a un proveedor de IA externo. Si alguna tarea necesita otro modelo, te decimos cuál es, dónde guarda los datos y qué contrato hay que firmar antes de usarlo.",
        },
        {
          q: "¿Necesitamos permiso de nuestros clientes?",
          a: "Sí, si alguien más va a tratar sus datos por cuenta vuestra, y eso nos incluye a nosotros. El artículo 28 del RGPD pide autorización previa y por escrito, que puede ser específica o general. Mira qué dice tu contrato de encargo y confírmalo con tu delegado de protección de datos.",
        },
        {
          q: "¿A partir de qué tamaño compensa?",
          a: "Depende de cuántos correos y documentos entren, más que del número de personas. Con unos 60 correos al día en el buzón común, las horas de repartirlos no pagan la cuota del clasificador, así que ahí se empieza por reclamar la documentación. En la consultoría hacemos la cuenta con tus números, y si no sale te lo decimos.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "El clasificador de correo con IA en servidor propio cuesta desde 4.500 € + IVA de implantación y 450 € al mes + IVA de operación. Esa oferta clasifica el correo y lo lleva al CRM; archivar por cliente y trimestre y reclamar lo que falta es una adaptación que se presupuesta aparte. Un proyecto a medida va de 5.000 € a 25.000 €. El precio exacto se confirma por escrito tras la consultoría gratuita.",
        },
      ],
    },
    en: {
      seoTitle: "AI automation for accounting firms in Spain",
      metaDescription:
        "We chase missing documents, read what reaches the inbox and file it by client and quarter, without changing the accounting software your firm already uses.",
      h1: "AI automation for accounting and advisory firms",
      answer:
        "We build your firm the system that asks each client for the documents they are missing and files the ones that arrive. It reads the inbox, works out which client and which quarter each document belongs to, puts it in the right folder and flags what is still pending before each deadline. Entries, payroll and tax forms stay in the software you already use, and judgement and filing stay with a person. Then we run it, and every month you see how many documents were filed on their own and how many needed a review.",
      example: {
        title: "What the quarter looks like ten days before the deadline",
        label: "Document panel · sample data",
        head: ["Client", "Received", "Missing", "Reminders"],
        rows: [
          ["Client A", "Sales, purchases, bank", "Nothing", "0"],
          ["Client B", "Sales, purchases", "December statement", "2"],
          ["Client C", "Sales", "Purchases and statements", "3"],
        ],
        outcome: {
          label: "What the team receives",
          text: "“Client C has had three reminders without replying: time to call. Yesterday's email from client B has a PDF that cannot be read properly; it has been set aside for someone to check.”",
        },
        note: "Sample data, not from a client.",
      },
      painsTitle: "Where the quarter goes",
      pains: [
        { title: "Asking for the same thing three times", desc: "Invoices, statements and contracts are chased one by one, by email and by phone, and nobody can see at a glance which client is running late." },
        { title: "Attachments with no name", desc: "An email with seven PDFs arrives from a personal address, and someone has to work out whose they are, which quarter they belong to and where they go." },
        { title: "The shared inbox", desc: "Tax, payroll, bookkeeping and official notices all come in through the same place, and someone spends part of the morning handing them out." },
        { title: "Everything lands in the same weeks", desc: "The January, April, July and October closings bring every client in at once, and whatever arrives on the last day gets booked in a hurry." },
      ],
      automationsTitle: "What we automate",
      automations: [
        { title: "Chasing missing documents", desc: "Each client has a list. The system knows what has arrived, asks only for what is missing, repeats it before each deadline and tells you when it is time to call. It is rules and reminders, with hardly any AI." },
        { title: "Reading and filing what arrives", desc: "AI works out what each document is, which client and which quarter it belongs to, and files it under a name that makes sense. Anything illegible or doubtful is set aside for a person." },
        { title: "Handing out the email", desc: "Every message tagged by client and by topic (tax, payroll or bookkeeping), with a task opened for whoever handles it." },
        { title: "Draft replies", desc: "“What do I have to send you?”, “do I have to pay this quarter?”. AI prepares the reply from the client's file and a person reviews and sends it." },
        { title: "Alerts for notices and deadlines", desc: "An alert when there is a new electronic notice, with client, authority and deadline. The system does not open it: opening it counts as being served, and that is a person's decision." },
        { title: "Onboarding a new client", desc: "A form collects the details, creates the record and the folder, and prepares the engagement letter and the list of documents to request." },
      ],
      background: {
        title: "Where the method comes from",
        items: [
          { title: "An inbox read by AI", desc: "At Eventos Barcelona, the AI that reads its email created 17 of the 50 new opportunities in 7 weeks." },
          { title: "Tested on real emails", desc: "That flow has 211 test cases, which run before every change." },
          { title: "On its own server", desc: "The model that reads the email runs on its own server, so messages never go to an outside AI provider." },
        ],
        note: "Eventos Barcelona is an events company. We have not published a case from an accounting firm yet: the mechanism is the same, and the labels, folders and deadlines change.",
      },
      care: {
        title: "What needs careful handling",
        items: [
          "The data belongs to your clients and you process it on their behalf. Before we start, their authorisation has to cover us as sub-processors, and any other provider that will see their data.",
          "The system does not open electronic notices or file tax forms: a person does.",
          "No payslip or document goes out to a client until someone confirms the recipient.",
          "Tax questions are not answered from memory: either the draft links to the rule, or a person writes it.",
        ],
      },
      metricsTitle: "What we measure",
      metrics: [
        "How many times each document has to be requested, and from which clients.",
        "How many days before each deadline the documents arrive.",
        "What share of documents is filed automatically and what share needs a person.",
        "Hours a month spent chasing paperwork and handing out email, before and after.",
      ],
      timeline:
        "Between 4 and 8 weeks for a custom project, and 3-4 weeks for the email classifier. It is best not to launch anything in the middle of a closing: January is for measuring, and if it is built in February and March it can be running before the 20 April deadline.",
      faqs: [
        {
          q: "Do we have to change our accounting software?",
          a: "No. We work around the one you already use. What can be connected depends on whether it has an API or imports files, and we check that before giving a price. If your software already reads invoices and proposes entries, we will tell you to use that rather than build it again.",
        },
        {
          q: "Do our clients' documents go through ChatGPT?",
          a: "Not with the email classifier on your own server: the AI model reads the messages on that server and they never go to an outside AI provider. If a task needs another model, we tell you which one, where it stores the data and what contract has to be signed before using it.",
        },
        {
          q: "Do we need our clients' permission?",
          a: "Yes, if someone else is going to process their data on your behalf, and that includes us. Article 28 of the GDPR requires prior written authorisation, which can be specific or general. Check what your data processing agreement says and confirm it with your data protection officer.",
        },
        {
          q: "What size does it start to pay off at?",
          a: "It depends on how many emails and documents come in, more than on headcount. With around 60 emails a day in the shared inbox, the hours spent handing them out do not cover the classifier's monthly fee, so there we start with chasing documents. In the consultation we do the sums with your numbers, and if they do not add up we say so.",
        },
        {
          q: "How much does it cost?",
          a: "The AI email classifier on your own server costs from €4,500 + VAT to implement and €450 a month + VAT to run. That offer classifies email and takes it to the CRM; filing by client and quarter and chasing what is missing is an adaptation quoted separately. A custom project runs from €5,000 to €25,000. The exact price is confirmed in writing after the free consultation.",
        },
      ],
    },
  },
};

export const SECTOR_SLUGS = Object.keys(SECTORES);

export function getSector(slug: string, lang: Lang) {
  const s = SECTORES[slug];
  if (!s) return null;
  return { ...s[lang], index: s.index, caseClient: s.caseClient, services: s.services, posts: s.posts };
}
