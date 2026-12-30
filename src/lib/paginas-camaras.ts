import type { PaginaClave } from "@/lib/paginas-clave";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";

// Cámaras con IA por tipo de negocio (30-dic-2026). Las landings
// /l/camaras-ia-* son para campañas y llevan noindex; estas son las que
// posicionan. Solo en castellano.
//
// Reparto de búsquedas:
// - /servicios/control-con-camaras-ia: «cámaras con IA para negocios» y
//   «videoanalítica».
// - /camaras-con-ia-para-restaurantes: hostelería.
// - /camaras-con-ia-para-tiendas: comercio y «contador de personas para tienda».
// - /videoanalitica-varios-locales: cadenas y franquicias.
// - /blog/analitica-de-video-con-ia: qué es y cómo funciona (informativa).
//
// Reglas: no hay caso propio, así que ni cifras de resultados ni precios. Lo
// que depende del ángulo o de la resolución (vajilla en la mesa, producto
// servido en barra) se cuenta como «se comprueba en la prueba», no como hecho.
// Sin reconocimiento facial ni ficha por empleado.

const PRECIO =
  "Son tres partes. La prueba con tus grabaciones tiene un precio cerrado, que te damos en la consultoría gratuita. Después van la instalación, con el ordenador que analiza el vídeo incluido, y una cuota mensual por los avisos, el panel y el mantenimiento. Las dos dependen de cuántas cámaras y zonas se analicen, y se cierran por escrito cuando la prueba ha demostrado qué se puede medir.";

const SIRVEN = {
  q: "¿Tengo que cambiar las cámaras?",
  a: "Casi nunca. Sirven las cámaras IP y los grabadores que dan la imagen por RTSP u ONVIF, como la mayoría de Hikvision, Dahua, Axis o Uniview. Si tus cámaras son analógicas y van a un grabador híbrido conectado a la red, la señal se suele poder leer desde el grabador. Lo que obliga a mover o añadir una cámara es que no vea bien la zona.",
};
const PLAZO = {
  q: "¿Cuánto se tarda en tenerlo funcionando?",
  a: "Entre 3 y 6 semanas desde la consultoría: la primera para la prueba con tus grabaciones y el resto para instalar y ajustar los avisos.",
};
const VIDEO_FUERA = {
  q: "¿El vídeo sale del local?",
  a: "No tiene por qué. Lo analiza un ordenador pequeño que se queda en el local y lo que sale son datos: tiempos, recuentos y avisos. Las grabaciones siguen en tu grabador, como hasta ahora.",
};

const LEY = {
  title: "Clientes y plantilla, informados",
  desc: "Medir la operación es una finalidad distinta de la seguridad: hay que declararla y revisar los carteles. Si se graba a trabajadores, la ley obliga a informarles antes. Te damos los textos y la descripción técnica para que los revise tu asesor de protección de datos.",
};
const SIN_CARAS = {
  title: "Sin reconocimiento facial",
  desc: "El sistema ve personas, no identidades. No guarda caras, no deduce emociones y no hace una ficha de cada empleado.",
};

export const PAGINAS_CAMARAS: PaginaClave[] = [
  {
    slug: "camaras-con-ia-para-restaurantes",
    nombre: "Cámaras con IA para restaurantes",
    seoTitle: "Cámaras con IA para restaurantes, bares y cafeterías",
    metaDescription:
      "Tus cámaras miden qué mesas esperan, cuánto dura cada comida y cuándo hay cola en la barra, y avisan al encargado. Videoanalítica para hostelería, sin caras.",
    cta: "Consulta si tus cámaras sirven",
    serviceType: "Videoanalítica con IA para hostelería",
    h1: "Cámaras con IA para restaurantes, bares y cafeterías",
    lead: [
      "Conectamos las cámaras que ya tienes en la sala, la barra o la terraza a una IA que mide lo que hoy se controla a ojo: qué mesa lleva rato sin que nadie se acerque, cuánto dura cada comida o cuánta gente espera en la barra. Cuando algo pasa del límite que has fijado, el encargado recibe un aviso en el móvil.",
      "Está pensado para quien no puede estar en todas partes a la vez: un restaurante con salón y terraza, un bar con horas punta muy marcadas o un hotel con bufé de desayuno.",
    ],
    media: {
      video: {
        ...SERVICIO_VIDEO["control-con-camaras-ia"],
        nota: "Simulación con un restaurante y datos ficticios: la cámara de la terraza, el aviso al encargado y el panel del gerente.",
      },
      panel: {
        title: "Lo que ves en el panel",
        texto: "El plano del local en directo, la espera media hasta atender, lo que dura cada comida y los avisos de la noche. Por franja horaria, para ver a qué hora se atasca el servicio.",
        src: "/videos/panel-gerente-restaurante.jpg",
        alt: "Panel de un restaurante con el plano de mesas en directo, la espera hasta atender, la duración de la comida, los avisos de la noche y la espera media por franja horaria.",
        nota: "Ejemplo con datos ficticios. El panel se adapta a lo que quieras medir.",
      },
    },
    trabajos: {
      title: "Qué puedes medir en hostelería",
      items: [
        { title: "Mesas que esperan", desc: "Los minutos desde que alguien se sienta hasta que se acerca una persona del equipo. Si pasa de tu límite, sale el aviso con el número de mesa." },
        { title: "Duración y rotación", desc: "Cuánto dura cada comida por mesa, zona y franja. Sirve para saber cuántos turnos caben de verdad y qué hora de reserva puedes ofrecer." },
        { title: "Tiempo que una mesa pasa vacía", desc: "Desde que se levantan unos clientes hasta que se sientan los siguientes. Con gente en la puerta, es dinero parado." },
        { title: "Barra y cola", desc: "Clientes esperando sin nadie detrás de la barra, o una cola que pasa del número de personas que decidas." },
        { title: "Afluencia por hora", desc: "Cuánta gente entra y cuándo, para montar los turnos con datos en vez de con la memoria del mes pasado." },
        { title: "Cierre de cada servicio", desc: "Un resumen con las esperas, las mesas más lentas y las horas de más presión, listo para leer en dos minutos." },
      ],
    },
    proceso: {
      title: "Cómo se pone en marcha",
      items: [
        { title: "Nos cuentas qué se te escapa", desc: "En la consultoría gratuita elegimos una o dos cosas que medir. Empezar con diez acaba en avisos que nadie mira." },
        { title: "Probamos con tus grabaciones", desc: "Exportas del grabador un servicio con movimiento. Comparamos lo que cuenta la IA con lo que se ve en el vídeo y te decimos qué sale fiable y qué cámara no llega." },
        { title: "Dibujamos las mesas y ponemos los límites", desc: "Cada mesa y cada zona se marcan sobre la imagen. Tú decides cuántos minutos son demasiados y quién recibe el aviso." },
        { title: "Instalamos y ajustamos", desc: "Un ordenador pequeño se queda en el local, en la misma red que el grabador. Las primeras semanas retocamos los límites con servicios reales." },
      ],
    },
    tabla: {
      title: "Qué se mide bien y qué depende de tu local",
      intro: "Conviene saberlo antes de pedir presupuesto a nadie, tampoco a nosotros:",
      cabecera: ["Lo que quieres saber", "Qué necesita la cámara", "Qué esperar"],
      filas: [
        ["Si una mesa está ocupada y cuánto tiempo", "Ver la mesa entera, mejor desde arriba", "Es de lo más sencillo de medir"],
        ["Si alguien ha atendido la mesa", "Ver la mesa y por dónde llega el equipo", "Se ajusta con tus grabaciones; ayuda que haya uniforme"],
        ["Cola en la puerta o en la barra", "Ver a la gente sin que se tape", "Fiable si el ángulo es bueno"],
        ["Si quedan platos por recoger", "Una cámara cercana y con buena resolución", "Desde el techo, a menudo no se distinguen; hay que probarlo"],
        ["Cafés o copas servidos frente a tickets", "Ver la zona donde se sirve y tener la hora de cada ticket del TPV", "Solo se decide después de probarlo con tu barra"],
      ],
      nota: "Si una medida no sale fiable en la prueba, no la instalamos.",
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "agente-ia-whatsapp", "automatizacion-procesos-ia"] },
    pruebas: [],
    criterio: {
      title: "Lo que cuidamos en un local con público",
      items: [
        SIN_CARAS,
        { title: "Se miden mesas, no camareros", desc: "Los datos van por mesa, zona y franja. Si además quieres cuadrar la barra con la caja, eso ya es control del trabajo: la plantilla tiene que saberlo antes y te preparamos el texto." },
        LEY,
        { title: "Avisos que alguien pueda atender", desc: "Cada aviso va a quien está en sala y puede actuar. Si salta veinte veces en un servicio, el límite está mal puesto y lo cambiamos." },
      ],
    },
    precio: { title: "Cuánto cuesta en un restaurante", texto: PRECIO },
    faq: [
      SIRVEN,
      { q: "¿Cómo sabe que quien se acerca es un camarero?", a: "Por el comportamiento: el cliente se sienta y se queda; quien atiende llega de pie, se para un momento y se va, muchas veces desde la barra o la cocina. El uniforme ayuda. No hace falta saber quién es, y se ajusta con un servicio grabado en tu local." },
      { q: "¿Se conecta con mi TPV?", a: "Si el TPV tiene API o exporta los tickets con su hora, sí. Con eso se puede comparar la afluencia con las ventas o buscar el momento exacto de una anulación en la grabación. Si no los exporta, las esperas y la ocupación se miden igual." },
      { q: "¿Sirve para un bar pequeño?", a: "Depende de lo que te cueste el problema. Si desde la barra ves todas las mesas, seguramente no lo necesitas, y te lo diremos. Compensa cuando hay terraza, varias salas, mucha rotación o el dueño no está siempre." },
      VIDEO_FUERA,
      { q: "¿Es legal analizar las cámaras de un restaurante con IA?", a: "Sí, con condiciones: carteles, una finalidad declarada para ese uso, conservar las imágenes de seguridad un mes como máximo e informar antes a la plantilla, como pide el artículo 89 de la LOPDGDD. Según el caso hace falta una evaluación de impacto. Que lo confirme tu asesor de protección de datos." },
      PLAZO,
    ],
    enlaces: [
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/videoanalitica-varios-locales", label: "Para cadenas con varios locales" },
      { href: "/camaras-con-ia-para-tiendas", label: "Cámaras con IA para tiendas" },
      { href: "/agentes-ia", label: "Agentes de IA para reservas" },
    ],
  },
  {
    slug: "camaras-con-ia-para-tiendas",
    nombre: "Cámaras con IA para tiendas",
    seoTitle: "Cámaras con IA para tiendas: contador de personas y colas",
    metaDescription:
      "Contador de personas para tiendas con las cámaras que ya tienes: visitas por hora, colas en caja, zonas con más paso y cuántos de los que entran compran.",
    cta: "Consulta si tus cámaras sirven",
    serviceType: "Videoanalítica con IA para comercios",
    h1: "Cámaras con IA para tiendas: cuánta gente entra y cuánta compra",
    lead: [
      "Las cámaras de seguridad de tu tienda pueden contar a las personas que entran, medir la cola de la caja y enseñarte por dónde se mueve la gente. La IA convierte la imagen en números por hora y avisa al encargado cuando hay que abrir otra caja.",
      "Con las visitas al lado de los tickets sabes algo que el TPV solo no te cuenta: si un mal sábado fue porque entró menos gente o porque entró la misma y compró menos.",
    ],
    media: {
      video: {
        src: "/videos/camaras-supermercado.mp4",
        poster: "/videos/camaras-supermercado.jpg",
        ui: "/videos/camaras-supermercado-ui.webp",
        duration: "PT1M41S",
        uploadDate: "2026-11-24T09:00:00+01:00",
        nota: "Simulación con un supermercado y datos ficticios: aparcamiento, cajas, limpieza y panel del gerente.",
      },
    },
    trabajos: {
      title: "Qué puedes medir en una tienda",
      items: [
        { title: "Personas que entran", desc: "Una línea virtual en la puerta cuenta entradas y salidas por hora y por día, sin identificar a nadie." },
        { title: "Cuántas acaban comprando", desc: "Los tickets del TPV entre las visitas de la misma hora. Es la conversión de tu tienda física." },
        { title: "Colas en caja y mostrador", desc: "Cuánta gente espera y cuánto tiempo, con aviso para abrir otra caja antes de que alguien deje la cesta." },
        { title: "Mapa de calor", desc: "Las zonas donde la gente pasa y donde se para. Ayuda a decidir dónde va una novedad y a ver qué pasillo no pisa nadie." },
        { title: "Aforo", desc: "Cuántas personas hay dentro en cada momento, con aviso al acercarse al máximo." },
        { title: "Antes y después", desc: "Si cambias el escaparate, una promoción o un turno, comparas las mismas horas de la semana anterior." },
      ],
    },
    proceso: {
      title: "Cómo se pone en marcha",
      items: [
        { title: "Elegimos una pregunta", desc: "«¿Cuánta gente entra y no compra?» o «¿a qué hora me falta una caja?». Lo vemos en la consultoría gratuita." },
        { title: "Probamos con tus grabaciones", desc: "Contamos a mano un tramo del vídeo y lo comparamos con lo que cuenta la IA. Así sabes el margen de error de tu puerta, no el de un folleto." },
        { title: "Marcamos puerta, cajas y zonas", desc: "Se dibujan sobre la imagen de cada cámara y se fija cuántas personas o minutos hacen saltar el aviso." },
        { title: "Conectamos el TPV y afinamos", desc: "Si exporta los tickets, los cruzamos con las visitas. Las primeras semanas sirven para corregir los límites." },
      ],
    },
    tabla: {
      title: "Contador de personas: sensor en la puerta o cámara con IA",
      intro: "Para contar visitas hay varias opciones. La más barata no siempre es la peor:",
      cabecera: ["", "Sensor infrarrojo", "Cámara contadora dedicada", "IA sobre tus cámaras"],
      filas: [
        ["Qué instala", "Dos piezas en el marco de la puerta", "Una cámara cenital en cada entrada", "Un ordenador pequeño conectado al grabador"],
        ["Qué cuenta", "Pasos por la puerta", "Entradas y salidas", "Entradas, salidas, colas, zonas y aforo"],
        ["Dónde falla", "Dos personas a la vez cuentan como una", "Solo ve su puerta", "Si la cámara actual ve la puerta de lado o a contraluz"],
        ["Cuándo elegirlo", "Una puerta estrecha y solo quieres una tendencia", "Necesitas un recuento muy fino de cada entrada", "Quieres medir varias cosas y ya tienes cámaras bien colocadas"],
      ],
      nota: "Si solo quieres saber cuánta gente entra por una puerta pequeña, un sensor te sale más barato. Te lo diremos.",
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "automatizacion-procesos-ia", "agente-ia-whatsapp"] },
    pruebas: [],
    criterio: {
      title: "Lo que cuidamos en una tienda",
      items: [
        SIN_CARAS,
        { title: "El personal no infla el recuento", desc: "Quien trabaja en la tienda entra y sale muchas veces. Se descuenta por zonas, por horario o por uniforme, y se comprueba en la prueba." },
        LEY,
        { title: "No te vendemos un detector de ladrones", desc: "Marcar a alguien como sospechoso por cómo se mueve falla a menudo y trae problemas legales. Medimos visitas, colas y zonas." },
      ],
    },
    precio: { title: "Cuánto cuesta en una tienda", texto: PRECIO },
    faq: [
      SIRVEN,
      { q: "¿Cómo de exacto es el recuento?", a: "Depende sobre todo del ángulo. Una cámara alta que mira hacia abajo cuenta mucho mejor que una que ve la puerta de lado, donde unas personas tapan a otras. Por eso contamos a mano un tramo de tu propio vídeo y te damos la diferencia antes de instalar nada." },
      { q: "¿Cuenta dos veces a quien sale y vuelve a entrar?", a: "Sí, como dos visitas, porque no reconoce a las personas. Para comparar horas y días no importa: el efecto se repite todos los días. Si necesitas personas únicas, haría falta identificarlas, y eso no lo hacemos." },
      { q: "¿Necesito conectar el TPV?", a: "Solo para calcular la conversión. Vale con que exporte los tickets con su hora, por API o en un fichero diario. Las visitas, las colas y las zonas se miden sin él." },
      { q: "¿Para qué tiendas compensa?", a: "Para las que tienen cola en horas punta, varias personas por turno o más de una tienda que comparar. En un local donde siempre atiende la misma persona, el dato rara vez cambia una decisión." },
      VIDEO_FUERA,
      PLAZO,
    ],
    enlaces: [
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
      { href: "/blog/camaras-con-ia-en-supermercados", label: "Cámaras con IA en supermercados" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/videoanalitica-varios-locales", label: "Para cadenas con varios locales" },
      { href: "/camaras-con-ia-para-restaurantes", label: "Cámaras con IA para restaurantes" },
    ],
  },
  {
    slug: "videoanalitica-varios-locales",
    nombre: "Videoanalítica para varios locales",
    seoTitle: "Videoanalítica con IA para cadenas y varios locales",
    metaDescription:
      "Videoanalítica para cadenas y franquicias: esperas, colas, afluencia y horarios de todos tus locales en un panel, con las cámaras y grabadores que ya tienes.",
    cta: "Consulta si tus cámaras sirven",
    serviceType: "Videoanalítica con IA para cadenas y franquicias",
    h1: "Todos tus locales medidos igual, con las cámaras que ya tienen",
    lead: [
      "Cuando llevas varios restaurantes, tiendas o gimnasios, cada encargado te cuenta su versión. La videoanalítica mide lo mismo en todos: cuánto se espera, cuánta gente entra, a qué hora se abre y se cierra. Los datos llegan a un solo panel y los avisos, al encargado de cada local.",
      "Se empieza por un local. Si la medida es fiable y cambia alguna decisión, se copia la configuración a los demás por fases.",
    ],
    trabajos: {
      title: "Qué se ve desde la oficina",
      items: [
        { title: "Comparar locales con la misma regla", desc: "La espera media, la afluencia y la ocupación de cada local en las mismas franjas, para saber cuál necesita ayuda y cuál tiene algo que enseñar." },
        { title: "Aperturas y cierres", desc: "La hora a la que de verdad hay actividad en cada local, frente a la prevista." },
        { title: "Avisos en dos niveles", desc: "El encargado recibe lo que puede resolver en el momento. La oficina, solo lo que se repite o lo que nadie ha atendido." },
        { title: "Movimiento fuera de horario", desc: "Aviso si aparece una persona con el local cerrado. Es una ayuda para ti y no sustituye a una alarma conectada a una central." },
        { title: "Vídeo y TPV por su hora", desc: "Si el TPV da las anulaciones y devoluciones con su hora, cada una queda unida a la cámara y al minuto, para no revisar horas de grabación." },
        { title: "Informe semanal", desc: "Lo que ha cambiado en cada local respecto a la semana anterior, con las dos o tres cosas que merece la pena mirar." },
      ],
    },
    proceso: {
      title: "De un local a todos",
      items: [
        { title: "Inventario", desc: "Qué cámaras, grabador, TPV y conexión tiene cada local. Una captura de cada cámara basta para ver cuáles sirven." },
        { title: "Un local piloto", desc: "Elegimos uno normal, no el mejor ni el peor. Acordamos por escrito qué se mide y qué acierto hace falta para seguir." },
        { title: "Revisión del resultado", desc: "Comparamos a mano una muestra de grabaciones con lo que dice el sistema. Decides con ese dato." },
        { title: "Despliegue por fases", desc: "Cada local nuevo lleva su ordenador y sus zonas, con los mismos límites de partida. Se ajustan solo donde el local es distinto." },
      ],
    },
    tabla: {
      title: "Qué comprobar en cada local antes de empezar",
      intro: "Es la lista que pedimos. Con ella se sabe pronto si el despliegue es sencillo o si hay locales que necesitan algo más:",
      cabecera: ["Qué", "Qué necesitamos", "Si no lo hay"],
      filas: [
        ["Grabador", "Marca y modelo, con acceso por RTSP u ONVIF", "Se leen las cámaras directamente o se cambia el grabador"],
        ["Cámaras", "Una captura de cada una, en hora de trabajo", "Se recoloca o se añade la que falte"],
        ["Red", "Un cable y un enchufe junto al grabador, e internet normal", "Se resuelve antes de instalar"],
        ["TPV", "Exportar tickets y anulaciones con su hora", "Se mide sin cruzar con ventas"],
        ["Protección de datos", "Carteles, registro de actividades y plantilla informada", "Te damos los textos para tu asesor"],
      ],
      nota: "Por internet viajan los avisos y los datos, no el vídeo continuo, así que no hace falta una línea especial.",
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "automatizacion-procesos-ia", "desarrollo-software-a-medida"] },
    pruebas: [],
    criterio: {
      title: "Lo que suele torcer estos proyectos",
      items: [
        { title: "Empezar por todos a la vez", desc: "Un error de configuración repetido en veinte locales es mucho más caro que en uno. Por eso hay piloto." },
        { title: "Usarlo como ranking de empleados", desc: "Los datos van por local, zona y franja. Evaluar a personas con IA en el trabajo entra en los usos de alto riesgo del Reglamento europeo, y no es lo que hacemos." },
        SIN_CARAS,
        LEY,
      ],
    },
    precio: {
      title: "Cuánto cuesta en varios locales",
      texto:
        "El piloto tiene su propio precio cerrado. Después, cada local lleva una instalación y una cuota mensual según el número de cámaras que se analicen, y la conexión con el TPV y el panel de la oficina se presupuestan una sola vez para toda la cadena. Con el inventario de locales te damos el total por escrito antes de empezar.",
    },
    faq: [
      { q: "¿Sirve si cada local tiene cámaras distintas?", a: "Sí, mientras cada grabador o cámara dé la imagen por RTSP u ONVIF. El panel es el mismo para todos. Lo que cambia en cada local son las zonas que se dibujan y, a veces, alguna cámara que hay que recolocar." },
      { q: "¿Puede haber un piloto en un solo local?", a: "Es como lo hacemos. Se elige un local, se acuerda qué se mide y cómo se comprueba, y al terminar decides si se amplía. El piloto se paga, porque lleva equipo y trabajo." },
      { q: "¿Se ven las imágenes de todos los locales desde la oficina?", a: "El panel enseña datos y avisos, no vídeo en directo. Para ver una grabación se usa la aplicación del grabador, como hasta ahora, y con los permisos que ya tengas puestos." },
      { q: "¿Qué pasa si un local se queda sin internet?", a: "El análisis se hace en el propio local, así que no depende de la nube para mirar el vídeo. Sin conexión no salen los avisos al móvil, pero las mediciones se siguen guardando en el ordenador del local." },
      { q: "¿Sustituye a la alarma o a la empresa de seguridad?", a: "No. Es una herramienta de gestión. La seguridad conectada a una central la presta una empresa autorizada, y conviene mantenerla." },
      SIRVEN,
    ],
    enlaces: [
      { href: "/camaras-con-ia-para-restaurantes", label: "Cámaras con IA para restaurantes" },
      { href: "/camaras-con-ia-para-tiendas", label: "Cámaras con IA para tiendas" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
    ],
  },
];
