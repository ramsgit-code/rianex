# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños, gerentes y responsables de operaciones o ventas de pymes y empresas medianas de España y Latinoamérica. Sectores destacados en la web, en este orden (nov-2026, decisión de Ramiro): agencias de marketing y empresas de eventos (donde están los casos propios), clínicas y hospitales, inmobiliarias y negocios con cita previa; también academias, talleres mecánicos, gestorías, B2B y distribución. Saben que "deberían estar usando IA", pero no saben qué procesos se pueden automatizar, por dónde empezar ni en quién confiar. Llegan desde Google, LinkedIn o una recomendación y deciden en pocos minutos si piden una consultoría.

## Product Purpose

Rianex es una agencia de automatización con IA. Foco decidido por Ramiro el 13-dic-2026: **automatización con IA del proceso comercial y de las operaciones internas**, dos pilares bajo una misma idea. La consultoría gratuita es la puerta de entrada; CRM, auditoría, formación, software a medida y cámaras son apoyo o líneas secundarias, no titulares al mismo nivel.

1. **Automatización operativa con IA**: atender y agendar, propuestas, correo y documentos, procesos conectados al CRM y al ERP.
2. **Automatización comercial con IA**: captación, cualificación, seguimiento y outbound sistemático.
3. **Consultoría gratuita**: una sesión en la que se revisan los procesos de la empresa y se señala qué se puede automatizar o agilizar con IA y qué se ganaría; el cliente se queda el mapa por escrito.
4. **Asesoramiento e implantación**: acompañar a la empresa a integrar esas automatizaciones y a adoptar la IA en el día a día del equipo (diseño, construcción, puesta en producción, formación y mantenimiento).
5. **Control con cámaras e IA** (24-nov-2026): con las cámaras IP que ya tiene el cliente, un modelo de visión mide esperas, colas y ocupación por zona (mesas sin atender o sin recoger en restaurantes, plazas libres y estancias en parkings, visitas por hora desde el parking, previsión de cola y limpieza según el uso en supermercados, colas en tiendas, muelles en almacenes, elevadores en talleres, usos y derrames para empresas de limpieza), avisa al encargado y lo enseña en un panel web. Sin reconocimiento facial ni control individual. Las cámaras son las del cliente; el análisis va en un pequeño ordenador que Rianex deja en el local, incluido en la instalación (o en un servidor del cliente si ya tiene uno con capacidad). Desde el 15-dic-2026 no se promete que no haya que comprar nada. Primero una prueba con sus grabaciones (de pago, aparte de la consultoría gratuita, precio cerrado); después instalación y cuota mensual; plazo de 3 a 6 semanas. Sin caso propio todavía: nada de cifras de resultados.
6. **IA selectiva** (25-nov-2026): para empresas que ya tienen agentes o flujos con IA en marcha. Se mide el coste de cada tarea (tokens, tiempo y errores), se pasa a reglas, código o n8n lo que siempre se resuelve igual y el modelo se queda solo donde hay que entender texto libre o decidir con criterio; después, avisos y tope de gasto. Incluye el antiguo complementario "Control del coste de la IA". Cifras publicables: solo las de la prueba del vídeo (13 veces menos tokens, 19 veces más rápido) y el caso de Eventos Barcelona del artículo.
7. **IA para el equipo** ("Otros servicios", nov-2026): Kit IA (Claude o ChatGPT con cuentas de empresa, asistente con los documentos de la empresa, plantillas por puesto, guía de datos y formación), formación en IA por perfiles y asesoramiento mensual en IA para dirección. Más servicios complementarios: mantenimiento, auditoría de agentes, control del coste de la IA y medición del punto de partida.

Mensaje central: casi cualquier proceso que se repite se puede automatizar o agilizar. Éxito = el visitante pide la consultoría gratuita (`/diagnostico`).

## Positioning

Categoría (nov-2026, decisión de Ramiro): **AI Workflow & Business Automation**, igual en español y en inglés: es el título de la home, la entradilla del hero, el pie, el `slogan` del schema y la cabecera de llms.txt. En español se explica a continuación como "automatizamos con IA los flujos de trabajo y los procesos de tu empresa".

Agencia de automatización con IA dirigida por un ingeniero industrial (Ramiro Pérez), que parte del proceso de negocio y no de la herramienta: primero mapa de procesos y consultoría gratuita, luego implantación con las herramientas que la empresa ya usa. El código y la infraestructura son del cliente. No vende desarrollo de software ni apps.

## Operating Context

- Herramientas: Claude y OpenAI, n8n, Make, Zapier, tareas programadas; GoHighLevel y HubSpot como CRM; Clay, Instantly y Valley para el proceso comercial; Vapi para voz; para el control con cámaras, las cámaras IP del cliente por RTSP u ONVIF y un modelo de detección instalado en sus sistemas (ordenador o servidor del local, o su nube).
- Áreas automatizables que se usan como ejemplos: operativa interna, ventas y prospección, atención al cliente (WhatsApp, Telegram, voz), CRM e integraciones, captación de leads, propuestas y documentos.
- Proceso: consultoría gratuita (30 min) → diseño → implantación → entrega con formación y 30 días de soporte. Primer sistema en producción en ~4 semanas.
- Web bilingüe ES/EN (Next.js 15 + Tailwind 3), contenido en `src/lib/content.ts`, servicios en `src/lib/servicios.ts`; blog en MDX; panel admin interno.

## Capabilities and Constraints

- Las URLs de servicios (`/servicios/[slug]`), soluciones, casos y blog se conservan por SEO; los servicios actuales pasan a presentarse como ejemplos de "qué podemos automatizar".
- Los precios sí aparecen en la home desde el 13-dic-2026: cuatro ofertas cerradas con precio de partida, además de la FAQ y `/ofertas`. No volver a esconderlos.
- Voz de agencia en plural ("nosotros") con Ramiro al frente; la página `/sobre-mi` se mantiene, en el menú aparece como "Nosotros". No inventar equipo.
- Cola SEO en `docs/PENDIENTES-SEO.md`; mantener JSON-LD, metadatos y hreflang.

## Brand Commitments

- Nombre Rianex y logotipo/marca existentes en `public/logos/`.
- Español con tildes y ñ correctas; tono directo, concreto, sin hype.

## Evidence on Hand

- Eventos Barcelona: propuestas de 1-3 días a 8 minutos; −85% tiempo de respuesta. Caso propio.
- Tribeca Media: Performance Agent (Meta y Google Ads con aprobación humana), Content Agent en construcción. Caso propio; sin precios ni clientes de Tribeca.
- Growth4U: funnel de captación con scoring en GoHighLevel.
- Hospital Capilar es cliente de Growth4U: solo puede aparecer como "con Growth4U", nunca como caso propio ni en logos de la home.
- Testimonios desde la BD (filtro `src/lib/testimonios.ts`). No inventar testimonios, métricas ni clientes.

## Product Principles

1. Proceso antes que herramienta: se habla de tareas del negocio, no de tecnología.
2. La consultoría gratuita es la puerta de entrada y la acción principal de cada página.
3. Probar con casos reales y concretos; nunca cifras inventadas.
4. Claridad sobre espectáculo: el visitante entiende qué hacemos en segundos.
