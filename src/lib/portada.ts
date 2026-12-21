import type { Lang } from "@/lib/i18n";

// ──────────────────────────────────────────────────────────────────────────
// Textos de la portada (ES / EN) desde el 16-dic-2026.
//
// Ramiro la veía con demasiada información y puso de referencia una portada
// sobria: un solo fondo oscuro, titulares tranquilos en minúscula, secciones
// numeradas y muy poco texto por bloque. Aquí manda eso:
//
//   · Una idea por bloque y una frase por idea. Si hace falta un párrafo,
//     va en la página de dentro, no aquí.
//   · La portada apunta a «automatización con IA» y a «agencia de
//     automatización con IA»: están en el H1, en el rótulo, en el H2 de los
//     trabajos y en las preguntas. No hace falta repetirlas más.
//   · Las cifras son las de casos publicados (casos.ts), con su cliente.
//     Nada de cifras sin caso ni de precios: el precio se cierra en la
//     consultoría. Desde el 18-dic, cifras de resultado que se entienden
//     sin contexto (tiempo, oportunidades, «×3», 24/7); el «0 cambios sin
//     visto bueno» de Tribeca queda en el bloque del trabajo 04 y su caso.
//   · El trabajo 04 (responsable de IA externo) es el que más pesa: es lo
//     que Rianex hace hoy en Tribeca Media y en Growth4U.
//
// Los nombres y resultados de los cuatro trabajos salen de content.ts
// (servicios.groups); aquí solo están los enlaces a sus piezas. Las
// preguntas salen de content.ts (faq.items), que también alimenta el
// FAQPage. home.ts conserva lo que usan otras páginas (Ávila, landings).
// ──────────────────────────────────────────────────────────────────────────

/**
 * `label` es el nombre del servicio (lo usan el MCP y la portada en Markdown).
 * `task` es la tarea concreta que se ve en la portada: que se entienda que se
 * automatiza sin conocer el nombre del servicio.
 */
type Enlace = { href: string; label: string; task?: string };

export type PortadaCopy = {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    lead: string;
    cta: string;
    secondary: string;
    note: string;
    proofs: { metric: string; label: string; client: string; href: string }[];
    logosLabel: string;
  };
  jobs: {
    label: string;
    title: string;
    lead: string;
    /** Piezas de cada trabajo (id del grupo en content.ts): fichas de /servicios. */
    pieces: Record<string, Enlace[]>;
    /** Solo en el trabajo 04. */
    featured: { badge: string; note: string; cta: string; link: Enlace };
    all: string;
  };
  steps: {
    label: string;
    title: string;
    items: { name: string; chip: string; desc: string }[];
    cta: string;
    toolsLabel: string;
    tools: string;
    linksLabel: string;
    links: Enlace[];
  };
  voices: { label: string; title: string; cta: string };
  founder: { label: string; name: string; role: string; text: string; cta: string; local?: Enlace };
  faq: { label: string; title: string; more: string };
  close: {
    title: string;
    lead: string;
    button: string;
    mail: string;
    emailPlaceholder: string;
    emailLabel: string;
  };
};

const es: PortadaCopy = {
  hero: {
    eyebrow: "Agencia de automatización con IA",
    title: "Automatización con\u00a0IA para\u00a0empresas.",
    highlight: "Nosotros hacemos el trabajo.",
    lead: "Atender a tus clientes, seguir cada oportunidad y sacar el papeleo: ese trabajo queda hecho. Lo hacen agentes de IA que montamos y operamos nosotros, mes a mes, con cuotas desde 190 €. Un comercial cuesta unos 2.000 € al mes.",
    cta: "Reservar la consultoría gratuita",
    secondary: "Ver casos reales",
    note: "30 minutos · Sin coste ni compromiso",
    proofs: [
      {
        metric: "8 min",
        label: "para enviar una propuesta tras la llamada. Antes tardaban de 1 a 3 días.",
        client: "Eventos Barcelona",
        href: "/casos-de-exito/eventos-barcelona",
      },
      {
        metric: "17",
        label: "oportunidades de venta que la IA sacó sola del correo en 7 semanas.",
        client: "Eventos Barcelona",
        href: "/casos-de-exito/eventos-barcelona",
      },
      {
        metric: "×3",
        label: "contactos con móvil para llamar, en un solo día: del 9 % al 26 %.",
        client: "Kintai, con Growth4U",
        href: "/casos-de-exito/kintai",
      },
      {
        metric: "24/7",
        label: "respuesta por WhatsApp y cita en la agenda, sin pasar por recepción.",
        client: "Hospital Capilar, con Growth4U",
        href: "/casos-de-exito/hospital-capilar",
      },
    ],
    logosLabel: "Empresas con sistema activo",
  },
  jobs: {
    label: "Qué automatizamos",
    title: "Cuatro trabajos que automatizamos con IA.",
    lead: "Tú eliges el resultado. Nosotros montamos el sistema, lo operamos y respondemos de que funcione.",
    pieces: {
      atender: [
        { href: "/servicios/agente-ia-whatsapp", label: "Agentes de IA para WhatsApp y voz", task: "Contestar WhatsApp y teléfono a cualquier hora" },
        { href: "/servicios/embudo-de-captacion", label: "Embudo de captación", task: "Puntuar los leads de tus anuncios y dar cita a los que encajan" },
        { href: "/servicios/creacion-de-webs", label: "Creación de webs", task: "Hacer la web y conectar sus formularios al CRM" },
      ],
      seguimiento: [
        { href: "/servicios/outbound-b2b", label: "Outbound B2B", task: "Buscar empresas que encajan y escribirles por email y LinkedIn" },
        { href: "/servicios/generador-de-propuestas", label: "Generador de propuestas", task: "Sacar la propuesta el mismo día de la llamada" },
        { href: "/servicios/implementacion-crm-gohighlevel", label: "Implantación de CRM", task: "Tener cada oportunidad y su siguiente paso en un solo CRM" },
      ],
      operaciones: [
        { href: "/servicios/automatizacion-procesos-ia", label: "Automatización de procesos con IA", task: "Copiar datos, contestar lo mismo y perseguir pendientes" },
        { href: "/servicios/desarrollo-software-a-medida", label: "Software a medida", task: "Convertir la hoja de cálculo crítica en una aplicación" },
        { href: "/servicios/integracion-gohighlevel-hubspot", label: "Integraciones", task: "Conectar el CRM con la web, la agenda y la facturación" },
      ],
      responsable: [
        { href: "/servicios/asesoramiento-ia", label: "Asesoramiento en IA", task: "Decidir qué automatizar y en qué orden" },
        { href: "/servicios/ia-selectiva", label: "IA selectiva", task: "Medir lo que cuesta tu IA y pasar a reglas lo que no la necesita" },
      ],
    },
    featured: {
      badge: "Para quien ya tiene IA en marcha",
      note: "Es el trabajo que hacemos hoy en Tribeca Media y en Growth4U, dos agencias con plataforma propia de agentes.",
      cta: "Cuéntanos qué IA tienes",
      link: { href: "/soluciones/agencias-de-marketing", label: "Equipo de IA para agencias" },
    },
    all: "Ver los cuatro trabajos",
  },
  steps: {
    label: "Cómo trabajamos",
    title: "Consultoría, implantación y operación mensual.",
    items: [
      {
        name: "Consultoría gratuita",
        chip: "Gratis · 30 min",
        desc: "Dibujamos contigo un proceso y te decimos qué automatizar primero y cuánto costaría. El mapa te lo quedas.",
      },
      {
        name: "Implantación",
        chip: "Unas 4 semanas",
        desc: "Lo montamos sobre las herramientas que ya usas, con objetivo y precio cerrados: mitad al empezar, mitad a la entrega.",
      },
      {
        name: "Operación gestionada",
        chip: "Cuota mensual",
        desc: "Lo operamos nosotros y cada mes te enseñamos el resultado y el coste. Si lo dejas, te llevas el sistema documentado.",
      },
    ],
    cta: "Reservar la consultoría",
    toolsLabel: "Trabajamos con",
    tools: "Claude · OpenAI · n8n · Make · GoHighLevel · HubSpot · WhatsApp · Vapi",
    linksLabel: "Para leer antes",
    links: [
      { href: "/blog/automatizar-procesos-con-ia-por-donde-empezar", label: "Automatización de procesos con IA: por dónde empezar" },
      { href: "/blog/service-as-software-que-es", label: "Qué es service as software" },
      { href: "/blog/agencia-automatizacion-vs-freelance-vs-equipo-interno", label: "Agencia, freelance o equipo interno" },
    ],
  },
  voices: {
    label: "Clientes",
    title: "Lo cuentan ellos.",
    // {nota} y {n} salen de src/lib/resenas.ts
    cta: "{nota} de 5 en Sortlist · {n} reseñas",
  },
  founder: {
    label: "Quién está detrás",
    name: "Ramiro Pérez Rodero",
    role: "Ingeniero industrial · Fundador de Rianex, Ávila",
    text: "Vengo de trabajar en plantas industriales y aplico ese rigor de procesos a la automatización con IA. En Rianex no entregamos el sistema y desaparecemos: nos quedamos a operarlo.",
    cta: "Conocer a Ramiro",
    local: { href: "/consultoria-ia-avila", label: "Consultoría de IA en Ávila" },
  },
  faq: {
    label: "Preguntas",
    title: "Preguntas sobre automatización con IA.",
    more: "Ver las demás preguntas",
  },
  close: {
    title: "¿Qué trabajo te quitamos primero?",
    lead: "En 30 minutos te decimos qué automatizar primero, cuánto tardaría y cuánto costaría. Gratis, y el mapa de tu proceso te lo quedas.",
    button: "Pide el mapa de tu proceso",
    mail: "o escríbenos a hola@rianex.es",
    emailPlaceholder: "Tu email de trabajo",
    emailLabel: "Tu email",
  },
};

const en: PortadaCopy = {
  hero: {
    eyebrow: "AI automation agency",
    title: "AI automation for\u00a0businesses.",
    highlight: "We do the work.",
    lead: "Answering your customers, following up every opportunity, handling the paperwork: that work gets done. AI agents we build and run for you do it, month after month, with fees from €190. A sales rep costs about €2,000 a month.",
    cta: "Book the free consultation",
    secondary: "See real cases",
    note: "30 minutes · No cost, no commitment",
    proofs: [
      {
        metric: "8 min",
        label: "to send a proposal after the call. It used to take 1 to 3 days.",
        client: "Eventos Barcelona",
        href: "/casos-de-exito/eventos-barcelona",
      },
      {
        metric: "17",
        label: "sales opportunities the AI pulled from the inbox on its own in 7 weeks.",
        client: "Eventos Barcelona",
        href: "/casos-de-exito/eventos-barcelona",
      },
      {
        metric: "×3",
        label: "contacts with a mobile to call, in a single day: from 9% to 26%.",
        client: "Kintai, with Growth4U",
        href: "/casos-de-exito/kintai",
      },
      {
        metric: "24/7",
        label: "replies on WhatsApp and bookings in the calendar, without going through reception.",
        client: "Hospital Capilar, with Growth4U",
        href: "/casos-de-exito/hospital-capilar",
      },
    ],
    logosLabel: "Companies with a live system",
  },
  jobs: {
    label: "What we automate",
    title: "Four jobs we automate with AI.",
    lead: "You choose the result. We build the system, run it and answer for it working.",
    pieces: {
      atender: [
        { href: "/servicios/agente-ia-whatsapp", label: "AI agents for WhatsApp and voice", task: "Answer WhatsApp and phone calls at any hour" },
        { href: "/servicios/embudo-de-captacion", label: "Lead capture funnel", task: "Score the leads from your ads and book the ones that fit" },
        { href: "/servicios/creacion-de-webs", label: "Websites", task: "Build the website and connect its forms to the CRM" },
      ],
      seguimiento: [
        { href: "/servicios/outbound-b2b", label: "B2B outbound", task: "Find companies that fit and write to them by email and LinkedIn" },
        { href: "/servicios/generador-de-propuestas", label: "Proposal generator", task: "Send the proposal the same day as the call" },
        { href: "/servicios/implementacion-crm-gohighlevel", label: "CRM implementation", task: "Keep every opportunity and its next step in one CRM" },
      ],
      operaciones: [
        { href: "/servicios/automatizacion-procesos-ia", label: "AI process automation", task: "Copy data, answer the usual questions and chase pending items" },
        { href: "/servicios/desarrollo-software-a-medida", label: "Custom software", task: "Turn the critical spreadsheet into an application" },
        { href: "/servicios/integracion-gohighlevel-hubspot", label: "Integrations", task: "Connect the CRM to the website, calendar and invoicing" },
      ],
      responsable: [
        { href: "/servicios/asesoramiento-ia", label: "AI advisory", task: "Decide what to automate and in what order" },
        { href: "/servicios/ia-selectiva", label: "Selective AI", task: "Measure what your AI costs and move to rules what does not need it" },
      ],
    },
    featured: {
      badge: "For teams that already run AI",
      note: "It is the work we do today at Tribeca Media and Growth4U, two agencies with their own agent platform.",
      cta: "Tell us what AI you have",
      link: { href: "/soluciones/agencias-de-marketing", label: "AI team for agencies" },
    },
    all: "See the four jobs",
  },
  steps: {
    label: "How we work",
    title: "Consultation, implementation and monthly operation.",
    items: [
      {
        name: "Free consultation",
        chip: "Free · 30 min",
        desc: "We map one process with you and tell you what to automate first and what it would cost. The map is yours to keep.",
      },
      {
        name: "Implementation",
        chip: "About 4 weeks",
        desc: "We build it on the tools you already use, with a fixed goal and price: half up front, half on delivery.",
      },
      {
        name: "Managed operation",
        chip: "Monthly fee",
        desc: "We run it and every month we show you the result and the cost. If you leave, you keep the documented system.",
      },
    ],
    cta: "Book the consultation",
    toolsLabel: "We work with",
    tools: "Claude · OpenAI · n8n · Make · GoHighLevel · HubSpot · WhatsApp · Vapi",
    linksLabel: "Worth reading first",
    links: [
      { href: "/blog/automatizar-procesos-con-ia-por-donde-empezar", label: "AI process automation: where to start" },
      { href: "/blog/service-as-software-que-es", label: "What service as software is" },
      { href: "/blog/agencia-automatizacion-vs-freelance-vs-equipo-interno", label: "Agency, freelancer or in-house team" },
    ],
  },
  voices: {
    label: "Clients",
    title: "In their words.",
    cta: "{nota} out of 5 on Sortlist · {n} reviews",
  },
  founder: {
    label: "Who is behind it",
    name: "Ramiro Pérez Rodero",
    role: "Industrial engineer · Founder of Rianex, Ávila (Spain)",
    text: "I come from working in industrial plants and I bring that process discipline to AI automation. At Rianex we don't hand over the system and disappear: we stay to run it.",
    cta: "Meet Ramiro",
  },
  faq: {
    label: "Questions",
    title: "Questions about AI automation.",
    more: "See the other questions",
  },
  close: {
    title: "Which job do we take off your plate first?",
    lead: "In 30 minutes we tell you what to automate first, how long it would take and what it would cost. Free, and the map of your process is yours to keep.",
    button: "Get your process map",
    mail: "or email us at hola@rianex.es",
    emailPlaceholder: "Your work email",
    emailLabel: "Your email",
  },
};

export const portada: Record<Lang, PortadaCopy> = { es, en };
