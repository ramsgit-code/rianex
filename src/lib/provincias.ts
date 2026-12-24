// Páginas locales de Castilla y León (21-dic-2026): «automatización burgos»,
// «automatización con ia valladolid»… Solo en español. Ávila no está aquí:
// tiene su página propia, /consultoria-ia-avila, y la portada la enlaza.
//
// Cada provincia lleva su texto, sus ejemplos y sus preguntas: si fueran la
// misma página con otro nombre, Google las trataría como páginas puerta. Lo
// común (cómo trabajamos, casos, ayudas) lo pinta la vista una sola vez.
// No se nombran empresas de la provincia ni se inventan clientes allí: los
// casos que se enlazan son los publicados en /casos-de-exito.

export type EjemploProvincia = {
  titulo: string;
  texto: string;
  href: string;
  enlace: string;
  /** Servicio cuya pantalla se enseña cuando el enlace va a un sector. */
  pantalla?: string;
};

export type Provincia = {
  slug: string;
  nombre: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: [string, string];
  ejemplosTitulo: string;
  ejemplos: [EjemploProvincia, EjemploProvincia, EjemploProvincia];
  faq: { q: string; a: string }[];
};

export const PROVINCIA_PATH = (slug: string) => `/automatizacion-ia-${slug}`;
export const CYL_PATH = "/automatizacion-ia-castilla-y-leon";

export const PROVINCIAS: Provincia[] = [
  {
    slug: "burgos",
    nombre: "Burgos",
    seoTitle: "Automatización con IA en Burgos",
    metaDescription:
      "Automatización con IA para empresas de Burgos: pedidos, presupuestos, atención por WhatsApp y procesos de planta. Consultoría gratis y precio cerrado.",
    h1: "Automatización con IA para empresas de Burgos",
    lead: [
      "Burgos es una provincia de fábrica y de oficina técnica: componentes de automoción, alimentación, y en Aranda y la Ribera, el vino. En esas empresas el trabajo que se repite no está en la línea, que ya está automatizada, sino alrededor de ella: pedidos que llegan por correo y se teclean en el ERP, presupuestos que se rehacen a mano, partes de incidencias en papel y clientes que preguntan lo mismo cada semana.",
      "Eso es lo que automatizamos. Empezamos por un proceso, lo dejamos funcionando sobre los programas que ya usáis y después lo operamos nosotros cada mes, para que no dependa de que alguien de la empresa tenga tiempo de mantenerlo.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Burgos",
    ejemplos: [
      {
        titulo: "Pedidos que entran por correo",
        texto: "La IA lee el pedido o el PDF del cliente, comprueba referencias y cantidades y lo deja cargado para que una persona lo confirme. Se acaba teclear lo mismo dos veces.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
      {
        titulo: "La hoja de cálculo de planta, convertida en aplicación",
        texto: "El Excel de producción, calidad o mantenimiento que solo entiende una persona pasa a ser una aplicación con permisos, historial y avisos, conectada al ERP.",
        href: "/servicios/desarrollo-software-a-medida",
        enlace: "Software de operaciones a medida",
      },
      {
        titulo: "Bodegas y distribución: cada cliente, en el CRM",
        texto: "Distribuidores, tiendas y restaurantes con su historial de pedidos y un recordatorio cuando toca volver a llamar, en vez de una agenda en la cabeza del comercial.",
        href: "/servicios/implementacion-crm-gohighlevel",
        enlace: "Implantación de CRM",
      },
    ],
    faq: [
      {
        q: "¿Trabajáis con empresas de Burgos y de Aranda de Duero?",
        a: "Sí. La consultoría gratuita es por videollamada y, si para entender el proceso hace falta verlo en la planta o en la bodega, vamos. Rianex está en Ávila y Burgos queda dentro de Castilla y León, que es donde más trabajamos en persona.",
      },
      {
        q: "¿Se puede automatizar sin cambiar de ERP?",
        a: "En casi todos los casos, sí. Lo habitual es leer y escribir en el ERP que ya tenéis, por su API o por sus importaciones, y poner la IA en lo que hoy se hace a mano antes o después de él. Cambiar de ERP solo tiene sentido si el actual no deja sacar los datos.",
      },
      {
        q: "¿Hay ayudas para una empresa de Burgos?",
        a: "La Junta, a través del ICE, tiene ayudas de digitalización para empresas de Castilla y León. La convocatoria para microempresas solo cubre proyectos pagados en 2026; en la página de la ayuda contamos qué cubre y qué hacer si vuelve a abrirse.",
      },
    ],
  },
  {
    slug: "valladolid",
    nombre: "Valladolid",
    seoTitle: "Automatización con IA en Valladolid",
    metaDescription:
      "Automatización con IA para empresas de Valladolid: atención a clientes, seguimiento comercial, papeleo y procesos de industria. Consultoría gratis.",
    h1: "Automatización con IA para empresas de Valladolid",
    lead: [
      "Valladolid concentra la administración de la comunidad, buena parte de la industria del automóvil y su cadena de proveedores, un parque tecnológico en Boecillo y muchas empresas de servicios: asesorías, despachos, clínicas, ingenierías, academias. Son empresas con mucho trámite y con clientes que esperan respuesta el mismo día.",
      "En ese tipo de empresa la IA rinde donde hay volumen y reglas claras: contestar y dar cita, preparar la propuesta después de una llamada, ordenar el correo que entra y sacar los documentos que se hacen siempre igual. Lo montamos sobre vuestras herramientas y lo operamos nosotros después.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Valladolid",
    ejemplos: [
      {
        titulo: "Asesorías y despachos: el correo, ordenado solo",
        texto: "Cada correo que entra se clasifica por cliente y tipo de asunto, se abre la tarea en el CRM y lo urgente avisa. Nadie pierde la mañana repartiendo la bandeja.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
      {
        titulo: "Propuesta enviada el mismo día de la llamada",
        texto: "Después de hablar con el cliente se rellena un formulario corto y la propuesta sale con vuestra plantilla, lista para revisar. En Eventos Barcelona pasó de tardar días a 8 minutos.",
        href: "/servicios/generador-de-propuestas",
        enlace: "Generador de propuestas",
      },
      {
        titulo: "Proveedores de automoción: informes y documentación",
        texto: "Los informes de calidad, las fichas y la documentación que pide cada cliente se generan desde los datos de producción, en vez de montarse a mano cada mes.",
        href: "/servicios/desarrollo-software-a-medida",
        enlace: "Software de operaciones a medida",
      },
    ],
    faq: [
      {
        q: "¿Podéis venir a vernos a Valladolid?",
        a: "Sí. La primera consultoría es por videollamada, porque en 30 minutos basta para ver un proceso. Si el proyecto sigue y conviene verlo donde ocurre, vamos a la empresa: desde Ávila Valladolid queda cerca.",
      },
      {
        q: "¿Qué tamaño de empresa necesita esto?",
        a: "Funciona desde empresas de cinco o seis personas en adelante, siempre que haya un proceso con volumen: muchos correos, muchas citas, muchas propuestas o muchos pedidos. Si el volumen no compensa, te lo decimos en la consultoría.",
      },
      {
        q: "¿Los datos de mis clientes salen de la empresa?",
        a: "Se queda todo en vuestras cuentas: CRM, correo y documentos son vuestros. Cuando la IA tiene que leer datos sensibles se usa un modelo con condiciones de empresa o uno en un servidor propio, y lo dejamos escrito en el diseño antes de construir.",
      },
    ],
  },
  {
    slug: "leon",
    nombre: "León",
    seoTitle: "Automatización con IA en León",
    metaDescription:
      "Automatización con IA para empresas de León y El Bierzo: atención por WhatsApp, citas, seguimiento comercial y procesos internos. Consultoría gratis.",
    h1: "Automatización con IA para empresas de León",
    lead: [
      "León tiene un tejido muy repartido: empresas tecnológicas y de ciberseguridad alrededor del INCIBE y la universidad, industria farmacéutica y veterinaria, agroalimentación en El Bierzo y la montaña, y en la capital y Ponferrada mucho comercio, turismo y servicios de salud. Empresas distintas con un problema común: atender bien con equipos pequeños.",
      "Automatizar aquí suele empezar por lo que llega de fuera: el WhatsApp, el teléfono, el formulario de la web. La IA contesta, filtra y deja la cita o la oportunidad en el CRM, y el equipo dedica su tiempo a lo que solo puede hacer una persona.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de León",
    ejemplos: [
      {
        titulo: "Clínicas y centros de salud: WhatsApp y citas",
        texto: "El paciente pregunta por WhatsApp a cualquier hora, recibe respuesta y sale con la cita puesta; el día antes le llega el recordatorio. En Hospital Capilar, con Growth4U, funcionaba 24/7.",
        href: "/servicios/agente-ia-whatsapp",
        enlace: "Agentes de IA para WhatsApp",
      },
      {
        titulo: "Turismo y alojamientos: consultas y reservas",
        texto: "Disponibilidad, precios y preguntas de siempre se contestan solas en castellano o en inglés, y la reserva entra directamente en el sistema que ya usáis.",
        href: "/soluciones/negocios-con-cita",
        pantalla: "agente-ia-whatsapp",
        enlace: "Automatización para negocios con cita",
      },
      {
        titulo: "Empresas técnicas: vender sin dejar oportunidades",
        texto: "Cada contacto de una feria, la web o LinkedIn entra en el CRM con su siguiente paso, y el seguimiento sale solo hasta que contesta.",
        href: "/servicios/outbound-b2b",
        enlace: "Prospección B2B",
      },
    ],
    faq: [
      {
        q: "¿Trabajáis también en El Bierzo?",
        a: "Sí, en toda la provincia. La consultoría y el seguimiento son por videollamada y, cuando un proyecto lo pide, vamos a la empresa. La distancia no cambia el precio de la consultoría, que es gratuita.",
      },
      {
        q: "¿La IA contesta igual de bien que una persona?",
        a: "Contesta bien lo que se repite y tiene respuesta clara: horarios, precios, disponibilidad, cómo pedir cita. Lo que no sabe o es delicado lo pasa a una persona con la conversación ya resumida. Esa frontera se decide contigo antes de ponerla en marcha.",
      },
      {
        q: "¿Cuánto tarda en estar funcionando?",
        a: "El primer sistema suele estar en producción en unas cuatro semanas desde que se cierra el diseño. Los trabajos cerrados, como la recepción por WhatsApp de una clínica, tienen plazo y precio publicados en la página de ofertas.",
      },
    ],
  },
  {
    slug: "salamanca",
    nombre: "Salamanca",
    seoTitle: "Automatización con IA en Salamanca",
    metaDescription:
      "Automatización con IA para empresas de Salamanca: academias, clínicas, hostelería, ibérico y servicios. Atención, citas y papeleo que se hacen solos.",
    h1: "Automatización con IA para empresas de Salamanca",
    lead: [
      "Salamanca vive de la universidad, del turismo y de los servicios, y en la provincia, del campo y del ibérico de Guijuelo. Hay muchas academias, clínicas, restaurantes, alojamientos e industrias cárnicas, casi todas con equipos pequeños que atienden, venden y hacen el papeleo a la vez.",
      "En esas empresas un agente de IA no sustituye a nadie: quita lo que interrumpe. Contesta las preguntas de siempre, da la cita o la plaza, recuerda los pagos y prepara los documentos, y lo operamos nosotros para que el equipo no tenga que aprender otra herramienta.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Salamanca",
    ejemplos: [
      {
        titulo: "Academias: matrículas y alumnos sin perseguirlos",
        texto: "El interesado pregunta, recibe la información del curso y reserva la prueba o la matrícula; los recordatorios de pago y de clase salen solos.",
        href: "/soluciones/academias",
        pantalla: "agente-ia-whatsapp",
        enlace: "Automatización para academias",
      },
      {
        titulo: "Industria cárnica y agroalimentaria: pedidos y clientes",
        texto: "Pedidos de tiendas y distribuidores leídos del correo, cargados para confirmar, y cada cliente con su historial y su próximo pedido previsto en el CRM.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
      {
        titulo: "Hostelería: control de barra y caja con cámaras",
        texto: "Una cámara y un modelo de visión cuentan lo que se sirve y lo comparan con lo que pasa por el TPV, para ver dónde se escapa dinero sin revisar horas de vídeo.",
        href: "/servicios/control-con-camaras-ia",
        enlace: "Control con cámaras e IA",
      },
    ],
    faq: [
      {
        q: "¿Atendéis empresas de Salamanca en persona?",
        a: "La consultoría es por videollamada y, cuando el proyecto pide ver el proceso en el local, la academia o la fábrica, vamos. Rianex está en Ávila, a menos de una hora y media de Salamanca.",
      },
      {
        q: "¿Funciona para un negocio pequeño?",
        a: "Sí, si hay un proceso con volumen: muchas consultas iguales, muchas citas o muchos pedidos. Para negocios pequeños hay trabajos cerrados con precio publicado, que se pagan una vez y una cuota mensual baja por operarlos.",
      },
      {
        q: "¿Y si los alumnos o clientes escriben en otros idiomas?",
        a: "El agente contesta en el idioma en que le escriben. En una ciudad con tantos estudiantes de fuera es de lo primero que se nota.",
      },
    ],
  },
  {
    slug: "segovia",
    nombre: "Segovia",
    seoTitle: "Automatización con IA en Segovia",
    metaDescription:
      "Automatización con IA para empresas de Segovia: restaurantes, alojamientos, agroalimentación y servicios. Reservas, atención y papeleo automáticos.",
    h1: "Automatización con IA para empresas de Segovia",
    lead: [
      "Segovia está a media hora de Madrid en tren y vive mucho del visitante: restaurantes, asadores, alojamientos rurales, bodegas y tiendas, además de una industria agroalimentaria fuerte, sobre todo del porcino. Son negocios con picos de trabajo enormes en fines de semana y puentes y con el mismo equipo el resto del año.",
      "Lo que más rinde aquí es que nadie tenga que estar pegado al teléfono: reservas, preguntas y cambios se resuelven solos, y el equipo atiende a quien ya está dentro. Lo montamos con lo que ya usáis y lo operamos nosotros.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Segovia",
    ejemplos: [
      {
        titulo: "Restaurantes y asadores: reservas por WhatsApp",
        texto: "El cliente pide mesa, el agente mira la disponibilidad, la confirma y manda el recordatorio. Los cambios y anulaciones también, sin que el teléfono interrumpa el servicio.",
        href: "/servicios/agente-ia-whatsapp",
        enlace: "Agentes de IA para WhatsApp",
      },
      {
        titulo: "Alojamientos rurales: consultas en cualquier idioma",
        texto: "Precios, disponibilidad, cómo llegar o si se admiten mascotas, contestado a cualquier hora y en el idioma del cliente, con la reserva entrando en vuestro sistema.",
        href: "/soluciones/negocios-con-cita",
        pantalla: "agente-ia-whatsapp",
        enlace: "Automatización para negocios con cita",
      },
      {
        titulo: "Agroalimentaria: pedidos de tiendas y restaurantes",
        texto: "Los pedidos de clientes que llegan por correo o WhatsApp se leen y se dejan listos para confirmar, y cada cliente tiene su historial en el CRM.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
    ],
    faq: [
      {
        q: "¿Os desplazáis a Segovia?",
        a: "Sí cuando el proyecto lo necesita. La consultoría gratuita es por videollamada y las visitas para ver el proceso se hacen desde Ávila, que está al lado.",
      },
      {
        q: "¿Puede gestionar las reservas de fin de semana sin nadie?",
        a: "Puede contestar, ofrecer huecos y confirmar a cualquier hora, con las reglas que pongáis: grupos grandes, menús cerrados o mesas especiales pasan a una persona. Todo queda en el registro de reservas que ya usáis.",
      },
      {
        q: "¿Cuánto cuesta para un restaurante?",
        a: "Hay trabajos cerrados con precio publicado en la página de ofertas: se paga la implantación una vez y una cuota mensual por operarlo. En la consultoría te decimos si a tu volumen le compensa.",
      },
    ],
  },
  {
    slug: "palencia",
    nombre: "Palencia",
    seoTitle: "Automatización con IA en Palencia",
    metaDescription:
      "Automatización con IA para empresas de Palencia: proveedores de automoción, galleteras, agroalimentaria y servicios. Procesos y papeleo que se hacen solos.",
    h1: "Automatización con IA para empresas de Palencia",
    lead: [
      "Palencia tiene la fábrica de Renault en Villamuriel y los proveedores que trabajan para ella, la industria galletera de Aguilar de Campoo, mucha agroalimentación y un campo de cereal grande. Empresas industriales donde la administración, las compras y la calidad se llevan con menos gente de la que haría falta.",
      "Ahí la automatización con IA va a la oficina, no a la línea: documentación de calidad, pedidos, albaranes, facturas de proveedor y la hoja de cálculo que solo sabe actualizar una persona. Lo dejamos funcionando y lo operamos nosotros cada mes.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Palencia",
    ejemplos: [
      {
        titulo: "Albaranes y facturas de proveedor, leídos solos",
        texto: "La IA lee cada albarán o factura, lo cruza con el pedido y deja para revisar solo lo que no cuadra. El resto entra en la contabilidad sin teclearlo.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
      {
        titulo: "Calidad y trazabilidad en una aplicación",
        texto: "Los registros de calidad y lote que hoy van en papel o en Excel pasan a una aplicación con historial, firmas y avisos, lista para enseñar en una auditoría.",
        href: "/servicios/desarrollo-software-a-medida",
        enlace: "Software de operaciones a medida",
      },
      {
        titulo: "Agricultura y cooperativas: avisos y documentos",
        texto: "Socios y clientes reciben por WhatsApp avisos de entregas, liquidaciones y plazos, y las preguntas de siempre se contestan solas.",
        href: "/servicios/agente-ia-whatsapp",
        enlace: "Agentes de IA para WhatsApp",
      },
    ],
    faq: [
      {
        q: "¿Trabajáis con empresas de Palencia?",
        a: "Sí. La consultoría es por videollamada y, si el proceso hay que verlo en la planta o en la oficina, vamos. Trabajamos en toda Castilla y León desde Ávila.",
      },
      {
        q: "¿Esto sirve para un proveedor pequeño de automoción?",
        a: "Sirve precisamente ahí: los clientes grandes piden mucha documentación y el proveedor pequeño la prepara con la misma gente que hace todo lo demás. Automatizar su preparación es de lo que antes se paga.",
      },
      {
        q: "¿Qué pasa si la IA se equivoca con un albarán?",
        a: "Lo que no cuadra no entra solo: queda en una lista para que una persona lo revise. Al principio se revisa todo, y la revisión se va quitando cuando los números enseñan que acierta.",
      },
    ],
  },
  {
    slug: "zamora",
    nombre: "Zamora",
    seoTitle: "Automatización con IA en Zamora",
    metaDescription:
      "Automatización con IA para empresas de Zamora: queserías, bodegas de Toro, ganadería, comercio y servicios. Pedidos, atención y papeleo automáticos.",
    h1: "Automatización con IA para empresas de Zamora",
    lead: [
      "En Zamora pesan la agroalimentación, el queso zamorano, el vino de Toro y la ganadería, junto con el comercio y los servicios de la capital y de Benavente. Muchas son empresas familiares, con poca gente y con el mismo problema: cuesta encontrar a alguien que se ocupe de la parte administrativa y comercial.",
      "Un sistema con IA cubre parte de ese hueco: lee pedidos, contesta a clientes, hace el seguimiento de quien pidió precio y prepara los documentos. Nosotros lo montamos y lo operamos, así que no hace falta contratar a nadie para mantenerlo.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Zamora",
    ejemplos: [
      {
        titulo: "Queserías y bodegas: pedidos y clientes en orden",
        texto: "Pedidos de tiendas, restaurantes y distribuidores, leídos del correo o del WhatsApp y listos para confirmar, con cada cliente y su historial en el CRM.",
        href: "/servicios/implementacion-crm-gohighlevel",
        enlace: "Implantación de CRM",
      },
      {
        titulo: "Venta fuera de la provincia",
        texto: "Buscar tiendas, restaurantes o importadores que encajan y escribirles con un seguimiento ordenado, para no depender solo de los clientes de siempre.",
        href: "/servicios/outbound-b2b",
        enlace: "Prospección B2B",
      },
      {
        titulo: "Comercio y servicios: el teléfono, atendido",
        texto: "Horarios, precios, citas y encargos se contestan solos por WhatsApp, y lo que necesita a una persona le llega ya resumido.",
        href: "/servicios/agente-ia-whatsapp",
        enlace: "Agentes de IA para WhatsApp",
      },
    ],
    faq: [
      {
        q: "¿Atendéis empresas de toda la provincia de Zamora?",
        a: "Sí. Todo el trabajo se puede hacer en remoto y, si hace falta ver el proceso en la quesería, la bodega o la tienda, vamos desde Ávila.",
      },
      {
        q: "¿Hace falta saber de tecnología para usarlo?",
        a: "No. El sistema trabaja con el correo, el WhatsApp y los programas que ya usáis, y lo operamos nosotros. Al equipo le enseñamos solo lo que vaya a tocar, que suele ser revisar y aprobar.",
      },
      {
        q: "¿Sirve para vender fuera de Zamora?",
        a: "Sí. La prospección automática busca empresas que encajan en cualquier provincia o país, verifica los datos de contacto y hace el seguimiento hasta que contestan o dicen que no.",
      },
    ],
  },
  {
    slug: "soria",
    nombre: "Soria",
    seoTitle: "Automatización con IA en Soria",
    metaDescription:
      "Automatización con IA para empresas de Soria: agroalimentaria, madera, turismo y servicios con equipos pequeños. Trabajo repetitivo que se hace solo.",
    h1: "Automatización con IA para empresas de Soria",
    lead: [
      "Soria es la provincia con menos habitantes de España, y eso se nota en sus empresas: agroalimentarias, de la madera y los pinares, turismo rural y servicios que funcionan bien y crecen, pero a las que les cuesta mucho contratar. El cuello de botella no es la demanda, es la gente.",
      "Por eso aquí la automatización tiene un sentido muy directo: que el equipo que hay no pierda horas en lo repetitivo. La IA contesta, lee, ordena y prepara, y nosotros la operamos para que no haga falta un perfil técnico en la empresa.",
    ],
    ejemplosTitulo: "Qué se automatiza en una empresa de Soria",
    ejemplos: [
      {
        titulo: "Agroalimentaria: del pedido a la factura",
        texto: "Pedidos que llegan por correo o WhatsApp leídos y cargados, y albaranes y facturas preparados desde ellos, para que la oficina no los teclee uno a uno.",
        href: "/servicios/automatizacion-procesos-ia",
        enlace: "Automatización de procesos con IA",
      },
      {
        titulo: "Turismo rural: reservas sin estar al teléfono",
        texto: "Consultas, precios y reservas atendidas a cualquier hora, con recordatorio antes de la llegada y la reserva en vuestro sistema.",
        href: "/servicios/agente-ia-whatsapp",
        enlace: "Agentes de IA para WhatsApp",
      },
      {
        titulo: "Equipos pequeños: un asistente con vuestros documentos",
        texto: "Claude o ChatGPT con cuentas de empresa y un asistente que conoce vuestros procedimientos, tarifas y contratos, con formación para cada perfil.",
        href: "/servicios/kit-ia",
        enlace: "Kit IA para empresas",
      },
    ],
    faq: [
      {
        q: "¿Trabajáis con empresas de Soria?",
        a: "Sí. Todo el proyecto se puede hacer en remoto, que es como trabajamos con la mayoría de clientes, y vamos a la empresa cuando conviene ver el proceso en persona.",
      },
      {
        q: "¿La automatización sustituye a contratar?",
        a: "No sustituye a nadie del equipo, pero sí evita tener que contratar para tareas repetitivas: contestar lo mismo, teclear pedidos, preparar documentos iguales. Esas horas vuelven a lo que hace crecer la empresa.",
      },
      {
        q: "¿Qué pasa si se cae internet o falla algo?",
        a: "Lo vigilamos nosotros como parte de la operación mensual: hay avisos si algo deja de funcionar y lo arreglamos. Mientras tanto, lo pendiente queda guardado y se procesa cuando vuelve.",
      },
    ],
  },
];

export const PROVINCIA_SLUGS = PROVINCIAS.map((p) => p.slug);

export function getProvincia(slug: string) {
  return PROVINCIAS.find((p) => p.slug === slug) ?? null;
}

/** Las nueve, en orden alfabético, para la página de Castilla y León y los enlaces cruzados. Ávila va a su página propia. */
export const NUEVE_PROVINCIAS: { nombre: string; href: string }[] = [
  { nombre: "Ávila", href: "/consultoria-ia-avila" },
  ...PROVINCIAS.map((p) => ({ nombre: p.nombre, href: PROVINCIA_PATH(p.slug) })),
].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

/** Servicios con pantalla de producto en el índice de Castilla y León y en
 *  Ávila: WhatsApp y teléfono, papeleo, y seguimiento de quien pidió precio. */
export const SERVICIOS_CYL = ["agente-ia-whatsapp", "automatizacion-procesos-ia", "generador-de-propuestas"];
