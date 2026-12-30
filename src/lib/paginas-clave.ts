// Páginas de búsquedas de compra (28-dic-2026), pedidas por Ramiro tras medir
// volúmenes con DataForSEO: «chatbot para empresas», «agencia de ia» y
// «consultoría inteligencia artificial». Solo en castellano: el volumen medido
// es de España.
//
// Reparto de búsquedas, para que no compitan con lo que ya existe:
// - /chatbot-para-empresas: chatbot en general (web, WhatsApp y equipo). El
//   agente que da citas por WhatsApp, Telegram y voz sigue en
//   /servicios/agente-ia-whatsapp.
// - /agencia-de-ia: «agencia de IA» y «agencia de inteligencia artificial». La
//   portada sigue con «agencia de automatización con IA», y cómo montar una
//   agencia es el artículo /blog/como-crear-una-agencia-de-ia.
// - /consultoria-inteligencia-artificial: consultoría para toda España. Ávila
//   tiene la suya, y el acompañamiento mensual es /servicios/asesoramiento-ia.
//
// Regla: ninguna cifra, precio ni cliente que no esté ya publicado en la web
// (ofertas.ts, servicios.ts, casos.ts, faq de content.ts).

import { PAGINAS_CAMARAS } from "@/lib/paginas-camaras";
import type { ServicioVideo } from "@/lib/servicio-media";

type Item = { title: string; desc: string };

export type PaginaClave = {
  slug: string;
  /** Nombre corto: migas de pan, llms.txt y enlaces. */
  nombre: string;
  seoTitle: string;
  metaDescription: string;
  serviceType: string;
  /** Texto del botón de arriba; por defecto, «Pide el mapa de tu proceso». */
  cta?: string;
  h1: string;
  lead: [string, string];
  /** Vídeo (demo) y captura del panel, si los hay. */
  media?: {
    video: Omit<ServicioVideo, "demo" | "note"> & { nota: string };
    panel?: { title: string; texto: string; src: string; alt: string; nota: string };
  };
  trabajos: { title: string; items: Item[] };
  /** Pasos de la puesta en marcha. */
  proceso?: { title: string; items: Item[] };
  tabla: { title: string; intro: string; cabecera: string[]; filas: string[][]; nota?: string };
  servicios: { title: string; slugs: string[] };
  /** Vacío si el servicio aún no tiene caso: la sección no sale. */
  pruebas: { cifra: string; texto: string; cliente: string; href: string }[];
  criterio: { title: string; items: Item[] };
  precio: { title: string; texto: string };
  faq: { q: string; a: string }[];
  enlaces: { href: string; label: string }[];
};

const EB = { cifra: "8 min", texto: "de la llamada a la propuesta enviada; antes, de 1 a 3 días", cliente: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" };
const HC = { cifra: "24/7", texto: "respuesta por WhatsApp y cita en la agenda, sin pasar por recepción", cliente: "Hospital Capilar, con Growth4U", href: "/casos-de-exito/hospital-capilar" };
const TRIBECA = { cifra: "64 %", texto: "de las llamadas a la IA iba al modelo más caro; salió al medirlo", cliente: "Tribeca Media", href: "/casos-de-exito/tribeca-media" };
const TRIBECA_CONTROL = { cifra: "0", texto: "cambios en las campañas sin el visto bueno de una persona", cliente: "Tribeca Media", href: "/casos-de-exito/tribeca-media" };

export const PAGINAS_CLAVE: PaginaClave[] = [
  {
    slug: "chatbot-para-empresas",
    nombre: "Chatbot para empresas",
    seoTitle: "Chatbot para empresas con IA: web y WhatsApp",
    metaDescription:
      "Chatbot con IA para empresas en tu web y en WhatsApp: responde con tu información, consulta tu agenda y tu CRM y pasa a una persona cuando toca. Con precios.",
    serviceType: "Chatbot con IA para empresas",
    h1: "Chatbot para empresas que contesta con tus datos",
    lead: [
      "Un chatbot para empresas es un asistente que responde por escrito a tus clientes en la web o en WhatsApp, a cualquier hora. El que montamos contesta con la información de tu empresa, consulta tu agenda y tu CRM, y avisa a una persona cuando la pregunta se sale de lo que sabe.",
      "Lo instalamos nosotros y lo operamos cada mes. Los precios y los horarios cambian, y un chatbot que nadie revisa acaba dando respuestas viejas.",
    ],
    trabajos: {
      title: "Qué puede hacer un chatbot en tu empresa",
      items: [
        { title: "Resolver las dudas de siempre", desc: "Precios, horarios, cómo llegar, qué incluye cada servicio. Responde con tus documentos y tu web; si la respuesta no está ahí, lo dice y avisa a alguien del equipo." },
        { title: "Cualificar a quien pregunta", desc: "Hace las dos o tres preguntas que haría tu equipo comercial y deja el contacto en el CRM con el resumen de la conversación." },
        { title: "Dar citas", desc: "Mira los huecos libres de tu calendario, propone hora y la reserva. Después salen la confirmación y el recordatorio." },
        { title: "Contar cómo va un pedido", desc: "Consulta el estado en tu tienda o en tu programa de gestión, siempre después de comprobar quién pregunta." },
        { title: "Ayudar a tu propio equipo", desc: "Un asistente interno que contesta con los manuales, las tarifas y los procedimientos de la empresa. Es una de las piezas del Kit IA." },
      ],
    },
    tabla: {
      title: "Chatbot de botones, chatbot con IA o agente",
      intro: "Se venden con el mismo nombre y hacen cosas distintas. Esta es la diferencia que notarás:",
      cabecera: ["", "Menú de botones", "Chatbot con IA", "Agente de IA"],
      filas: [
        ["Qué entiende", "Las opciones del menú", "Lo que el cliente escribe a su manera", "Lo que el cliente escribe a su manera"],
        ["Con qué responde", "Textos fijos", "Tus documentos y tu web", "Tus documentos y los datos de tu agenda y tu CRM"],
        ["Qué hace", "Lleva a una página o a un formulario", "Contesta y recoge los datos", "Reserva, registra, avisa y hace seguimiento"],
        ["Cuándo basta", "Pocas preguntas y siempre iguales", "Muchas dudas repetidas", "La respuesta exige mirar o cambiar algo en tus sistemas"],
      ],
      nota: "Si te basta con un menú de botones, te lo decimos en la consultoría: cuesta mucho menos y no necesita IA.",
    },
    servicios: { title: "Con qué lo montamos", slugs: ["agente-ia-whatsapp", "embudo-de-captacion", "kit-ia"] },
    pruebas: [HC],
    criterio: {
      title: "Lo que revisamos antes de que hable con un cliente",
      items: [
        { title: "Que no se invente nada", desc: "Lo probamos con preguntas reales de tus clientes, incluidas las que no debería saber contestar." },
        { title: "Que avise de que es una IA", desc: "Es obligatorio desde el 2 de agosto de 2026 por el artículo 50 del Reglamento europeo de IA. Va en el primer mensaje, no en las condiciones de uso." },
        { title: "Que se pueda hablar con una persona", desc: "Quien lo pida pasa a alguien del equipo con la conversación delante, sin tener que repetirla." },
        { title: "Que reciba solo los datos que necesita", desc: "Contrato de encargado del tratamiento, un proveedor que no entrene con tus datos y acceso limitado a lo que hace falta para responder." },
      ],
    },
    precio: {
      title: "Cuánto cuesta un chatbot para una empresa",
      texto:
        "Para clínicas e inmobiliarias hay una versión cerrada por WhatsApp desde 2.500 € + IVA de implantación y 390 € al mes de operación, lista en 3 semanas. Un chatbot con más canales o conectado a varios programas entra en el rango de implantación a medida, de 5.000 € a 25.000 €. Lo que más mueve el precio es cuántos sistemas tiene que consultar. Los mensajes de WhatsApp y el uso del modelo de IA los pagas tú directamente al proveedor.",
    },
    faq: [
      { q: "¿Cuánto se cobra por hacer un chatbot?", a: "En Rianex, desde 2.500 € + IVA de implantación y 390 € al mes de operación en la versión cerrada para clínicas e inmobiliarias. A medida, con varios canales o integraciones, de 5.000 € a 25.000 €. El precio se cierra por escrito antes de empezar. Un menú de botones sin IA cuesta bastante menos y muchas herramientas de chat ya lo traen." },
      { q: "¿Qué diferencia hay entre un chatbot y un agente de IA?", a: "El chatbot contesta. El agente además hace cosas en tus sistemas: consulta la agenda y reserva, guarda el contacto en el CRM o avisa a la persona que toca. Muchas empresas empiezan por el primero y le van dando permisos cuando ven que responde bien." },
      { q: "¿Funciona en la web y en WhatsApp a la vez?", a: "Sí. Es el mismo asistente, con la misma información y el mismo CRM detrás, en el chat de la web, en WhatsApp y en Telegram. Para WhatsApp hace falta la API oficial de WhatsApp Business; con la aplicación del móvil no se puede." },
      { q: "¿Tengo que decir que es una IA?", a: "Sí. Desde el 2 de agosto de 2026, el artículo 50 del Reglamento europeo de IA obliga a avisar de forma clara, como tarde en la primera interacción. La Comisión Europea pone los chatbots de atención al cliente como ejemplo de caso en el que hay que avisar." },
      { q: "¿Qué pasa cuando no sabe la respuesta?", a: "Lo dice y pasa la conversación a una persona de tu equipo, con lo que ya se ha hablado. Cada mes repasamos esas conversaciones: son las que enseñan qué información falta." },
      { q: "¿Cuánto tarda en estar funcionando?", a: "La versión cerrada para clínicas e inmobiliarias, 3 semanas. Un proyecto a medida, entre 4 y 8 semanas, con el primer asistente atendiendo hacia la cuarta." },
      { q: "¿Cuándo no compensa un chatbot?", a: "Cuando recibes unas veinte consultas al mes, o cuando cada respuesta depende de matices que solo conoce alguien con años de oficio. En esos casos contesta mejor una persona." },
    ],
    enlaces: [
      { href: "/blog/automatizar-atencion-al-cliente-con-ia", label: "Automatizar la atención al cliente con IA" },
      { href: "/blog/ai-act-chatbot-decir-que-es-ia", label: "Qué exige la ley a tu chatbot" },
      { href: "/blog/automatizar-whatsapp-con-n8n", label: "Automatizar WhatsApp con n8n" },
      { href: "/agencia-de-ia", label: "Agencia de IA" },
    ],
  },
  {
    slug: "agencia-de-ia",
    nombre: "Agencia de IA",
    seoTitle: "Agencia de IA para empresas en España",
    metaDescription:
      "Agencia de inteligencia artificial para empresas: montamos agentes de IA que atienden, venden y sacan el papeleo, y los operamos cada mes. Con precios y casos.",
    serviceType: "Agencia de inteligencia artificial",
    h1: "Agencia de IA que monta el sistema y se queda a operarlo",
    lead: [
      "Una agencia de IA estudia cómo trabaja tu empresa y pone la inteligencia artificial a hacer las tareas que se repiten: contestar a clientes, dar citas, seguir oportunidades de venta, preparar propuestas o pasar datos de un programa a otro.",
      "Rianex es una agencia de inteligencia artificial con base en Ávila que trabaja para empresas de toda España y Latinoamérica. La dirige un ingeniero industrial, Ramiro Pérez, y empieza siempre por el proceso, no por la herramienta.",
    ],
    trabajos: {
      title: "Los cuatro trabajos que hacemos",
      items: [
        { title: "Atender y agendar", desc: "Un agente contesta por WhatsApp, en la web o por teléfono, resuelve lo habitual y da cita en tu calendario. Lo que no sabe resolver pasa a una persona." },
        { title: "Seguimiento comercial", desc: "Cada oportunidad recibe respuesta, propuesta y recordatorio sin que nadie tenga que acordarse." },
        { title: "Operaciones y papeleo", desc: "Correos, pedidos, albaranes, facturas e informes leídos y cargados donde toca. Si el programa que necesitas no existe, lo desarrollamos." },
        { title: "Responsable de IA externo", desc: "Para empresas que ya tienen agentes en marcha: vigilamos que hagan lo que deben y que cuesten lo que deben." },
      ],
    },
    tabla: {
      title: "No todas las agencias de IA venden lo mismo",
      intro: "Con el mismo nombre se anuncian negocios muy distintos. Antes de pedir presupuesto, mira cuál necesitas:",
      cabecera: ["Tipo de agencia", "Qué te entrega", "Te encaja si"],
      filas: [
        ["Agencia de marketing con IA", "Contenido, SEO y campañas hechos con ayuda de IA", "Buscas visibilidad o anuncios"],
        ["Agencia que entrega y se va", "Un sistema montado y una formación", "Tienes a alguien técnico que lo va a mantener"],
        ["Agencia que lo opera, como Rianex", "El trabajo hecho cada mes, con el sistema a tu nombre", "Quieres el resultado sin aprender otra herramienta"],
      ],
      nota: "Los datos, las cuentas y el código son de tu empresa. Si un día lo dejas, te llevas el sistema documentado.",
    },
    servicios: { title: "Lo que más nos piden", slugs: ["agente-ia-whatsapp", "automatizacion-procesos-ia", "generador-de-propuestas"] },
    pruebas: [EB, HC, TRIBECA_CONTROL],
    criterio: {
      title: "Cómo elegir una agencia de IA",
      items: [
        { title: "Pide un caso con el antes y el después", desc: "Si nadie midió cuánto tardaba el proceso, nadie puede decirte cuánto ha mejorado." },
        { title: "Pregunta quién lo arregla cuando falle", desc: "Una herramienta cambia de versión y el flujo se rompe. Conviene saber antes de firmar quién se entera y en cuánto tiempo." },
        { title: "Que las cuentas estén a tu nombre", desc: "El CRM, la API de WhatsApp y el servidor tienen que ser tuyos, o quedarás atado al proveedor." },
        { title: "Precio cerrado y por escrito", desc: "Con alcance, plazo y lo que queda fuera. Un «ya veremos» suele acabar en horas extra." },
      ],
    },
    precio: {
      title: "Cuánto cobra una agencia de IA",
      texto:
        "En Rianex la consultoría de 30 minutos es gratuita. La implantación a medida va de 5.000 € a 25.000 €, con el precio cerrado antes de empezar y pagada en dos mitades, al arrancar y a la entrega. Después hay una cuota mensual por operarlo, de 1.000 € a 5.000 € en los proyectos grandes. También hay trabajos con alcance y precio publicados, desde 1.500 € + IVA.",
    },
    faq: [
      { q: "¿Qué es una agencia de IA?", a: "Es una empresa que implanta inteligencia artificial en otras empresas. Analiza qué tareas se repiten, monta los agentes o las automatizaciones que las hacen y los conecta con los programas que ya se usan, como el CRM, el correo o WhatsApp. Algunas entregan el sistema y se van. Rianex se queda a operarlo por una cuota mensual." },
      { q: "¿En qué se diferencia de una agencia de marketing con IA?", a: "La agencia de marketing usa la IA para hacer contenidos, SEO o anuncios. Nosotros la ponemos a trabajar dentro de tu empresa, en la atención, las ventas y la administración. Growth4U, por ejemplo, es una agencia de marketing y es cliente nuestro." },
      { q: "¿Trabajáis fuera de Ávila?", a: "Sí, con empresas de toda España y de Latinoamérica, por videollamada. Si estás en Castilla y León, también podemos vernos en persona." },
      { q: "¿Qué empresas contratan una agencia de IA?", a: "Las que tienen tareas frecuentes, con reglas claras y que cuestan dinero cuando fallan. Trabajamos sobre todo con agencias de marketing, empresas de eventos, clínicas, inmobiliarias y negocios con cita previa, y también con empresas B2B y de distribución." },
      { q: "¿Es mejor una agencia, un freelance o contratar a alguien?", a: "Depende del encargo. Un freelance va bien para algo pequeño y cerrado. Contratar compensa si hay trabajo para tener a esa persona ocupada todo el año. La agencia encaja cuando el proceso es importante y no quieres depender de una sola persona." },
      { q: "¿Cuánto se tarda en ver algo funcionando?", a: "Entre 4 y 8 semanas según el alcance. El primer sistema suele estar activo en la cuarta semana." },
      { q: "¿Y si después de hablar no me hace falta IA?", a: "Te lo decimos. Hay tareas que se resuelven con una regla sencilla o cambiando el orden de los pasos, y el mapa de tu proceso te lo quedas igualmente." },
    ],
    enlaces: [
      { href: "/consultoria-inteligencia-artificial", label: "Consultoría de inteligencia artificial" },
      { href: "/chatbot-para-empresas", label: "Chatbot para empresas" },
      { href: "/blog/agencia-automatizacion-vs-freelance-vs-equipo-interno", label: "Agencia, freelance o equipo interno" },
      { href: "/blog/como-crear-una-agencia-de-ia", label: "Cómo crear una agencia de IA" },
      { href: "/ofertas", label: "Ofertas con precio publicado" },
    ],
  },
  {
    slug: "consultoria-inteligencia-artificial",
    nombre: "Consultoría de inteligencia artificial",
    seoTitle: "Consultoría de inteligencia artificial para empresas",
    metaDescription:
      "Consultoría de IA para empresas: qué proceso automatizar primero, cuánto cuesta y si compensa. La primera sesión, de 30 minutos, es gratis y te quedas el mapa.",
    serviceType: "Consultoría de inteligencia artificial",
    h1: "Consultoría de inteligencia artificial que acaba en una decisión",
    lead: [
      "La consultoría de inteligencia artificial sirve para saber qué parte del trabajo de tu empresa puede hacer la IA, por dónde empezar y cuánto cuesta. La nuestra termina con un proceso elegido, un plazo y un precio, o con un «todavía no compensa».",
      "La primera sesión dura 30 minutos y es gratuita. Dibujamos contigo un proceso y te mandamos el mapa por escrito, trabajes o no con nosotros.",
    ],
    trabajos: {
      title: "Qué resuelve la consultoría",
      items: [
        { title: "Qué proceso va primero", desc: "Buscamos el que más se repite, sigue reglas claras y cuesta dinero cuando falla. Suele ser menos vistoso que la idea con la que llegas." },
        { title: "Si hace falta IA o no", desc: "Mucho de lo que se pide a un modelo lo resuelve una regla o una conexión entre dos programas, que sale más barato y falla menos." },
        { title: "Con qué herramientas", desc: "Partimos de lo que ya pagas. Trabajamos con Claude y OpenAI, n8n, Make y Zapier, y con GoHighLevel o HubSpot como CRM, y elegimos según el caso." },
        { title: "Cuánto cuesta y cuándo se recupera", desc: "Con el volumen y las horas de hoy hacemos la cuenta delante de ti. Si no sale, lo dejamos ahí." },
        { title: "Qué pide la ley", desc: "Qué datos personales entran, qué contratos hacen falta y qué obliga el Reglamento europeo de IA en tu caso." },
      ],
    },
    tabla: {
      title: "Qué tipo de consultoría de IA necesitas",
      intro: "Depende de si ya tienes algo en marcha:",
      cabecera: ["Tu situación", "Lo que encaja", "Precio"],
      filas: [
        ["Aún no has automatizado nada", "Consultoría de 30 minutos con el mapa de un proceso", "Gratis"],
        ["Pagas IA y no sabes si gastas de más", "Auditoría del gasto en IA", "Desde 1.500 € + IVA"],
        ["Te han hecho un desarrollo y quieres otra opinión", "Revisión independiente", "Desde 1.500 € + IVA"],
        ["Tienes agentes en producción", "Auditoría técnica de agentes", "Desde 2.000 € + IVA"],
        ["Quieres un responsable de IA sin contratarlo", "Asesoramiento mensual con dirección", "De 1.000 € a 5.000 € al mes en proyectos grandes"],
      ],
      nota: "Las auditorías llevan una o dos semanas y el informe es tuyo, lo ejecute quien lo ejecute.",
    },
    servicios: { title: "Lo que suele venir después", slugs: ["automatizacion-procesos-ia", "asesoramiento-ia", "ia-selectiva", "formacion-ia-empresas"] },
    pruebas: [EB, TRIBECA],
    criterio: {
      title: "Cómo trabajamos la primera sesión",
      items: [
        { title: "Nos cuentas un proceso", desc: "Uno solo, el que más tiempo os quita. Quién lo hace, con qué programas y cuántas veces al mes." },
        { title: "Lo dibujamos contigo", desc: "Paso a paso, con las excepciones. Ahí suele aparecer dónde se pierde el tiempo de verdad." },
        { title: "Te decimos qué haríamos", desc: "Qué parte automatizar, qué parte dejar en manos de una persona, el plazo y el orden de precio." },
        { title: "Te lo mandamos por escrito", desc: "El mapa es tuyo. Si sigues con nosotros, el diseño va dentro de la implantación y no se cobra aparte." },
      ],
    },
    precio: {
      title: "Cuánto cuesta una consultoría de IA",
      texto:
        "La primera sesión es gratuita y no cobramos aparte el diagnóstico previo a un proyecto. Las auditorías sobre sistemas que ya existen cuestan desde 1.500 € + IVA. Si después implantamos algo, el precio va de 5.000 € a 25.000 € y se cierra antes de empezar.",
    },
    faq: [
      { q: "¿Cuánto cobra un consultor de IA?", a: "En España no hay una tarifa oficial. Como orientación, los agregadores de 2026 sitúan a un perfil tecnológico autónomo entre 40 y 70 € la hora, y a uno sénior entre 70 y 120 €. Nosotros no vendemos horas: la primera sesión es gratuita, las auditorías tienen precio de partida publicado y la implantación se cierra antes de empezar." },
      { q: "¿Qué hace una consultoría de inteligencia artificial?", a: "Revisa cómo trabaja la empresa, encuentra las tareas que la IA puede hacer con garantías y las ordena por lo que ahorran y lo que cuestan. Una buena consultoría también dice dónde no conviene usarla." },
      { q: "¿En qué se diferencia de una auditoría de IA?", a: "La consultoría mira hacia delante: qué automatizar y en qué orden. La auditoría revisa algo que ya existe, como un sistema de agentes, una factura de modelos que crece o un desarrollo hecho por otro proveedor." },
      { q: "¿Una empresa pequeña necesita consultoría de IA?", a: "Una larga, casi nunca. Con 30 minutos y un proceso bien elegido se puede decidir si merece la pena. Un proyecto de meses para descubrir qué automatizar tiene sentido en organizaciones grandes, con muchos departamentos." },
      { q: "¿Tenemos que tener los datos ordenados?", a: "No hace falta un proyecto de datos previo. Basta con que el proceso elegido tenga un sitio claro para cada dato: los contactos en el CRM, las citas en la agenda y los precios en un documento." },
      { q: "¿La consultoría es presencial?", a: "La primera sesión es por videollamada y trabajamos con empresas de toda España y Latinoamérica. Si estás en Ávila o cerca, podemos ver el proceso en persona." },
      { q: "¿Lo implantáis vosotros o solo asesoráis?", a: "Las dos cosas. Lo habitual es que lo montemos y lo operemos cada mes. Si ya tienes proveedor, podemos revisar sus propuestas y su trabajo con el mismo criterio que aplicamos al nuestro." },
    ],
    enlaces: [
      { href: "/blog/como-implementar-ia-en-tu-empresa", label: "Cómo implementar IA en tu empresa" },
      { href: "/blog/precio-auditoria-ia-pymes", label: "Precio de una auditoría de IA" },
      { href: "/consultoria-ia-avila", label: "Consultoría de IA en Ávila" },
      { href: "/agencia-de-ia", label: "Agencia de IA" },
      { href: "/herramientas/calculadora-roi-automatizacion", label: "Calculadora de ROI" },
    ],
  },
  ...PAGINAS_CAMARAS,
];

export const PAGINA_CLAVE_PATHS = PAGINAS_CLAVE.map((p) => `/${p.slug}`);

export function getPaginaClave(slug: string): PaginaClave | undefined {
  return PAGINAS_CLAVE.find((p) => p.slug === slug);
}
