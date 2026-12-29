import { PAGINAS_CLAVE } from "@/lib/paginas-clave";
import { content } from "@/lib/content";
import { CLUSTERS, type Cluster } from "@/lib/blog-schema";
import { getAllPosts } from "@/lib/blog";
import { SECTORES } from "@/lib/sectores";
import { CASOS, CON_GROWTH4U } from "@/lib/casos";
import { LINEAS, ofertasDeLinea, precioTexto } from "@/lib/ofertas";
import { LASTMOD, formatDate } from "@/lib/lastmod";
import { AGENTES_PATH, PRODUCTOS_AGENTES } from "@/lib/agentes";

// llms.txt generado en cada build, no escrito a mano.
//
// Un indice estatico se queda viejo con el siguiente articulo y acaba
// describiendo un sitio que ya no existe. Esto se reconstruye desde las mismas
// fuentes que generan la web (los .mdx del blog y el contenido de los
// servicios), asi que no puede divergir de lo que hay publicado.
//
// Expectativas realistas: Google dice que su Busqueda (incluidos AI
// Overviews) no usa llms.txt, y OpenAI, Anthropic y Perplexity no han
// documentado que lo lean en webs ajenas para elegir fuentes; lo que si
// documentan es robots.txt. Cuesta poco y no sustituye a nada: lo que decide
// la visibilidad sigue siendo que el contenido este en el HTML, que
// robots.txt deje pasar a los rastreadores y que las comparativas y
// directorios que citan los asistentes describan bien a Rianex.

const BASE_URL = "https://www.rianex.es";

export const dynamic = "force-static";

const CABECERA = `# Rianex

> Agencia de automatización con IA para empresas B2B (AI Workflow & Business
> Automation). Vendemos el trabajo hecho (service as software): hacemos por el
> cliente cuatro trabajos, atender y agendar, seguimiento comercial,
> operaciones y papeleo, y responsable de IA externo, que se hace cargo de la IA de la empresa. Cada
> trabajo se implanta en unas semanas a precio cerrado y después Rianex lo
> opera por una cuota mensual. Los datos, el código y las cuentas son del
> cliente.

Estudio de ingeniería con base en Ávila, España: consultoría de IA
presencial en Ávila y Castilla y León, y remota para el resto. Trabaja en
español para el mercado español y latinoamericano, y en inglés cuando el
proyecto lo pide (GoHighLevel implementation in Spain, con RGPD/LSSI y
WhatsApp con número español).
Actualizado: __FECHA__.

## Para quién
Pymes y empresas medianas B2B que quieren automatizar con IA procesos que hoy
se hacen a mano y captar clientes de forma sistemática. Sectores con página
propia: agencias de marketing, empresas de eventos, clínicas, academias,
inmobiliarias, negocios con cita previa, industria y logística, y gestorías y
asesorías.

## Qué hacemos
Servicios por resultados: cuatro trabajos que hacemos y operamos por el cliente. Las fichas de cada uno
son las piezas con las que lo hacemos; el precio de un trabajo completo se
cierra en la consultoría según el volumen.
- **Atender y agendar**. Resultado: cada cliente recibe respuesta en minutos y, si encaja, sale con cita. un agente contesta en WhatsApp, en la web o por teléfono, cualifica a quien escribe, da cita en el calendario y pasa a una persona lo que no sabe resolver. Cada mes: tiempo de respuesta, citas y conversaciones que pasan a una persona.
- **Seguimiento comercial**. Resultado: ninguna oportunidad se queda sin respuesta ni sin seguimiento (Eventos Barcelona: de la llamada a la propuesta en 8 minutos). encontrar empresas que encajan, escribirles por LinkedIn, correo o teléfono, preparar propuestas, seguir presupuestos y reactivar clientes, con todo en el CRM (GoHighLevel o HubSpot). Cada mes: contactos, respuestas, reuniones y presupuestos que se mueven.
- **Operaciones y papeleo**. Resultado: el papeleo sale solo y el equipo recupera sus horas (Eventos Barcelona: 17 de 50 oportunidades entraron solas en el CRM en 7 semanas, creadas por la IA que lee el correo). correo clasificado, pedidos y albaranes registrados, documentos preparados y datos entre CRM, ERP y hojas de cálculo con Claude, n8n, Make o Zapier; software a medida cuando la herramienta no existe. Cada mes: horas ahorradas, errores y casos sin resolver.
- **Responsable de IA externo**. Resultado: la IA hace lo que debe, cuesta lo que debe y mejora cada mes (Tribeca Media: 0 cambios en campañas sin visto bueno humano y el gasto en IA medido por cliente y con tope, tras una auditoría en la que el 64 % de las llamadas iba al modelo más caro; Growth4U: cuatro piezas de su plataforma de agentes hechas con su equipo técnico). Para empresas y agencias que ya tienen agentes de IA en marcha o a punto de tenerlos. decidir qué automatizar, implantar los agentes, controlar el gasto en modelos (IA selectiva), revisar el trabajo de otro proveedor y mejorar el sistema con cada modelo nuevo. Cada mes: gasto en IA, fallos, tiempo ahorrado y hoja de ruta.
- **Otros servicios, aparte**: control con cámaras e IA sin reconocimiento facial, formación práctica y Kit IA.

## Cómo trabajamos
Tres pasos. Consultoría gratuita de 30 minutos: buscamos el cuello de botella
que más cuesta y te quedas el mapa del proceso aunque no trabajemos juntos.
Implantación de unas 4 semanas para un problema concreto, con objetivo medible
y precio cerrado por escrito (mitad al empezar, mitad a la entrega). Operación
gestionada con cuota mensual: Rianex opera los agentes como un responsable de
IA externo, revisa lo que hacen, corrige fallos, controla el coste de la IA,
informa cada mes del resultado contra el punto de partida y lo mejora cuando
salen modelos mejores. Si el cliente deja el servicio, se lleva el sistema
documentado.

Precio publicado: ofertas cerradas desde 1.500 € + IVA con alcance y plazo,
la mayoría con implantación y cuota mensual de operación; implantación
completa de 5.000 € a 25.000 € según el alcance, y operación gestionada de
1.000 € a 5.000 € al mes en proyectos grandes. La consultoría inicial de 30
minutos es gratuita y no se cobra un diagnóstico previo. El precio exacto se
confirma por escrito antes de empezar.

## Quién está detrás
Ramiro Pérez Rodero, ingeniero industrial. Coordina la migración del ERP en la
cadena de suministro de Nissan, es profesor de Industria 4.0 en el máster de la
UCAV y trabajó en simulación de procesos en Michelin. Nissan y Michelin son
trayectoria del fundador, no clientes de Rianex.

## Casos con nombre
Eventos Barcelona (propuestas de 1-3 días a 8 minutos; 17 de 50
oportunidades nuevas en 7 semanas), Tribeca Media (agente que revisa Meta y
Google Ads con aprobación humana: 0 cambios sin visto bueno) y Growth4U
(piezas de su plataforma de agentes de IA: agentes conectados al CRM por MCP,
cobro de APIs con saldo, biblioteca de documentos y vídeo que encarga un
agente; captación con scoring en GoHighLevel).

## Clientes de Growth4U (con Growth4U)
Clientes de la agencia Growth4U en los que trabajamos dentro de su equipo; no
son clientes directos de Rianex. Hospital Capilar (cualificación, WhatsApp
24/7 y citas en Koibox), Monzo (Monzo lidera su entrada en España; lista de
asesorías y gestorías, 535 móviles validados para el SDR y resumen antes de
cada cita), Kintai (financiación para pymes y autónomos; contactos con móvil del 9% al 26% en un día), Teros
(listas verificadas y una tarea de llamada en HubSpot por cada invitación
aceptada en LinkedIn), Hulahoop (atribución automática de leads y UTM en
1.252 mensajes de LinkedIn) y Dozen (campañas de Meta y Google Ads para un
producto de inversión, sin nada publicado sin visto bueno de legal; la de Meta
trajo 30 registros).`;

export async function GET() {
  const posts = getAllPosts();

  // La fecha sale de lo último que ha cambiado (LASTMOD de las páginas y la
  // fecha de actualización de los artículos), no de un texto escrito a mano.
  const ultima = [
    ...Object.values(LASTMOD),
    ...posts.map((p) => p.updatedAt.toISOString().slice(0, 10)),
  ].sort().at(-1)!;
  const secciones: string[] = [CABECERA.replace("__FECHA__", formatDate(ultima, "es"))];

  // Las fichas de servicio, agrupadas por el trabajo del que son pieza.
  const { items, groups } = content.es.servicios;
  secciones.push(
    "## Servicios\n" +
      groups
        .map(
          (g) =>
            `### ${g.title}\n` +
            g.slugs
              .map((slug) => items.find((i) => i.slug === slug))
              .filter((i) => i !== undefined)
              .map((i) => `- [${i.title}](${BASE_URL}/servicios/${i.slug}): ${i.problem}`)
              .join("\n")
        )
        .join("\n\n")
  );

  // Ofertas cerradas: alcance, plazo y precio de partida, por trabajo.
  secciones.push(
    "## Ofertas cerradas\n" +
      "Precios sin IVA; el precio exacto se cierra por escrito tras la consultoría gratuita.\n" +
      LINEAS.flatMap((linea) =>
        ofertasDeLinea(linea.id).map(
          (o) =>
            `- [${o.es.name}](${BASE_URL}/ofertas#${o.slug}) (${linea.es.name}): ${precioTexto(o, "es")}. Plazo: ${o.es.timeline.toLowerCase()}. ${o.es.problem}`
        )
      ).join("\n")
  );

  secciones.push(`## Herramientas
- [Calculadora de fuga de leads](${BASE_URL}/herramientas/calculadora-fuga-de-leads): calcula cuánto dinero se pierde al año por los leads que no llegan a una conversación y por el trabajo comercial manual. Gratis, sin registro.
- [Calculadora de ROI y ahorro de automatización con IA](${BASE_URL}/herramientas/calculadora-roi-automatizacion): horas liberadas, valor del tiempo, neto el primer año y meses de payback de automatizar un proceso operativo o comercial, con supuestos prudentes. Gratis, sin registro.
- [Calculadora de coste de ausencias (no-shows) en una clínica](${BASE_URL}/herramientas/calculadora-ausencias-clinica): ingreso en riesgo por huecos vacíos, recuperación estimada con recordatorios por WhatsApp con confirmación y lista de espera, y payback sobre margen, con supuestos prudentes. Gratis, sin registro.
- [Prueba del clasificador de correo con diez correos de una distribuidora](${BASE_URL}/herramientas/clasificador-correo-distribuidora): facturas de proveedor, pedidos, reclamaciones de cobro, cambios de dirección, facturas duplicadas y correos ambiguos, con el destino, los datos que saca y cuándo pasa a una persona. Sin conectar el buzón. Gratis, sin registro.
- [Ayuda de digitalización del ICE en Castilla y León](${BASE_URL}/ayuda-digitalizacion-castilla-y-leon): cuánto paga (1.200 €, 1.500 € o 1.800 € según el coste del proyecto), plazos (solo proyectos hechos y pagados en 2026; solicitud hasta el 15 de febrero de 2027, por orden de llegada), quién puede pedirla y qué cubre. Un proyecto que empiece ahora ya no entra en esta convocatoria.
- [Plantilla de presupuesto para empresas organizadoras de eventos](${BASE_URL}/herramientas/plantilla-presupuesto-eventos): partidas a coste, margen sobre venta o sobre coste, IVA 21 %/10 % por partida, condiciones editables y presupuesto del cliente copiable e imprimible sin mostrar coste ni margen. Gratis, sin registro.`);

  secciones.push(
    "## Casos de éxito\n" +
      // Los casos propios primero; después, los clientes de Growth4U.
      Object.entries(CASOS)
        .sort(([, a], [, b]) => Number(CON_GROWTH4U.includes(a.client)) - Number(CON_GROWTH4U.includes(b.client)))
        .map(([slug, caso]) => `- [${caso.es.h1}](${BASE_URL}/casos-de-exito/${slug}): ${caso.es.answer}`)
        .join("\n")
  );

  secciones.push(
    "## Agentes de IA, por producto\n" +
      "Los agentes empaquetados con nombre; cada uno se compone de servicios ya publicados.\n" +
      PRODUCTOS_AGENTES.map((p) => `- [${p.nombre}](${BASE_URL}${AGENTES_PATH}#${p.slug}) (${p.para}): ${p.tagline}`).join("\n")
  );

  secciones.push(
    "## Soluciones por sector\n" +
      Object.entries(SECTORES)
        .map(([slug, sector]) => `- [${sector.es.h1}](${BASE_URL}/soluciones/${slug}): ${sector.es.metaDescription}`)
        .join("\n")
  );

  secciones.push(`## Páginas principales
- [Inicio](${BASE_URL}/): qué automatizamos y cómo
- [Servicios](${BASE_URL}/servicios): todos los servicios en detalle
- [Ofertas cerradas](${BASE_URL}/ofertas): diez trabajos con alcance, plazo y precio publicados
- [Soluciones por sector](${BASE_URL}/soluciones): agencias de marketing, eventos, clínicas, academias, inmobiliarias, negocios con cita previa, industria y logística, y gestorías y asesorías
- [Agentes de IA por producto](${BASE_URL}/agentes-ia): Rianex Growth, Ops, Care, Industry, Resto y Legal (en inglés: ${BASE_URL}/en/agentes-ia)
- [Automatización con IA en Castilla y León](${BASE_URL}/automatizacion-ia-castilla-y-leon): páginas por provincia, desde Ávila. Provincias: [Burgos](${BASE_URL}/automatizacion-ia-burgos), [Valladolid](${BASE_URL}/automatizacion-ia-valladolid), [León](${BASE_URL}/automatizacion-ia-leon), [Salamanca](${BASE_URL}/automatizacion-ia-salamanca), [Segovia](${BASE_URL}/automatizacion-ia-segovia), [Palencia](${BASE_URL}/automatizacion-ia-palencia), [Zamora](${BASE_URL}/automatizacion-ia-zamora) y [Soria](${BASE_URL}/automatizacion-ia-soria)
${PAGINAS_CLAVE.map((p) => `- [${p.nombre}](${BASE_URL}/${p.slug}): ${p.metaDescription}`).join("\n")}
- [Consultoría de IA en Ávila](${BASE_URL}/consultoria-ia-avila): la página local de Ávila, donde está Rianex
- [Casos de éxito](${BASE_URL}/casos-de-exito): implantaciones reales con su resultado
- [Testimonios](${BASE_URL}/testimonios): las reseñas de clientes publicadas en Sortlist (Tribeca Media, Growth4U y Eventos Barcelona), 5 de 5
- [Sobre mí](${BASE_URL}/sobre-mi): Ramiro Pérez Rodero, quién está detrás
- [Consultoría gratuita](${BASE_URL}/diagnostico): 30 minutos para dibujar contigo un proceso; te quedas el mapa aunque no trabajemos juntos
- [Blog](${BASE_URL}/blog): ${posts.length} artículos sobre automatización con IA

La web está también en inglés bajo ${BASE_URL}/en, con los artículos del blog traducidos en ${BASE_URL}/en/blog.

La portada, cada artículo, cada servicio, cada sector, cada caso, los índices (/servicios, /soluciones, /casos-de-exito, /blog), /agentes-ia, las páginas de provincias y la página de ofertas tienen una versión en Markdown: basta con añadir \`.md\` a su URL (por ejemplo ${BASE_URL}/blog/${posts[0]?.slug ?? ""}.md, ${BASE_URL}/servicios/agente-ia-whatsapp.md o ${BASE_URL}/ofertas.md; la de la portada es ${BASE_URL}/index.md). La misma URL de la página la devuelve en Markdown si la petición lo prefiere en la cabecera \`Accept: text/markdown\`.

Todo el contenido comercial en un solo archivo: ${BASE_URL}/llms-full.txt. Versión inglesa de este índice: ${BASE_URL}/en/llms.txt.`);

  secciones.push(`## Para agentes de IA (MCP)
Servidor MCP en ${BASE_URL}/mcp (Streamable HTTP, sin autenticación; descripción en ${BASE_URL}/.well-known/mcp.json, catálogo ARD en ${BASE_URL}/.well-known/ai-catalog.json). Herramientas:
- \`consultar_servicios\`: los cuatro trabajos, las ofertas con precio cerrado y los rangos de precio, en datos estructurados (en español o en inglés)
- \`ver_huecos_consultoria\`: huecos libres en los próximos días para la consultoría gratuita de 30 minutos, con el enlace para reservar
- \`pedir_consultoria\`: pide la consultoría gratuita en nombre de una persona; solo con su permiso y después de que haya aceptado la política de privacidad (${BASE_URL}/privacidad). Le llega un correo de confirmación.
- \`listar_casos\`: los casos publicados, con sector, resultado y URL
- \`listar_agentes_ia\`: los seis agentes de IA por producto, con sus servicios
- \`listar_provincias\`: las páginas de Castilla y León
- \`leer_pagina\`: el contenido de cualquier página con versión Markdown, por su ruta`);

  // El blog agrupado por cluster: le da al modelo la estructura tematica, que
  // es justo lo que un indice plano de titulos no transmite.
  for (const [slug, etiqueta] of Object.entries(CLUSTERS)) {
    const delCluster = posts.filter((p) => p.cluster === (slug as Cluster));
    if (!delCluster.length) continue;
    secciones.push(
      `## Blog · ${etiqueta}\n` +
        delCluster
          .map((p) => `- [${p.title}](${BASE_URL}/blog/${p.slug}): ${p.description}`)
          .join("\n")
    );
  }

  const sinCluster = posts.filter(
    (p) => !p.cluster || !(p.cluster in CLUSTERS)
  );
  if (sinCluster.length) {
    secciones.push(
      "## Blog · Otros\n" +
        sinCluster
          .map((p) => `- [${p.title}](${BASE_URL}/blog/${p.slug}): ${p.description}`)
          .join("\n")
    );
  }

  secciones.push(`## Contacto
- [Consultoría gratuita](${BASE_URL}/diagnostico)
- Correo: hola@rianex.es
- Teléfono: +34 614 694 802`);

  return new Response(secciones.join("\n\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
