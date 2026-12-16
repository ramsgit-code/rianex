import type { Lang } from "@/lib/i18n";

// ──────────────────────────────────────────────────────────────────────────
// Copia de la home (ES / EN). Orden pensado para que se entienda en segundos:
// qué hacemos (tres pasos, el primero gratis) → qué servicios damos (las
// fichas de content.ts, con sus URLs intactas) → para quién trabajamos (con
// las empresas reales y la llamada a la consultoría) → prueba y cierre.
//
// Las tareas y horas del tablero del hero son un EJEMPLO ilustrativo y la
// página lo dice; las cifras reales salen solo de casos publicados.
// ──────────────────────────────────────────────────────────────────────────

export type BoardStage = 0 | 1 | 2; // 0 llega, 1 la IA lo gestiona, 2 hecho

export type BoardTask = { title: string; area: string; hours: number; start: BoardStage };

type Chip = { name: string; href?: string };

type HomeCopy = {
  hero: {
    title: [string, string];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    note: string;
    lanes: [string, string, string];
    boardLabel: string;
    hoursLabel: string;
    tasks: BoardTask[];
    /** Placeholder y etiqueta accesible del campo de email del hero. */
    emailPlaceholder: string;
    emailLabel: string;
    /**
     * Cifras de casos propios publicados, cada una con la objeción que
     * responde (rapidez, atención, control, alcance). Nunca cifras sin caso.
     */
    proofTitle: string;
    proof: { tag: string; metric: string; label: string; client: string; href: string }[];
    logosLabel: string;
  };
  whatWeDo: {
    title: string;
    lead: string;
    steps: {
      kicker: string;
      name: string;
      chip: string;
      desc: string;
      points: string[];
      cta?: string;
    }[];
    /** Enlaces internos bajo los tres pasos: servicios, casos y guías. */
    links: { href: string; label: string }[];
  };
  services: {
    title: string;
    lead: string;
    all: string;
  };
  audience: {
    title: string;
    lead: string;
    profilesTitle: string;
    profiles: { name: string; line: string }[];
    fitTitle: string;
    fit: string[];
    sectorsTitle: string;
    /** Sectores destacados: qué duele y qué automatizamos. En ES llevan a su página de /soluciones si existe (es la que posiciona) y, si no, a su landing (/l/<nicho>, noindex); en EN, a páginas en inglés. */
    sectors: { name: string; pain: string; fix: string; href: string; link: string; note?: string }[];
    alsoTitle: string;
    also: Chip[];
    clientsTitle: string;
    clientCta: string;
    cta: { title: string; text: string; button: string; note: string };
  };
  cases: { title: string; lead: string; cta: string; read: string };
  /** Ofertas cerradas en la home: tarjetas con los datos de /ofertas. */
  offers: { title: string; lead: string; all: string; see: string; operative: string; commercial: string };
  /** Bloque de confianza: la persona detrás de Rianex, con datos de /sobre-mi. */
  founder: { kicker: string; name: string; role: string; text: string; cta: string };
  /**
   * Sección local ES «Consultoría de IA en Ávila» (keyword local, 13-dic-2026):
   * solo existe en español; la home EN no la renderiza. Precios de
   * content.ts (pricing) y ofertas.ts, siempre + IVA.
   */
  localConsulting?: {
    kicker: string;
    title: string;
    lead: string[];
    processTitle: string;
    steps: { name: string; desc: string }[];
    includesTitle: string;
    includes: string[];
    excludesTitle: string;
    excludes: string[];
    priceTitle: string;
    priceText: string;
    faq: { q: string; a: string }[];
    cta: { button: string; note: string };
    links: { href: string; label: string }[];
  };
  tools: string;
  testimonialsTitle: string;
  guides: { title: string; note?: string };
  faqTitle: string;
  close: { title: string; highlight: string; lead: string; button: string; mail: string; emailPlaceholder: string; emailLabel: string };
};

const es: HomeCopy = {
  hero: {
    title: ["Agencia de automatización con IA:", "nosotros hacemos el trabajo."],
    lead: "Somos una agencia de automatización con IA con sede en Ávila y vendemos el trabajo hecho, no otra herramienta que tu equipo tenga que aprender. Montamos agentes de IA sobre tu CRM, tu correo y tu WhatsApp que contestan a cada cliente, preparan propuestas y hacen el seguimiento y el papeleo, y después los operamos nosotros: los vigilamos, corregimos lo que falla y los mejoramos cada mes.",
    ctaPrimary: "Pide el mapa de tu proceso",
    ctaSecondary: "Ver servicios",
    note: "30 minutos · Sin coste ni compromiso",
    lanes: ["Llega", "La IA lo gestiona", "Hecho"],
    boardLabel: "Tablero de ejemplo",
    hoursLabel: "h/semana que tu equipo ya no dedica a esto",
    tasks: [
      { title: "Un lead pide precio a las 23:40", area: "Ventas", hours: 3, start: 0 },
      { title: "Un cliente quiere cita para el jueves", area: "Agenda", hours: 3, start: 0 },
      { title: "Llega un pedido por correo", area: "Operaciones", hours: 2, start: 0 },
      { title: "Llamada terminada: falta la propuesta", area: "Ventas", hours: 5, start: 1 },
      { title: "Las mismas dudas por WhatsApp", area: "Atención", hours: 6, start: 1 },
      { title: "Mañana hay 12 citas sin confirmar", area: "Agenda", hours: 3, start: 2 },
    ],
    emailPlaceholder: "Tu email de trabajo",
    emailLabel: "Tu email",
    proofTitle: "Resultados en empresas con sistema activo",
    proof: [
      { tag: "Rapidez", metric: "8 min", label: "de la llamada a la propuesta enviada; antes, 1-3 días", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
      { tag: "Correo", metric: "17", label: "de 50 oportunidades nuevas en 7 semanas, creadas por la IA que lee el correo", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
      { tag: "Control", metric: "0", label: "cambios en campañas de Meta y Google Ads sin el visto bueno de una persona", client: "Tribeca Media", href: "/casos-de-exito/tribeca-media" },
      { tag: "Datos", metric: "9 → 26%", label: "de contactos con móvil en una lista B2B, en un día", client: "Growth4U", href: "/casos-de-exito/growth4u" },
    ],
    logosLabel: "Empresas con sistema activo",
  },
  whatWeDo: {
    title: "Automatización con IA como servicio: cómo trabajamos",
    lead: "Una empresa no quiere un CRM, quiere vender más; y una herramienta, por buena que sea, sigue necesitando a alguien que la configure, la use y la vigile. Esa parte la ponemos nosotros: montamos el sistema, lo ponemos a trabajar y respondemos de que funcione mes a mes. Siempre en este orden:",
    steps: [
      {
        kicker: "Paso 1",
        name: "Consultoría gratuita",
        chip: "Gratis · 30 min",
        desc: "Buscamos contigo el cuello de botella que más dinero o tiempo te cuesta: leads que nadie contesta, propuestas que tardan días, horas copiando datos de un programa a otro. Te decimos qué resolveríamos primero, qué ganarías y cuánto costaría, y te quedas el mapa del proceso aunque no trabajemos juntos.",
        points: [
          "Dónde se te escapan clientes, citas u horas",
          "Qué resolver primero, cuánto vale y cuánto costaría",
          "El mapa por escrito, trabajemos juntos o no",
        ],
        cta: "Reservar la consultoría",
      },
      {
        kicker: "Paso 2",
        name: "Implantación",
        chip: "Unas 4 semanas",
        desc: "Montamos los agentes y las automatizaciones sobre tu CRM, tu correo, tu calendario y tu WhatsApp, para un problema concreto y con un objetivo que se pueda medir. El alcance y el precio quedan cerrados por escrito antes de empezar: la mitad al arrancar y la otra mitad a la entrega.",
        points: [
          "Hecho sobre tu proceso, no una plantilla",
          "Con las herramientas que ya usas",
          "Los datos, las cuentas y el código son tuyos",
        ],
      },
      {
        kicker: "Paso 3",
        name: "Operación gestionada",
        chip: "Cuota mensual",
        desc: "Después lo operamos nosotros, como un responsable de IA externo: revisamos lo que hacen los agentes, corregimos los fallos, controlamos lo que cuesta la IA y lo mejoramos cuando salen modelos mejores. Cada mes ves el resultado contra el punto de partida y, cuando compensa, llevamos el sistema a otra área de la empresa.",
        points: [
          "Revisión de lo que hacen los agentes y de sus errores",
          "Informe mensual del resultado y del coste",
          "Si lo dejas, te llevas el sistema documentado",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "Servicios de automatización con IA" },
      { href: "/casos-de-exito", label: "Casos de éxito de automatización" },
      { href: "/blog/automatizar-procesos-con-ia-por-donde-empezar", label: "Automatización de procesos con IA: por dónde empezar" },
      { href: "/blog/agencia-automatizacion-vs-freelance-vs-equipo-interno", label: "Agencia de automatización, freelance o equipo interno" },
      { href: "/blog/service-as-software-que-es", label: "Qué es service as software" },
    ],
  },
  services: {
    title: "Servicios de automatización con IA",
    lead: "Lo que montamos y después operamos, en dos frentes: el proceso operativo —atender, agendar, propuestas y papeleo— y el proceso comercial —captar clientes y hacer el seguimiento hasta la reunión—. El software a medida, el CRM y las auditorías son las piezas con las que lo construimos, y la formación sirve para lo que el equipo vaya a usar por su cuenta.",
    all: "Ver todos los servicios en detalle",
  },
  audience: {
    title: "Automatización con IA para empresas: para quién trabajamos",
    lead: "Pymes y empresas medianas de España y Latinoamérica que atienden, dan cita y venden cada día: agencias de marketing, empresas de eventos, clínicas y hospitales, inmobiliarias y negocios con cita previa. El sector importa menos que el proceso: si una tarea es frecuente, sigue reglas y fallar cuesta dinero, se puede automatizar.",
    profilesTitle: "Quién nos llama",
    profiles: [
      { name: "Dueños y gerentes", line: "Quieren crecer sin ampliar plantilla y saber qué automatizar primero." },
      { name: "Responsables de ventas", line: "Pierden leads por no contestar a tiempo y quieren más reuniones cada semana." },
      { name: "Operaciones y administración", line: "Pasan horas copiando datos, persiguiendo papeles y preparando informes." },
      { name: "Equipos que empiezan con la IA", line: "Ya la usan cada uno a su manera y quieren hacerlo con orden y criterio." },
    ],
    fitTitle: "Encaja si…",
    fit: [
      "tardas horas en contestar a un lead",
      "tienes contactos y presupuestos olvidados",
      "se pierden llamadas o citas",
      "el equipo repite las mismas tareas cada semana",
      "cada uno usa la IA por su cuenta, sin reglas",
    ],
    sectorsTitle: "Sectores con los que trabajamos",
    sectors: [
      {
        name: "Agencias de marketing",
        pain: "Campañas revisadas tarde, informes a mano y leads que nadie sigue a tiempo.",
        fix: "Agentes de IA que revisan Meta y Google Ads y actúan con aprobación humana, captación con scoring en GoHighLevel e informes que se hacen solos.",
        href: "/soluciones/agencias-de-marketing",
        link: "Ver la solución para agencias",
        note: "Casos: Tribeca Media y Growth4U",
      },
      {
        name: "Empresas de eventos",
        pain: "Cada propuesta tarda días y, cuando llega, el cliente ya ha pedido presupuesto a otro.",
        fix: "Propuesta en web y PDF minutos después de la llamada, correos de clientes, artistas y proveedores ordenados en el CRM y seguimiento automático.",
        href: "/soluciones/eventos",
        link: "Ver cómo lo hacemos en eventos",
        note: "Caso: Eventos Barcelona",
      },
      {
        name: "Industria y logística",
        pain: "Pedidos que entran por correo y se pasan a mano al ERP, proveedores que hay que perseguir y cuadros de mando que se montan en Excel cada semana.",
        fix: "Pedidos y documentos leídos con IA y cargados en el ERP, seguimiento de proveedores y plazos, cuadros de mando automáticos y control de muelles con cámaras.",
        href: "/soluciones/industria-logistica",
        link: "Ver cómo lo hacemos en industria",
        note: "Método de planta: Nissan y Michelin",
      },
      {
        name: "Clínicas y hospitales",
        pain: "Llamadas sin coger, citas sin confirmar y pacientes que no vuelven.",
        fix: "La agenda llena sin cargar más a recepción: respuesta al momento por WhatsApp y teléfono, precualificación por tratamiento, recordatorios y lista de espera, y cada mes revisamos qué citas se han perdido y por qué.",
        href: "/soluciones/clinicas",
        link: "Ver cómo lo hacemos en clínicas",
        note: "Caso con Growth4U",
      },
      {
        name: "Inmobiliarias",
        pain: "Los leads de los portales se enfrían antes de que alguien los llame.",
        fix: "Respuesta al momento a cada lead, cualificación por presupuesto y zona, visitas agendadas y cada operación en el CRM.",
        href: "/soluciones/inmobiliarias",
        link: "Ver cómo lo hacemos en inmobiliarias",
      },
      {
        name: "Negocios con cita previa",
        pain: "Peluquerías, estética, fisioterapia o centros deportivos: huecos vacíos por ausencias y mensajes contestados a deshoras.",
        fix: "Huecos cubiertos sin estar pendiente del móvil: agendamos a cualquier hora, confirmamos y recordamos la cita y rellenamos las cancelaciones con la lista de espera. Cada mes ves cuántos huecos se han recuperado.",
        href: "/soluciones/negocios-con-cita",
        link: "Ver cómo lo hacemos en negocios con cita",
      },
    ],
    alsoTitle: "Y también",
    also: [
      { name: "Academias y formación", href: "/soluciones/academias" },
      { name: "Talleres mecánicos" },
      { name: "Gestorías y asesorías" },
      { name: "Empresas B2B y servicios profesionales" },
      { name: "Restaurantes (control con cámaras)", href: "/l/camaras-ia-restaurantes" },
      { name: "Parkings (control con cámaras)", href: "/l/camaras-ia-parkings" },
      { name: "Supermercados (control con cámaras)", href: "/l/camaras-ia-supermercados" },
    ],
    clientsTitle: "Empresas para las que trabajamos",
    clientCta: "Ver el caso",
    cta: {
      title: "¿Tu empresa encaja?",
      text: "En 30 minutos dibujamos contigo un proceso y te llevas el mapa, aunque no trabajemos juntos.",
      button: "Pide el mapa de tu proceso",
      note: "Gratis · Sin compromiso",
    },
  },
  cases: {
    title: "Resultados reales de automatización",
    lead: "Empresas que ya lo notan en sus números.",
    cta: "Ver todos los casos",
    read: "Leer el caso",
  },
  offers: {
    title: "Ofertas cerradas",
    lead: "Trabajos con alcance, plazo y precio publicados: una implantación a precio cerrado y, en la mayoría, una cuota mensual por operarlos. Estos cuatro son los que más se piden; el resto, en la página de ofertas.",
    all: "Ver todas las ofertas",
    see: "Ver la oferta",
    operative: "Proceso operativo",
    commercial: "Proceso comercial",
  },
  founder: {
    kicker: "Quién está detrás",
    name: "Ramiro Pérez Rodero",
    role: "Ingeniero industrial · Fundador de Rianex, Ávila",
    text: "Vengo de trabajar en plantas industriales y hoy aplico ese rigor de procesos a la automatización con IA de negocios. En Rianex no entregamos el sistema y desaparecemos: nos quedamos a operarlo para empresas de España y Latinoamérica, de la operativa del día a día al proceso comercial, y cada mes respondemos del resultado.",
    cta: "Conocer a Ramiro",
  },
  localConsulting: {
    kicker: "Consultoría de IA en Ávila",
    title: "Consultoría de IA en Ávila, con implantación incluida",
    lead: [
      "Rianex tiene su sede en Ávila y la consultoría de IA es el primer paso de cada proyecto: antes de venderte una herramienta, miramos cómo trabaja tu empresa —qué entra por correo, teléfono y WhatsApp, qué se copia a mano entre programas, dónde se pierden citas, presupuestos u horas— y te decimos qué proceso conviene automatizar primero, qué ganarías y cuánto costaría. Es el mismo trabajo que hacemos para empresas de toda España y Latinoamérica, pero si estás en Ávila o en Castilla y León podemos vernos en persona y ver el proceso donde ocurre, en tu oficina o tu planta.",
      "Detrás está Ramiro Pérez Rodero, ingeniero industrial de Ávila con experiencia en plantas industriales: la consultoría parte del proceso de negocio, no de la herramienta de moda. Si lo que necesitas es que el equipo empiece a usar la IA en su día a día, también montamos el Kit IA (Claude o ChatGPT con cuentas de empresa y un asistente con vuestros documentos) y formamos por perfiles.",
    ],
    processTitle: "Cómo es el proceso",
    steps: [
      {
        name: "1 · Consultoría gratuita (30 min)",
        desc: "Dibujamos contigo un proceso y señalamos dónde se escapan clientes, citas u horas. Te quedas el mapa por escrito, aunque no trabajemos juntos; y si no compensa automatizar, te lo decimos.",
      },
      {
        name: "2 · Diseño",
        desc: "Si seguimos, el discovery deja por escrito la arquitectura, las integraciones con tu CRM, correo y calendario, el objetivo medible y el precio cerrado antes de construir nada.",
      },
      {
        name: "3 · Implantación",
        desc: "Construimos los agentes y las automatizaciones sobre las herramientas que ya usas. El primer sistema suele estar en producción en unas 4 semanas; el código y las cuentas son de tu empresa.",
      },
      {
        name: "4 · Operación gestionada",
        desc: "Una vez en marcha, lo operamos nosotros por una cuota mensual: revisamos lo que hacen los agentes, corregimos fallos, controlamos el coste de la IA y cada mes te contamos el resultado contra el punto de partida. Al equipo lo formamos en lo que vaya a usar por su cuenta.",
      },
    ],
    includesTitle: "Qué incluye la consultoría",
    includes: [
      "Revisión de un proceso real de tu empresa, presencial en Ávila o por videollamada",
      "Mapa por escrito: qué automatizar primero, qué ganarías y qué haría falta",
      "Estimación de coste y plazo antes de comprometerte a nada",
      "Si hay proyecto: diseño, implantación y, después, la operación mensual del sistema",
    ],
    excludesTitle: "Qué no incluye",
    excludes: [
      "No es una charla comercial de una herramienta concreta: trabajamos con lo que ya usas",
      "No vendemos licencias ni desarrollo de software o apps como fin en sí mismo",
      "Sin promesas de resultados sin medir antes tu punto de partida",
    ],
    priceTitle: "Cuánto cuesta",
    priceText:
      "La primera consultoría es gratuita y sin compromiso. Si después hay proyecto, el discovery (diagnóstico, arquitectura y diseño) va de 1.500 € a 15.000 € + IVA según el alcance, y la implantación completa de 5.000 € a 25.000 € + IVA. Después, operar, vigilar y mejorar el sistema se paga con una cuota mensual, publicada en cada oferta cerrada y de 1.000 € a 5.000 € al mes en los proyectos grandes. Algunos trabajos cerrados —auditorías de IA, respuesta a leads, recepción por WhatsApp— tienen precio de partida publicado desde 1.500 € + IVA en la página de ofertas. El precio exacto se confirma por escrito tras la consultoría, no antes.",
    faq: [
      {
        q: "¿Hacéis consultoría de IA presencial en Ávila?",
        a: "Sí. Rianex tiene su sede en Ávila, así que la consultoría gratuita de 30 minutos y las sesiones de diseño y formación pueden ser presenciales en tu empresa, en Ávila y alrededores. Para el resto de Castilla y León y de España trabajamos en remoto, como con nuestros clientes de Latinoamérica.",
      },
      {
        q: "¿Cuánto cuesta una consultoría de IA?",
        a: "La primera sesión de 30 minutos es gratuita: revisamos un proceso y te quedas el mapa por escrito. Si después quieres el diseño completo, el discovery va de 1.500 € a 15.000 € + IVA y la implantación de 5.000 € a 25.000 € + IVA, con el precio exacto confirmado por escrito antes de empezar. Hay trabajos cerrados con precio publicado desde 1.500 € + IVA en /ofertas.",
      },
      {
        q: "¿Trabajáis solo en Ávila?",
        a: "No. Ávila es nuestra sede y donde podemos trabajar en persona, pero la mayoría de los proyectos son en remoto para empresas de toda España y Latinoamérica: el sistema se construye sobre tu CRM, tu correo y tu WhatsApp, estés donde estés.",
      },
    ],
    cta: { button: "Pide la consultoría gratuita", note: "30 minutos · Presencial en Ávila o por videollamada · Sin compromiso" },
    links: [
      { href: "/ofertas", label: "Ofertas cerradas con precio publicado" },
      { href: "/servicios/kit-ia", label: "Kit IA para tu equipo" },
      { href: "/servicios/formacion-ia-empresas", label: "Formación en IA para empresas" },
      { href: "/sobre-mi", label: "Quién está detrás: Ramiro Pérez Rodero" },
    ],
  },
  tools: "Funciona con las herramientas que ya usas",
  testimonialsTitle: "Lo que dicen los clientes",
  guides: { title: "Antes de automatizar nada" },
  faqTitle: "Preguntas frecuentes",
  close: {
    title: "¿Más citas, más ventas",
    highlight: "o más horas libres?",
    lead: "En 30 minutos te decimos qué trabajo podemos quitarte de encima, cuánto tardaríamos en tenerlo funcionando y cuánto costaría montarlo y operarlo. Gratis, sin compromiso y con el mapa de tu proceso aunque no trabajemos juntos.",
    button: "Pide el mapa de tu proceso",
    mail: "o escríbenos a hola@rianex.es",
    emailPlaceholder: "Tu email de trabajo",
    emailLabel: "Tu email",
  },
};

const en: HomeCopy = {
  hero: {
    title: ["AI automation agency:", "we do the work for you."],
    lead: "We are an AI automation agency based in Ávila, Spain, and we sell the work done, not another tool your team has to learn. We build AI agents on your CRM, email and WhatsApp that answer every customer, prepare proposals and handle follow-up and paperwork, and then we run them: we monitor them, fix what fails and improve them every month.",
    ctaPrimary: "Get your process map",
    ctaSecondary: "See services",
    note: "30 minutes · Free, no commitment",
    lanes: ["Comes in", "AI handles it", "Done"],
    boardLabel: "Example board",
    hoursLabel: "h/week your team no longer spends on this",
    tasks: [
      { title: "A lead asks for a price at 11:40 pm", area: "Sales", hours: 3, start: 0 },
      { title: "A client wants a Thursday appointment", area: "Calendar", hours: 3, start: 0 },
      { title: "An order arrives by email", area: "Operations", hours: 2, start: 0 },
      { title: "Call finished: proposal pending", area: "Sales", hours: 5, start: 1 },
      { title: "The same WhatsApp questions", area: "Support", hours: 6, start: 1 },
      { title: "12 appointments tomorrow, unconfirmed", area: "Calendar", hours: 3, start: 2 },
    ],
    emailPlaceholder: "Your work email",
    emailLabel: "Your email",
    proofTitle: "Results at companies with a live system",
    proof: [
      { tag: "Speed", metric: "8 min", label: "from call to proposal sent; previously 1-3 days", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
      { tag: "Inbox", metric: "17", label: "of 50 new opportunities in 7 weeks, created by the AI that reads the inbox", client: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
      { tag: "Control", metric: "0", label: "changes to Meta and Google Ads campaigns without a person's sign-off", client: "Tribeca Media", href: "/casos-de-exito/tribeca-media" },
      { tag: "Data", metric: "9 → 26%", label: "of contacts with a mobile in a B2B list, in one day", client: "Growth4U", href: "/casos-de-exito/growth4u" },
    ],
    logosLabel: "Companies with a live system",
  },
  whatWeDo: {
    title: "AI automation as a service: how we work",
    lead: "A company doesn't want a CRM, it wants to sell more; and a tool, however good, still needs someone to set it up, use it and keep an eye on it. That part is ours: we build the system, put it to work and answer for it month after month. Always in this order:",
    steps: [
      {
        kicker: "Step 1",
        name: "Free consultation",
        chip: "Free · 30 min",
        desc: "We find with you the bottleneck that costs you the most money or time: leads nobody answers, proposals that take days, hours spent copying data from one program to another. We tell you what we would fix first, what you would gain and what it would cost, and you keep the process map even if we don't work together.",
        points: [
          "Where you are losing clients, appointments or hours",
          "What to fix first, what it is worth and what it would cost",
          "The map in writing, whether we work together or not",
        ],
        cta: "Book the consultation",
      },
      {
        kicker: "Step 2",
        name: "Implementation",
        chip: "About 4 weeks",
        desc: "We build the agents and automations on your CRM, email, calendar and WhatsApp, for one specific problem and with a goal that can be measured. Scope and price are fixed in writing before we start: half up front and half on delivery.",
        points: [
          "Built around your process, not a template",
          "With the tools you already use",
          "The data, the accounts and the code are yours",
        ],
      },
      {
        kicker: "Step 3",
        name: "Managed operation",
        chip: "Monthly fee",
        desc: "Then we run it, as your outside AI lead: we review what the agents do, fix failures, keep the AI bill under control and improve the system when better models come out. Every month you see the result against the starting point and, when it pays off, we take the system to another area of the business.",
        points: [
          "Review of what the agents do and their errors",
          "Monthly report on results and cost",
          "If you leave, you take the documented system with you",
        ],
      },
    ],
    links: [
      { href: "/servicios", label: "AI automation services" },
      { href: "/casos-de-exito", label: "AI automation case studies" },
      { href: "/blog/automatizar-procesos-con-ia-por-donde-empezar", label: "AI process automation: where to start" },
      { href: "/blog/service-as-software-que-es", label: "What service as software is" },
    ],
  },
  services: {
    title: "AI automation services",
    lead: "What we build and then run for you, on two fronts: your operations process —answering customers, booking, proposals and paperwork— and your sales process —winning clients and following up until the meeting—. Custom software, the CRM and audits are the pieces we build it with, and training covers whatever your team will use on its own.",
    all: "See every service in detail",
  },
  audience: {
    title: "Who we work with",
    lead: "Small and mid-sized companies in Spain and Latin America that serve customers, book appointments and sell every day: marketing agencies, event companies, clinics and hospitals, real estate agencies and appointment-based businesses. The industry matters less than the process: if a task is frequent, follows rules and costs money when it fails, it can be automated.",
    profilesTitle: "Who calls us",
    profiles: [
      { name: "Owners and managers", line: "They want to grow without hiring more people and to know what to automate first." },
      { name: "Sales leads", line: "They lose leads by not replying in time and want more meetings every week." },
      { name: "Operations and admin", line: "They spend hours copying data, chasing paperwork and preparing reports." },
      { name: "Teams starting with AI", line: "Everyone already uses it their own way and they want to do it with order and judgement." },
    ],
    fitTitle: "A good fit if…",
    fit: [
      "it takes you hours to answer a lead",
      "you have forgotten contacts and quotes",
      "calls or appointments get lost",
      "the team repeats the same tasks every week",
      "everyone uses AI on their own, with no rules",
    ],
    sectorsTitle: "Industries we work with",
    sectors: [
      {
        name: "Marketing agencies",
        pain: "Campaigns reviewed late, reports built by hand and leads nobody follows up in time.",
        fix: "AI agents that review Meta and Google Ads and act with human approval, lead capture with scoring in GoHighLevel and reports that build themselves.",
        href: "/soluciones/agencias-de-marketing",
        link: "See the solution for agencies",
        note: "Cases: Tribeca Media and Growth4U",
      },
      {
        name: "Event companies",
        pain: "Every proposal takes days and, by the time it arrives, the client has asked someone else for a quote.",
        fix: "A web and PDF proposal minutes after the call, emails from clients, artists and suppliers sorted in the CRM, and automatic follow-up.",
        href: "/soluciones/eventos",
        link: "See how we do it in events",
        note: "Case: Eventos Barcelona",
      },
      {
        name: "Manufacturing and logistics",
        pain: "Orders that arrive by email and are typed into the ERP by hand, suppliers to chase and dashboards rebuilt in Excel every week.",
        fix: "Orders and documents read with AI and loaded into the ERP, supplier and delivery-date follow-up, automatic dashboards and dock control with cameras.",
        href: "/soluciones/industria-logistica",
        link: "See how we do it in manufacturing",
        note: "Plant-floor method: Nissan and Michelin",
      },
      {
        name: "Clinics and hospitals",
        pain: "Missed calls, unconfirmed appointments and patients who never come back.",
        fix: "A full calendar without loading the front desk: instant replies on WhatsApp and phone, pre-qualification by treatment, reminders and a waiting list, and every month we review which appointments were lost and why.",
        href: "/soluciones/clinicas",
        link: "See the solution for clinics",
        note: "Case with Growth4U",
      },
      {
        name: "Real estate agencies",
        pain: "Leads from property portals go cold before anyone calls them.",
        fix: "An instant reply to every lead, qualification by budget and area, viewings booked and every deal in the CRM.",
        href: "/soluciones/inmobiliarias",
        link: "See how we do it in real estate",
      },
      {
        name: "Appointment-based businesses",
        pain: "Hair salons, beauty, physio or gyms: empty slots from no-shows and messages answered at odd hours.",
        fix: "Slots filled without watching your phone: we book at any hour, confirm and remind, and fill cancellations from the waiting list. Every month you see how many slots were recovered.",
        href: "/soluciones/negocios-con-cita",
        link: "See how we do it in appointment-based businesses",
      },
    ],
    alsoTitle: "And also",
    also: [
      { name: "Academies and training", href: "/soluciones/academias" },
      { name: "Car repair shops" },
      { name: "Accounting and advisory firms" },
      { name: "B2B companies and professional services" },
      { name: "Restaurants (camera monitoring)", href: "/servicios/control-con-camaras-ia" },
      { name: "Car parks (camera monitoring)", href: "/servicios/control-con-camaras-ia" },
      { name: "Supermarkets (camera monitoring)", href: "/servicios/control-con-camaras-ia" },
    ],
    clientsTitle: "Companies we work for",
    clientCta: "See the case",
    cta: {
      title: "Is your company a fit?",
      text: "In 30 minutes we map one of your processes with you and you keep the map, even if we don't work together.",
      button: "Get your process map",
      note: "Free · No commitment",
    },
  },
  cases: {
    title: "Real results",
    lead: "Companies that already see it in their numbers.",
    cta: "See all cases",
    read: "Read the case",
  },
  offers: {
    title: "Fixed-price offers",
    lead: "Pieces of work with published scope, timeline and price: a fixed-price implementation and, for most of them, a monthly fee for us to run it. These four are the most requested; the rest are on the offers page.",
    all: "See all offers",
    see: "See the offer",
    operative: "Operations process",
    commercial: "Sales process",
  },
  founder: {
    kicker: "Who is behind Rianex",
    name: "Ramiro Pérez Rodero",
    role: "Industrial engineer · Founder of Rianex, Ávila (Spain)",
    text: "I come from working in industrial plants, and today I apply that process rigour to AI automation for businesses. At Rianex we don't hand over a system and disappear: we stay on to run it for companies in Spain and Latin America, from day-to-day operations to the sales process, and every month we answer for the result.",
    cta: "Meet Ramiro",
  },
  tools: "Works with the tools you already use",
  testimonialsTitle: "What clients say",
  guides: { title: "Before you automate anything" },
  faqTitle: "Frequently asked questions",
  close: {
    title: "More appointments, more sales",
    highlight: "or more free hours?",
    lead: "In 30 minutes we tell you which work we can take off your plate, how long it would take to get it running and what it would cost to build and run. Free, no commitment, and you keep the map of your process even if we don't work together.",
    button: "Get your process map",
    mail: "or email us at hola@rianex.es",
    emailPlaceholder: "Your work email",
    emailLabel: "Your email",
  },
};

export const home: Record<Lang, HomeCopy> = { es, en };
