# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dueños, gerentes y responsables de operaciones o ventas de pymes y empresas medianas de España y Latinoamérica. Sectores destacados en la web, en este orden (nov-2026, decisión de Ramiro): agencias de marketing y empresas de eventos (donde están los casos propios), clínicas y hospitales, inmobiliarias y negocios con cita previa; también academias, talleres mecánicos, gestorías, B2B y distribución. Saben que "deberían estar usando IA", pero no saben qué procesos se pueden automatizar, por dónde empezar ni en quién confiar. Llegan desde Google, LinkedIn o una recomendación y deciden en pocos minutos si piden una consultoría.

## Product Purpose

Rianex es una agencia de automatización con IA que vende **el trabajo hecho, no la herramienta** (Service as Software, decisión de Ramiro del 16-dic-2026). Titular de la portada: «Automatización con IA para empresas. Nosotros hacemos el trabajo.», con el rótulo «Agencia de automatización con IA» encima.

La web vende **cuatro trabajos**, no un catálogo de servicios (16-dic-2026). Cualquier página o texto nuevo se encaja en uno de ellos:

1. **Atender y agendar**: cada cliente recibe respuesta en minutos y, si encaja, sale con cita.
2. **Seguimiento comercial**: ninguna oportunidad se queda sin respuesta ni sin seguimiento.
3. **Operaciones y papeleo**: el papeleo sale solo y el equipo recupera sus horas. Incluye el software a medida cuando la herramienta no existe.
4. **Responsable de IA externo**: la IA de la empresa hace lo que debe, cuesta lo que debe y mejora cada mes. Es lo que Rianex hace en Tribeca Media y en Growth4U, y va destacado en la portada (petición de Ramiro del 16-dic-2026). Para empresas y agencias que ya tienen agentes de IA en marcha.

Modelo, igual en toda la web: **consultoría gratuita de 30 minutos** (se dibuja un proceso con el cliente y se le manda el mapa por escrito, trabaje o no con Rianex) → **implantación de unas 4 semanas a precio cerrado** (mitad al empezar, mitad a la entrega) → **operación gestionada con cuota mensual** (Rianex opera los agentes, revisa, corrige, controla el coste e informa cada mes). Los datos, las cuentas y el código son del cliente y, si lo deja, se lleva el sistema documentado. El cobro 50/50 y la promesa de salida son firmes.

Las fichas de `/servicios/[slug]` son las piezas con las que se hace cada trabajo. Cámaras, formación y Kit IA son «Otros servicios»: viven en `/servicios` y en sus landings, no en la portada.

Detalle de las líneas que no son uno de los cuatro trabajos:

5. **Control con cámaras e IA** (24-nov-2026): con las cámaras IP que ya tiene el cliente, un modelo de visión mide esperas, colas y ocupación por zona (mesas sin atender o sin recoger en restaurantes, plazas libres y estancias en parkings, visitas por hora desde el parking, previsión de cola y limpieza según el uso en supermercados, colas en tiendas, muelles en almacenes, elevadores en talleres, usos y derrames para empresas de limpieza), avisa al encargado y lo enseña en un panel web. Sin reconocimiento facial ni control individual. Las cámaras son las del cliente; el análisis va en un pequeño ordenador que Rianex deja en el local, incluido en la instalación (o en un servidor del cliente si ya tiene uno con capacidad). Desde el 15-dic-2026 no se promete que no haya que comprar nada. Primero una prueba con sus grabaciones (de pago, aparte de la consultoría gratuita, precio cerrado); después instalación y cuota mensual; plazo de 3 a 6 semanas. Sin caso propio todavía: nada de cifras de resultados.
6. **IA selectiva** (25-nov-2026): para empresas que ya tienen agentes o flujos con IA en marcha. Se mide el coste de cada tarea (tokens, tiempo y errores), se pasa a reglas, código o n8n lo que siempre se resuelve igual y el modelo se queda solo donde hay que entender texto libre o decidir con criterio; después, avisos y tope de gasto. Incluye el antiguo complementario "Control del coste de la IA". Cifras publicables: solo las de la prueba del vídeo (13 veces menos tokens, 19 veces más rápido) y el caso de Eventos Barcelona del artículo.
7. **IA para el equipo** ("Otros servicios", nov-2026): Kit IA (Claude o ChatGPT con cuentas de empresa, asistente con los documentos de la empresa, plantillas por puesto, guía de datos y formación), formación en IA por perfiles y asesoramiento mensual en IA para dirección. Más servicios complementarios: mantenimiento, auditoría de agentes, control del coste de la IA y medición del punto de partida.

Mensaje central: casi cualquier proceso que se repite se puede automatizar o agilizar. Éxito = el visitante pide la consultoría gratuita (`/diagnostico`).

## Positioning

Categoría (nov-2026, decisión de Ramiro): **AI Workflow & Business Automation**, igual en español y en inglés: es el título de la home, la entradilla del hero, el pie, el `slogan` del schema y la cabecera de llms.txt. En español se explica a continuación como "automatizamos con IA los flujos de trabajo y los procesos de tu empresa".

Agencia de automatización con IA dirigida por un ingeniero industrial (Ramiro Pérez), que parte del proceso de negocio y no de la herramienta: primero mapa de procesos y consultoría gratuita, luego implantación con las herramientas que la empresa ya usa y después la operación mensual. El código y la infraestructura son del cliente. Sí desarrolla software a medida (decisión del 25-nov-2026), como pieza del trabajo de operaciones, no como estudio de desarrollo.

## Operating Context

- Herramientas: Claude y OpenAI, n8n, Make, Zapier, tareas programadas; GoHighLevel y HubSpot como CRM; Clay, Instantly y Valley para el proceso comercial; Vapi para voz; para el control con cámaras, las cámaras IP del cliente por RTSP u ONVIF y un modelo de detección instalado en sus sistemas (ordenador o servidor del local, o su nube).
- Áreas automatizables que se usan como ejemplos: operativa interna, ventas y prospección, atención al cliente (WhatsApp, Telegram, voz), CRM e integraciones, captación de leads, propuestas y documentos.
- Proceso: consultoría gratuita (30 min) → implantación de unas 4 semanas a precio cerrado → operación gestionada con cuota mensual.
- Web bilingüe ES/EN (Next.js 15 + Tailwind 3), contenido en `src/lib/content.ts`, servicios en `src/lib/servicios.ts`; blog en MDX; panel admin interno.

## Capabilities and Constraints

- Las URLs de servicios (`/servicios/[slug]`), soluciones, casos y blog se conservan por SEO; los servicios actuales pasan a presentarse como ejemplos de "qué podemos automatizar".
- Precio de los cuatro trabajos: «lo cerramos en la consultoría, según el volumen» (decisión de Ramiro del 16-dic-2026), hasta que dé un «desde» por trabajo. Las ofertas con precio publicado viven en `/ofertas`, que desde el 16-dic no está en el menú ni en la portada (sigue en el pie, las fichas y el blog). No volver a llevar ofertas ni precios a la portada sin que lo pida.
- La portada es corta y sobria a propósito (16-dic-2026; Ramiro: «veo mucha información»): hero con cuatro cifras de casos, los cuatro trabajos en una lista con el 04 destacado, cómo trabajamos, dos testimonios, fundador, cinco preguntas y cierre. Unas 640 palabras; no volver a cargarla. Apunta a «automatización con IA» y «agencia de automatización con IA»; «Ávila» tiene su página. Lo nuevo va a su página y la portada lo enlaza.
- Desde el 17-dic-2026 toda la web pública lleva ese mismo registro (Ramiro, al ver la portada: «lleva el estilo al resto de la web»): fondo grafito, titulares en minúscula, líneas finas y el amarillo solo en botones, numeración y la llamada del pie. El detalle está en `DESIGN.md`. El panel `/admin` sigue en claro.
- Voz de agencia en plural ("nosotros") con Ramiro al frente; la página `/sobre-mi` se mantiene, en el menú aparece como "Nosotros". No inventar equipo.
- Cola SEO en `docs/PENDIENTES-SEO.md`; mantener JSON-LD, metadatos y hreflang.

## Brand Commitments

- Nombre Rianex y logotipo/marca existentes en `public/logos/`.
- Español con tildes y ñ correctas; tono directo, concreto, sin hype.

## Evidence on Hand

- Eventos Barcelona: propuestas de 1-3 días a 8 minutos, y 17 de 50 oportunidades en 7 semanas creadas por la IA que lee el correo. Caso propio. El −85 % no tiene documento detrás: no usarlo.
- Tribeca Media: auditoría técnica, coste de IA medido por cliente y con tope (el 64 % de las llamadas iba al modelo más caro), Performance Agent en Meta y Google Ads con aprobación humana (0 cambios sin visto bueno) y Content Agent. De Rianex son 135 tests del bloque de observabilidad; los casi 1.000 son de toda la plataforma. Caso propio; sin precios, clientes de Tribeca ni detalles de seguridad.
- Growth4U: cliente de Rianex. Piezas de su plataforma de agentes hechas con su equipo técnico (conexión con el CRM, cobro de APIs con saldo, biblioteca de documentos y vídeo que encarga un agente), funnel en GoHighLevel y outbound de sus clientes (contactos con móvil del 9 % al 26 % en una lista). Sin nombres internos de la plataforma ni de sus clientes.
- Nissan se nombra como trayectoria del fundador, nunca con cifras.
- Hospital Capilar es cliente de Growth4U: solo puede aparecer como "con Growth4U", nunca como caso propio ni en logos de la home.
- Testimonios desde la BD (filtro `src/lib/testimonios.ts`). No inventar testimonios, métricas ni clientes.

## Product Principles

1. Proceso antes que herramienta: se habla de tareas del negocio, no de tecnología.
2. La consultoría gratuita es la puerta de entrada y la acción principal de cada página.
3. Probar con casos reales y concretos; nunca cifras inventadas.
4. Claridad sobre espectáculo: el visitante entiende qué hacemos en segundos.
