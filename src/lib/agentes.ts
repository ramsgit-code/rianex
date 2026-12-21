// Productos de agentes de Rianex (21-dic-2026, idea de Ramiro): la línea
// «Agentes de IA» empaquetada por nombre —Rianex Growth, Rianex Legal…— para
// que un sector se reconozca en un producto y vea qué lleva dentro. No son
// servicios nuevos: cada pieza de cada producto es un servicio ya publicado
// en /servicios, y el enlace lleva a su ficha. No inventar piezas que no
// tengan ficha, ni precios distintos de los publicados.
// Solo en castellano de momento (como /consultoria-ia-avila).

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
      "El agente comercial: busca empresas que encajan, les escribe por email y LinkedIn con los datos verificados, cualifica a quien contesta y deja cada oportunidad en el CRM con su siguiente paso. Nadie se queda sin seguimiento.",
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
      "El agente de operaciones: lee lo que llega por correo y WhatsApp, clasifica, carga pedidos y datos en el ERP o el CRM, prepara los documentos que se hacen siempre igual y deja para una persona solo lo que no cuadra.",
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
    tagline: "Atiende por WhatsApp, da la cita y recuerda que existe.",
    resumen:
      "El agente de recepción: contesta por WhatsApp a cualquier hora, cualifica al paciente, le da la cita en vuestro programa, manda el recordatorio y recupera a quien se quedó a medias. La recepción deja de ser un cuello de botella.",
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
      { nombre: "Control con cámaras e IA", texto: "Lo servido en barra frente a lo cobrado en el TPV, sin revisar horas de vídeo.", href: "/servicios/control-con-camaras-ia" },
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
    ],
    caso: { texto: "En Monzo, con Growth4U, validamos 535 móviles de despachos en una sesión para su SDR.", href: "/casos-de-exito/monzo" },
  },
];

export const AGENTE_SLUGS = PRODUCTOS_AGENTES.map((p) => p.slug);

export function getProductoAgente(slug: string) {
  return PRODUCTOS_AGENTES.find((p) => p.slug === slug) ?? null;
}
