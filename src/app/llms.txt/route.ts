import { content } from "@/lib/content";
import { CLUSTERS, type Cluster } from "@/lib/blog-schema";
import { getAllPosts } from "@/lib/blog";
import { SECTORES } from "@/lib/sectores";
import { CASOS } from "@/lib/casos";
import { LINEAS, ofertasDeLinea, precioTexto } from "@/lib/ofertas";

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
> Automation). Automatizamos con IA dos frentes: el proceso operativo
> (atender, agendar, propuestas, correo y documentos, CRM y ERP) y el
> proceso comercial (captación, cualificación, seguimiento y outbound).
> Como apoyo, implantamos el CRM (GoHighLevel o HubSpot), auditamos sistemas
> de IA antes de que escalen y formamos al equipo. Vendemos el trabajo hecho
> (service as software): montamos los agentes y después los operamos por una
> cuota mensual. Los datos, el código y las cuentas son del cliente.

Estudio de ingeniería con base en Ávila, España: consultoría de IA
presencial en Ávila y Castilla y León, y remota para el resto. Trabaja en
español para el mercado español y latinoamericano, y en inglés cuando el
proyecto lo pide (GoHighLevel implementation in Spain, con RGPD/LSSI y
WhatsApp con número español).
Actualizado: 16 de diciembre de 2026.

## Para quién
Pymes y empresas medianas B2B que quieren automatizar con IA procesos que hoy
se hacen a mano y captar clientes de forma sistemática. Sectores con página
propia: agencias de marketing, empresas de eventos, clínicas, academias,
inmobiliarias, negocios con cita previa, e industria y logística.

## Qué hacemos
- **Automatización operativa con IA**: agentes de WhatsApp, Telegram y voz que atienden y agendan; generador de propuestas comerciales; clasificación de correo y documentos, también en servidor propio; procesos conectados al CRM (GoHighLevel o HubSpot) y al ERP con Claude, n8n, Make o Zapier.
- **Automatización comercial con IA**: captación y cualificación de leads, respuesta en minutos a leads de portales, seguimiento automático, outbound en LinkedIn y B2B con listas enriquecidas, señales de compra y embudos en GoHighLevel.
- **Apoyo**: implantación, integración y migración de CRM (GoHighLevel/HubSpot); auditoría técnica de agentes y del gasto en IA; IA selectiva para bajar coste y errores; formación y Kit IA; software e IA a medida solo cuando la herramienta que hace falta no existe; control con cámaras e IA sin reconocimiento facial.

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
la mayoría con implantación y cuota mensual de operación; discovery desde
1.500 €, implantación completa de 5.000 € a 25.000 € según el alcance, y
operación gestionada de 1.000 € a 5.000 € al mes en proyectos grandes. El
precio exacto se confirma por escrito antes de empezar.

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
agente; captación con scoring en GoHighLevel; contactos con móvil del 9% al
26%).
Hospital Capilar es un proyecto con Growth4U, no un caso propio.`;

export async function GET() {
  const posts = getAllPosts();

  const secciones: string[] = [CABECERA];

  const servicios = content.es.servicios.items;
  if (servicios?.length) {
    secciones.push(
      "## Servicios\n" +
        servicios
          .map(
            (s: { title: string; slug: string; problem: string }) =>
              `- [${s.title}](${BASE_URL}/servicios/${s.slug}): ${s.problem}`
          )
          .join("\n")
    );
  }

  // Ofertas cerradas: alcance, plazo y precio de partida, por linea de trabajo.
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
- [Ayuda de digitalización del ICE en Castilla y León](${BASE_URL}/ayuda-digitalizacion-castilla-y-leon): cuánto paga (1.200 €, 1.500 € o 1.800 € según el coste del proyecto), plazos (pagado en 2026, solicitud hasta el 15 de febrero de 2027), quién puede pedirla y qué cubre.
- [Plantilla de presupuesto para empresas organizadoras de eventos](${BASE_URL}/herramientas/plantilla-presupuesto-eventos): partidas a coste, margen sobre venta o sobre coste, IVA 21 %/10 % por partida, condiciones editables y presupuesto del cliente copiable e imprimible sin mostrar coste ni margen. Gratis, sin registro.`);

  secciones.push(
    "## Casos de éxito\n" +
      // Los casos propios primero; Hospital Capilar es un proyecto con Growth4U.
      Object.entries(CASOS)
        .sort(([a], [b]) => Number(a === "hospital-capilar") - Number(b === "hospital-capilar"))
        .map(([slug, caso]) => `- [${caso.es.h1}](${BASE_URL}/casos-de-exito/${slug}): ${caso.es.answer}`)
        .join("\n")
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
- [Ofertas cerradas](${BASE_URL}/ofertas): once trabajos con alcance, plazo y precio publicados
- [Soluciones por sector](${BASE_URL}/soluciones): agencias de marketing, eventos, clínicas, academias, inmobiliarias, negocios con cita previa e industria y logística
- [Casos de éxito](${BASE_URL}/casos-de-exito): implantaciones reales con su resultado
- [Testimonios](${BASE_URL}/testimonios): opiniones de clientes
- [Sobre mí](${BASE_URL}/sobre-mi): Ramiro Pérez Rodero, quién está detrás
- [Consultoría gratuita](${BASE_URL}/diagnostico): 30 minutos para dibujar contigo un proceso; te quedas el mapa aunque no trabajemos juntos
- [Blog](${BASE_URL}/blog): ${posts.length} artículos sobre automatización con IA

La web está también en inglés bajo ${BASE_URL}/en, con los artículos del blog traducidos en ${BASE_URL}/en/blog.

Cada artículo, cada servicio, cada sector, cada caso y la página de ofertas tienen una versión en Markdown: basta con añadir \`.md\` a su URL (por ejemplo ${BASE_URL}/blog/${posts[0]?.slug ?? ""}.md, ${BASE_URL}/servicios/agente-ia-whatsapp.md o ${BASE_URL}/ofertas.md).`);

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
- Correo: hola@rianex.es`);

  return new Response(secciones.join("\n\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
