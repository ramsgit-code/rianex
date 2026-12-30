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
// - /camaras-con-ia-para-parkings, -almacenes y -gimnasios (este, «aforo gimnasio»).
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
  {
    slug: "camaras-con-ia-para-parkings",
    nombre: "Cámaras con IA para parkings",
    seoTitle: "Cámaras con IA para parking: plazas libres y estancias",
    metaDescription:
      "Las cámaras del parking cuentan plazas libres por zona, miden cuánto se queda cada coche y avisan de colas o plazas mal usadas. Sin un sensor en cada plaza.",
    serviceType: "Videoanalítica con IA para aparcamientos",
    cta: "Consulta si tus cámaras sirven",
    h1: "Cámaras con IA para parkings: plazas libres sin un sensor en cada una",
    lead: [
      "Las cámaras que ya vigilan tu aparcamiento pueden decir cuántas plazas quedan libres en cada zona, cuánto lleva aparcado cada coche y cuándo se forma cola en la barrera. El vigilante recibe el aviso y tú ves la ocupación por horas en un panel.",
      "Sirve para un parking público y también para el de un supermercado, un hotel, un hospital o una empresa, donde el problema suele ser quien deja el coche todo el día sin ser cliente.",
    ],
    media: {
      video: {
        src: "/videos/camaras-supermercado.mp4",
        poster: "/videos/camaras-supermercado.jpg",
        ui: "/videos/camaras-supermercado-ui.webp",
        duration: "PT1M41S",
        uploadDate: "2026-11-24T09:00:00+01:00",
        nota: "Simulación con el aparcamiento de un supermercado y datos ficticios. Enseña también las cajas y la limpieza.",
      },
    },
    trabajos: {
      title: "Qué puedes medir en un parking",
      items: [
        { title: "Plazas libres por zona", desc: "Cuántas quedan en cada planta o sector ahora mismo, para mostrarlo en tu web o en un panel de la entrada que admita datos externos." },
        { title: "Cuánto se queda cada coche", desc: "El tiempo en la plaza, con aviso cuando pasa del límite del parking de clientes o de la zona de carga." },
        { title: "Plazas mal usadas", desc: "Un coche en zona de paso, una zona de carga ocupada media mañana o una plaza de recarga que lleva horas con el mismo vehículo." },
        { title: "Colas en la barrera", desc: "Cuántos coches esperan para entrar o salir, con aviso antes de que la fila llegue a la calle." },
        { title: "Ocupación por hora", desc: "Cuándo se llena, qué planta queda siempre medio vacía y cuánto dura una estancia normal." },
        { title: "Matrículas, solo si hacen falta", desc: "Para cruzar entradas con tickets o abonados. Necesita una cámara bien colocada en el carril y tiene más obligaciones de protección de datos." },
      ],
    },
    proceso: {
      title: "Cómo se pone en marcha",
      items: [
        { title: "Miramos el plano y las cámaras", desc: "Con una captura de cada cámara se ve qué plazas quedan cubiertas y cuáles tapa una columna." },
        { title: "Probamos con tus grabaciones", desc: "Un día con el parking lleno y otro tranquilo. Contamos a mano las plazas en varios momentos y lo comparamos con lo que dice la IA." },
        { title: "Dibujamos plazas y zonas", desc: "Cada plaza se marca sobre la imagen. Las de carga, recarga o clientes llevan su propio límite de tiempo." },
        { title: "Instalamos y conectamos", desc: "El ordenador se queda junto al grabador. Si tu barrera o tu control de accesos comparte datos, los cruzamos." },
      ],
    },
    tabla: {
      title: "Sensores, barrera o cámaras con IA",
      intro: "Las tres cosas cuentan coches, pero no responden a lo mismo:",
      cabecera: ["", "Sensor en cada plaza", "Contador en la barrera", "IA sobre tus cámaras"],
      filas: [
        ["Qué instala", "Un sensor por plaza y su red", "Lazos o fotocélulas en entrada y salida", "Un ordenador conectado al grabador"],
        ["Qué sabe", "Si esa plaza está ocupada", "Cuántos coches hay dentro", "Qué plazas están ocupadas, cuánto tiempo y si hay cola"],
        ["Dónde falla", "Coste y mantenimiento cuando hay muchas plazas", "No dice dónde está el hueco", "Columnas, coches altos que tapan y poca luz"],
        ["Cuándo elegirlo", "Quieres una luz sobre cada plaza", "Te basta con «libre» o «completo»", "Ya tienes cámaras y te interesan también las estancias"],
      ],
      nota: "Si te basta con un cartel de «libre» o «completo», el contador de la barrera es lo más sencillo, y puede que ya lo tengas.",
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "automatizacion-procesos-ia", "desarrollo-software-a-medida"] },
    pruebas: [],
    criterio: {
      title: "Lo que cuidamos en un aparcamiento",
      items: [
        { title: "Sin matrículas por defecto", desc: "Para contar plazas y medir estancias basta con seguir al coche mientras está en la plaza. La matrícula es un dato personal: si se lee, se guarda solo lo necesario y se informa." },
        { title: "El aviso no es una multa", desc: "El sistema señala una plaza y una hora. Lo que se haga después lo decide una persona, que comprueba antes si hay un motivo." },
        { title: "De noche también cuenta", desc: "Un parking al aire libre cambia mucho entre el mediodía y las once de la noche. La prueba incluye las dos." },
        LEY,
      ],
    },
    precio: { title: "Cuánto cuesta en un parking", texto: PRECIO },
    faq: [
      SIRVEN,
      { q: "¿Cuántas plazas cubre una cámara?", a: "Depende de la altura, del ángulo y de las columnas. Al aire libre y desde un punto alto, una sola puede ver decenas de plazas; en una planta subterránea con techo bajo, bastantes menos. Con una captura de cada cámara te decimos cuántas cubre la tuya." },
      { q: "¿Se conecta con la barrera o con el sistema de cobro?", a: "Si tu control de accesos tiene API o exporta los tickets, sí. Permite comparar la ocupación con lo cobrado y separar abonados de visitas. Si no comparte datos, las cámaras miden por su cuenta." },
      { q: "¿Puede avisar de los coches que no son de clientes?", a: "Puede avisar de los que superan el tiempo que fijes. Saber si alguien ha comprado no se ve en la imagen: haría falta cruzarlo con un ticket o validar la estancia en caja." },
      { q: "¿Funciona con lluvia o de noche?", a: "Con luz suficiente, sí. Los reflejos, los faros de frente y las zonas a oscuras son lo que más errores da. Por eso probamos con grabaciones de noche antes de instalar nada." },
      VIDEO_FUERA,
      PLAZO,
    ],
    enlaces: [
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
      { href: "/blog/camaras-con-ia-en-supermercados", label: "El parking de un supermercado como contador de visitas" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/camaras-con-ia-para-almacenes", label: "Cámaras con IA para almacenes" },
      { href: "/camaras-con-ia-para-tiendas", label: "Cámaras con IA para tiendas" },
    ],
  },
  {
    slug: "camaras-con-ia-para-almacenes",
    nombre: "Cámaras con IA para almacenes",
    seoTitle: "Cámaras con IA para almacenes: muelles y seguridad",
    metaDescription:
      "Las cámaras de tu almacén miden cuánto tarda cada camión en el muelle y avisan de salidas bloqueadas o personas en zona de carretillas. Sin identificar a nadie.",
    serviceType: "Videoanalítica con IA para almacenes y logística",
    cta: "Consulta si tus cámaras sirven",
    h1: "Cámaras con IA para almacenes: muelles, pasillos y zonas de carretillas",
    lead: [
      "Las cámaras de seguridad de un almacén ven pasar todo el día lo que nadie apunta: el camión que lleva una hora en el muelle, el palé que tapa una salida de emergencia o la persona que cruza por donde van las carretillas. La IA lo mide y avisa al jefe de turno.",
      "El tiempo de muelle es por donde solemos recomendar empezar. Se ve bien desde una cámara, se entiende sin explicaciones y enseguida dice si el retraso está en la descarga o en la espera.",
    ],
    trabajos: {
      title: "Qué puedes medir en un almacén",
      items: [
        { title: "Tiempo en cada muelle", desc: "Cuándo atraca un camión, cuánto tarda en empezar la descarga y cuándo se va. Por muelle y por franja." },
        { title: "Camiones esperando", desc: "Cuántos hay en la entrada o en la campa y desde cuándo, con aviso si la espera se alarga." },
        { title: "Salidas y pasillos despejados", desc: "Aviso si algo se queda parado delante de una salida de emergencia, de un extintor o en un pasillo marcado." },
        { title: "Personas en zona de carretillas", desc: "Aviso cuando alguien entra a pie en una zona reservada para la circulación." },
        { title: "Chaleco y casco", desc: "Si se llevan en las zonas donde son obligatorios, sin decir quién es la persona. Hay que probarlo con tus cámaras: de lejos, un casco ocupa muy pocos píxeles." },
        { title: "Resumen del turno", desc: "Tiempos por muelle, esperas e incidencias, para la reunión de la mañana." },
      ],
    },
    proceso: {
      title: "Cómo se pone en marcha",
      items: [
        { title: "Elegimos un punto del almacén", desc: "Normalmente dos o tres muelles, o la salida que siempre acaba bloqueada." },
        { title: "Probamos con tus grabaciones", desc: "Una jornada con movimiento. Apuntamos a mano las llegadas y salidas y las comparamos con las del sistema." },
        { title: "Marcamos zonas y límites", desc: "Cada muelle, pasillo y salida sobre la imagen, con los minutos que hacen saltar el aviso y quién lo recibe." },
        { title: "Instalamos y cruzamos datos", desc: "Si tu SGA o tu sistema de citas tiene API, unimos cada camión con su cita. Si no, los tiempos se miden igual." },
      ],
    },
    tabla: {
      title: "Qué se mide bien y qué hay que probar",
      intro: "Un almacén tiene techos altos, estanterías que tapan y luz desigual. Esto es lo que cambia según el caso:",
      cabecera: ["Lo que quieres saber", "Qué necesita la cámara", "Qué esperar"],
      filas: [
        ["Si hay un camión en el muelle y cuánto lleva", "Ver la boca del muelle o la campa", "Es de lo más sencillo de medir"],
        ["Si una salida está bloqueada", "Verla entera, sin que la tape una estantería", "Se distingue lo que está de paso de lo que se queda por el tiempo que lleva"],
        ["Si alguien entra a pie en zona de carretillas", "Ver el suelo de la zona", "Funciona como aviso, no como freno de emergencia"],
        ["Chaleco o casco", "Personas cerca y con buena luz", "Depende mucho de la distancia; se decide en la prueba"],
        ["Cuántas cajas lleva un palé", "Una cámara fija dedicada, con el palé siempre en el mismo sitio", "Es otro proyecto; las cámaras de seguridad no suelen valer"],
      ],
      nota: "No contamos inventario con las cámaras de seguridad. Para eso están el SGA, los lectores y, en algunos casos, un sistema de visión dedicado.",
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "automatizacion-procesos-ia", "desarrollo-software-a-medida"] },
    pruebas: [],
    criterio: {
      title: "Lo que cuidamos en un almacén",
      items: [
        { title: "No sustituye a la prevención", desc: "Ni a la señalización, ni a los resguardos, ni a la evaluación de riesgos de tu servicio de prevención. Llega después y ayuda a ver lo que se escapa." },
        { title: "Se corrige, no se sanciona", desc: "El aviso va al jefe de turno para arreglarlo en el momento. El sistema no sabe quién es cada persona ni lleva una cuenta por trabajador." },
        LEY,
        { title: "El comité, desde el principio", desc: "En un almacén la mayoría de las personas grabadas son de la plantilla. Explicar antes qué se mide y qué no evita que el proyecto nazca torcido." },
      ],
    },
    precio: { title: "Cuánto cuesta en un almacén", texto: PRECIO },
    faq: [
      SIRVEN,
      { q: "¿Se conecta con mi SGA o mi ERP?", a: "Si tiene API o exporta los datos, sí. Lo más útil es cruzar cada camión con su cita y su pedido, para saber si llegó tarde o si se le hizo esperar. Si no hay forma de conectarlo, los tiempos de muelle se miden sin él." },
      { q: "¿Puede parar una carretilla si hay alguien delante?", a: "No. Envía un aviso, y un aviso llega tarde para evitar un golpe. Para eso hay sistemas de seguridad que van en la propia carretilla. Lo que sí te dice es en qué cruce y a qué horas se repite el riesgo." },
      { q: "¿Sirve para reclamar esperas a los transportistas, o al revés?", a: "Te da la hora de llegada, de atraque y de salida, que es lo que suele faltar en esa conversación. El valor que tenga en una reclamación depende de tu contrato y de cómo se guarde el registro; consúltalo con tu asesor." },
      { q: "¿Se puede medir el rendimiento de cada operario?", a: "No lo hacemos. Los datos van por muelle, zona y turno. Evaluar a trabajadores con IA entra en los usos de alto riesgo del Reglamento europeo, y para saber por qué se atasca un muelle no hace falta." },
      VIDEO_FUERA,
      PLAZO,
    ],
    enlaces: [
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
      { href: "/blog/vision-artificial-empresas", label: "Visión artificial en empresas" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/camaras-con-ia-para-parkings", label: "Cámaras con IA para parkings" },
      { href: "/videoanalitica-varios-locales", label: "Para empresas con varios centros" },
    ],
  },
  {
    slug: "camaras-con-ia-para-gimnasios",
    nombre: "Cámaras con IA para gimnasios",
    seoTitle: "Cámaras con IA para gimnasios: aforo y uso por zona",
    metaDescription:
      "Aforo del gimnasio por zona y en tiempo real con cámaras e IA: qué salas se llenan, qué máquinas se usan y cuándo hay cola en recepción. Nunca en vestuarios.",
    serviceType: "Videoanalítica con IA para gimnasios y centros deportivos",
    cta: "Consulta si tus cámaras sirven",
    h1: "Cámaras con IA para gimnasios: aforo por zona y uso de cada sala",
    lead: [
      "El torno te dice cuánta gente ha entrado. No te dice que la zona de peso libre está a reventar mientras la sala de al lado está vacía. Con las cámaras de las zonas comunes, la IA cuenta cuántas personas hay en cada una y cuánto se usan, sin saber quién es nadie.",
      "Con ese dato puedes enseñar a tus socios cuándo venir, mover una clase de hora o decidir qué máquina comprar antes de gastarte el dinero.",
    ],
    trabajos: {
      title: "Qué puedes medir en un gimnasio",
      items: [
        { title: "Aforo por zona", desc: "Personas en musculación, cardio o salas ahora mismo, con aviso al acercarse al máximo que fijes." },
        { title: "Ocupación en tu web o tu app", desc: "«Ahora: tranquilo» o «Ahora: lleno», si tu web o tu app admite el dato. Quien puede elegir hora evita el pico." },
        { title: "Uso de las máquinas", desc: "Cuántas horas al día está ocupada cada una. Una máquina con cola a diario y otra que no toca nadie son una decisión de compra." },
        { title: "Asistencia a clases", desc: "Cuánta gente hay de verdad en la sala frente a las reservas. Las plazas reservadas que no se usan se ven enseguida." },
        { title: "Recepción sin atender", desc: "Aviso cuando alguien lleva unos minutos en el mostrador y no hay nadie detrás." },
        { title: "Horas punta reales", desc: "La curva de cada día de la semana, para ajustar turnos, limpieza y mantenimiento." },
      ],
    },
    proceso: {
      title: "Cómo se pone en marcha",
      items: [
        { title: "Vemos qué te da ya el torno", desc: "Si con las entradas y salidas te basta, no necesitas cámaras con IA y lo dejamos ahí." },
        { title: "Probamos con tus grabaciones", desc: "Una tarde entre semana, en plena hora punta. Contamos a mano varios momentos y los comparamos con el sistema." },
        { title: "Marcamos zonas y máquinas", desc: "Sobre la imagen de las cámaras de zonas comunes. Vestuarios, aseos y cabinas quedan fuera siempre." },
        { title: "Instalamos y publicamos el dato", desc: "Panel para ti y, si quieres, el aforo en tu web o en una pantalla de la entrada." },
      ],
    },
    tabla: {
      title: "¿Torno, reservas o cámaras?",
      intro: "Antes de poner IA conviene aprovechar lo que ya tienes:",
      cabecera: ["Lo que quieres saber", "Con el torno", "Con la app de reservas", "Con cámaras e IA"],
      filas: [
        ["Cuánta gente hay dentro", "Sí, si también se ficha al salir", "No", "Sí"],
        ["Cuánta gente hay en cada zona", "No", "Solo en clases", "Sí"],
        ["Quién falta a una clase reservada", "No", "Solo si se pasa lista", "Cuántos faltan, no quiénes"],
        ["Qué máquinas se usan", "No", "No", "Sí, si la cámara las ve sin que se tapen"],
        ["Qué socio ha venido", "Sí", "Sí", "No, y no hace falta"],
      ],
    },
    servicios: { title: "Con qué se combina", slugs: ["control-con-camaras-ia", "agente-ia-whatsapp", "automatizacion-procesos-ia"] },
    pruebas: [],
    criterio: {
      title: "Lo que cuidamos en un gimnasio",
      items: [
        { title: "Nunca en vestuarios ni aseos", desc: "Ni dentro ni enfocando la puerta abierta. Si quieres limpiar según el uso, se cuenta a quien pasa por el pasillo." },
        { title: "La sala de entrenamiento, con cuidado", desc: "Hay gente en ropa deportiva que no espera que la analicen. Hay que justificar por qué hace falta la cámara, informar bien a los socios y sacar solo números. Si el torno lo resuelve, mejor el torno." },
        SIN_CARAS,
        LEY,
      ],
    },
    precio: { title: "Cuánto cuesta en un gimnasio", texto: PRECIO },
    faq: [
      { q: "¿Es legal tener cámaras en un gimnasio?", a: "En zonas comunes sí, con carteles, un motivo que lo justifique y las grabaciones de seguridad borradas en un mes como máximo. En vestuarios, aseos y duchas, nunca. Analizar además el aforo o el uso de las salas es otra finalidad: hay que justificarla y contarla a socios y plantilla. Que lo revise tu asesor de protección de datos." },
      SIRVEN,
      { q: "¿Se puede mostrar el aforo a los socios?", a: "Sí. El sistema da un número por zona y ese número se puede enseñar en tu web, en una pantalla o en tu app, si permite añadirlo. Suele funcionar mejor decir «tranquilo» o «lleno» que una cifra exacta." },
      { q: "¿Corrige la técnica o cuenta repeticiones?", a: "No. Eso lo hacen aplicaciones que el socio usa con su móvil y porque quiere. Nosotros contamos personas y ocupación por zona, y no guardamos nada de cada una." },
      { q: "¿Sirve para un gimnasio que abre sin personal?", a: "Ayuda con el aforo y avisa si queda alguien dentro a la hora de cerrar. No detecta de forma fiable un accidente ni sustituye al botón de emergencia o al servicio de vigilancia que tengas." },
      VIDEO_FUERA,
      PLAZO,
    ],
    enlaces: [
      { href: "/blog/analitica-de-video-con-ia", label: "Cómo funciona la analítica de vídeo con IA" },
      { href: "/servicios/control-con-camaras-ia", label: "Control con cámaras e IA" },
      { href: "/videoanalitica-varios-locales", label: "Para cadenas con varios centros" },
      { href: "/servicios/agente-ia-whatsapp", label: "Agente de IA para reservas y dudas por WhatsApp" },
      { href: "/camaras-con-ia-para-tiendas", label: "Cámaras con IA para tiendas" },
    ],
  },
];
