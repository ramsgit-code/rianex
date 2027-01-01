# SEO y GEO: cola de pendientes

Lista viva de lo que falta para posicionar www.rianex.es en Google y en los
asistentes de IA (ChatGPT, Perplexity, Claude, AI Overviews). Se actualiza
cada vez que se cierra o aparece algo: lo terminado baja a **Hecho** con la
fecha y el PR.

Origen: auditoría del 2 de octubre de 2026. Auditoría técnica, SEO y GEO completa el 25 de noviembre (113 URLs rastreadas, todas con 200; ver «Hecho» y los puntos nuevos de «Para Ramiro» y «Código»). Repaso anterior: 7 de noviembre (1.480 impresiones, 6 clics, posición 67,7; GA4 51 sesiones, 0 leads; Bing 10 URLs indexadas y 0 impresiones). Repaso del 26 de octubre: 799 impresiones, 3 clics, posición 70,3. Repaso anterior: 21 de octubre
(Search Console, 28 días: 58 páginas indexadas, solo 2 sin indexar y son
redirecciones; 488 impresiones, 2 clics, posición media 71,4. El 54% de las
impresiones va a "por dónde empezar". GA4: 26 sesiones, ningún
`generate_lead` todavía, un `form_start`).

## Para Ramiro (requieren login o una decisión)

- [ ] **Google Ads: contar solo los formularios enviados (18-dic)**. La web
      tiene ya página de «solicitud enviada» (ver «Hecho»). Falta, en la
      cuenta de Google Ads de Ramiro:
      1. Objetivo de la campaña inteligente (revisado el 19-dic): «Los
         clientes solicitan un presupuesto» mide `www.rianex.es/diagnostico`,
         puesto por Ramiro. Se queda así: el cuadro de Google pide la página
         *donde está* el formulario, no la de después, así que `/gracias` no
         encaja ahí. Para contar solo los formularios enviados, cuando la
         campaña tenga presupuesto y pago: crear en Google Ads una acción de
         conversión manual «carga de página, la URL contiene
         `/diagnostico/gracias`» y unir la cuenta a la etiqueta de Google de
         la web (G-TN15MVTWRB). Eso lo hago yo cuando Ramiro lo diga.
      2. Si Google Ads pide instalar una etiqueta propia (un código que
         empieza por `AW-`), pasármela: se añade al `GA_INIT` de
         `RootDocument` junto a la de GA4. Si reconoce la etiqueta que ya
         tiene la web (G-TN15MVTWRB), no hay que tocar nada.
      3. Permiso de publicidad en el aviso de cookies: **hecho el 18-dic**
         (Ramiro: «sí, hazlo»; ver «Hecho»). Con el permiso dado, Google Ads
         ya puede unir la solicitud al clic del anuncio. Si las conversiones
         siguen a cero con solicitudes reales, mirar primero el punto 2 (la
         etiqueta de Ads) y después cuánta gente acepta el aviso.

- [ ] **Buscar «rianex» en Google no saca la web la primera (18-dic)**. La
      portada está indexada y es la primera para «rianex.es», «rianex
      agencia» y «rianex automatización con ia». Para «rianex» a secas, en una
      búsqueda en frío salían antes LinkedIn, TechBehemoths, Europages,
      Sortlist y una RIANEX SRL rumana; con `&filter=0` la web es la primera,
      así que Google la estaba agrupando con los directorios, que copian su
      descripción. Search Console, 3 meses: «rianex» 7 impresiones, 0 clics,
      posición 1,7, y solo 1 impresión desde España. Enlaces externos: 23,
      casi todos de Europages, ninguno con el texto «Rianex». Hay otra
      empresa del sector con el mismo nombre en Reino Unido (rianexai.co.uk).
      Lo que es de la web está hecho (ver «Hecho»). Lo que falta es de fuera:
      1. Perfil de Empresa en Google (el panel de la derecha al buscar la
         marca). **Creado el 18-dic** en la cuenta de Search Console, sin
         verificar todavía (no es público). Datos: «Rianex», categoría
         «Consultora informática», sin local visible (la dirección del aviso
         legal solo se dio para verificar, no se publica), zonas Ávila,
         Castilla y León y España, teléfono de empresa, https://www.rianex.es/,
         descripción de 633 caracteres y seis servicios (asesoramiento
         tecnológico, automatización de procesos con IA, agentes de IA para
         WhatsApp y voz, consultoría de inteligencia artificial, implantación
         de CRM, desarrollo de software a medida). Falta:
         - [ ] Verificar con vídeo (lo graba Ramiro con el móvil, en una sola
               toma: alrededores con el nombre de la calle, el nombre «Rianex»
               impreso y el equipo o las herramientas con la sesión abierta).
               Google no ofreció otra vía.
         - [x] Horario: 9:00-17:00, puesto por Ramiro (visto el 19-dic).
         - [x] Categorías secundarias «Empresa de software» y «Compañía de
               automatización» y logo (la «R» de `src/app/icon.png`),
               guardados el 19-dic. Las fotos no se ven hasta verificar.
         - [ ] Foto de portada (no hay una buena; opcional).
         - [ ] Cuando sea público: añadir su URL a `RIANEX_PERFILES` y pedir
               las reseñas a los tres clientes de Sortlist.
         No reclamar el crédito de Google Ads ni la prueba de Workspace que
         ofrece el asistente sin que Ramiro lo pida.
      2. Enlaces con el nombre: que la página de LinkedIn, Sortlist, Clutch y
         los perfiles personales enlacen a rianex.es con el texto «Rianex».
      3. Que la marca se busque: firma de correo, posts y propuestas con
         «rianex.es» escrito.
      Medir el 21-ene: impresiones y posición de «rianex» en España.

- [ ] **«Automatización con IA»: lo que la portada no puede hacer sola
      (16-dic)**. Ramiro quiere posicionar en «automatización con IA». La
      portada ya apunta ahí (título, H1, preguntas), pero el término general
      es informativo: en Google España lo ocupan Microsoft, ServiceNow, AWS,
      IBM y guías de «qué es y cómo empezar», y Rianex está en la posición
      70 (363 impresiones y 2 clics en 28 días). La portada compite por las
      variantes con intención de compra («agencia de automatización con IA»,
      posición 5 con 3 impresiones; «automatización con IA para empresas»).
      Para el término general hacen falta dos cosas que no son de portada:
      la guía, rehecha el 17-dic (ver «Hecho»), y enlaces de otros sitios,
      que es lo que hoy falta (ver «Cómo te encuentra hoy una empresa»).
      Medir el 21-ene: posición de la guía para «automatización con ia» y
      «automatización de procesos con ia».
- [ ] **Cómo te encuentra hoy una empresa (medido el 16-dic)**. Datos de
      Search Console, 17-nov a 14-dic: 18 clics, 7.780 impresiones, posición
      media 63. La marca «rianex» se buscó 3 veces en 28 días. Ninguna
      búsqueda con «Ávila» enseña la web. Lo que tiene volumen
      («automatización de procesos con ia», 1.063 impresiones) está en la
      posición 70-80, que es no existir. Google España, mismo día:
      buscando «rianex» sale primero la página de LinkedIn (7 seguidores),
      luego la respuesta de IA de Google (que sí describe bien la empresa y
      enlaza a la web), Europages en francés, TechBehemoths («No Reviews
      Yet», «Freelancer»), Sortlist en francés y YouTube; rianex.es no sale
      como resultado normal en la primera página, solo dentro de la
      respuesta de IA (una sola prueba, con sesión iniciada). Buscando
      «consultoría inteligencia artificial ávila» salen nueve webs y Rianex
      no está entre ellas; no se ha comprobado cuáles tienen sede en Ávila,
      varias son páginas por ciudad de empresas de fuera. Buscando tu
      nombre sí: LinkedIn primero y /sobre-mi después. Lo que solo puedes
      hacer tú, por orden de efecto:
      1. Ficha de Google Business Profile con la dirección de Ávila. Es lo
         único que te mete en el mapa de «consultoría IA Ávila».
      2. Pedir a Xavi, Antonio y Philippe la reseña en Clutch (los tres
         proyectos están en borrador con 0 reseñas) y, cuando exista la
         ficha, en Google.
      3. Corregir lo que dicen los directorios, que es lo que lee quien busca
         la marca: en Sortlist (18-dic) la descripción, el eslogan y el
         servicio de IA ya están al día y la dirección es la del aviso
         legal; el «€1500 - €1000000 / project» de Google sale del máximo
         que Sortlist pone solo a cada servicio y no se puede editar; TechBehemoths, «Freelancer» y sin reseñas; Europages
         sigue viva en francés aunque la dieron por rechazada el 14-dic.
      4. La página de LinkedIn de Rianex es el primer resultado de la marca y
         tiene 7 seguidores: invitar a tus contactos desde tu perfil.
      Volver a medir el 21 de enero con las mismas cuatro búsquedas.
- [ ] **Caso de Eventos Barcelona como operación mensual y evaluación de
      modelos como método (16-dic)**. Quedan de la revisión del 16-dic:
      contar el clasificador de correo de Eventos Barcelona como operación
      de cada mes (con el visto bueno de Xavi para las cifras) y usar el
      trabajo de evaluación de modelos como método, si el contrato deja
      decirlo.
- [ ] **Página de industria: el ERP por módulos (16-dic)**. La página
      nueva de industria dice que hacemos «un sistema de gestión propio por
      módulos» cuando un ERP estándar no encaja (el discovery de pago se
      quitó el 17-dic; el primer paso es ahora «Medición y alcance», sin
      coste aparte). Dice también, dos veces, que todavía no hay caso
      de cliente industrial. Cuando haya uno que se pueda contar, se cambia
      el bloque «De dónde viene el método» por el caso.

- [ ] **Pedir la indexación de `/blog/service-as-software-que-es` y su versión
      inglesa (16-dic)** cuando esté en producción, y revisar dos frases que
      hablan por ti: «la hemos adoptado porque reparte el riesgo» (el cobro
      50/50) y que la oferta de clínicas se reescribió por el ranking del
      pódcast. Los artículos anteriores ya hablan de operación gestionada
      (PR #142); «cómo crear una agencia de IA» y la comparativa
      agencia/freelance/interno enlazan ahora al artículo nuevo.

- [ ] **Precio de los cuatro trabajos (16-dic)**. La portada y /servicios
      venden cuatro trabajos (atender y agendar, seguimiento comercial,
      operaciones y papeleo, responsable de IA externo) con «Precio: lo
      cerramos en la consultoría, según el volumen», por decisión de Ramiro.
      Cuando tengas un «desde» para cada trabajo (sobre todo el responsable de
      IA externo), se cambia `workPrice` en `content.ts` por un precio por
      grupo.
- [ ] **Reseñas en Clutch (14-dic)**. Clutch tiene 0 reseñas: las de
      Eventos Barcelona, Tribeca Media y Growth4U están en Sortlist y no se
      pueden pasar. En Clutch cada reseña sale de un proyecto. El de EB está
      creado como borrador (extraído de /en/casos-de-exito/eventos-barcelona)
      y se queda en la comprobación de datos; Tribeca y Growth4U, sin crear.
      Para cada cliente faltan web, número de empleados, mes de inicio, mes
      de fin o «en curso» y rango de coste. Con eso se terminan los tres
      borradores; enviar cada solicitud al cliente lo decide Ramiro. En el
      plan gratuito el cliente escribe la reseña y Clutch puede llamarle.
      Pendiente también de decisión: la tarifa por hora ($25-49, sin fuente)
      y si el enlace de reserva sigue siendo el calendario de GoHighLevel.
- [ ] **Piloto de reporting para agencias (13-dic)**.
      `/blog/automatizar-reporting-agencia-marketing-ia` dice que todavía no
      hay oferta cerrada ni caso de reporting. Decidir si se crea un piloto
      con precio propio; Tribeca Media y Growth4U encajan como agencias, pero
      no son casos de reporting.
- [ ] **Tarifa de Meta para respuestas de WhatsApp en España (13-dic)**. El
      PR #127 quitó de toda la web que responder dentro de las 24 horas no
      cuesta nada en Meta, porque según la revisión del 13-dic se cobra a
      partir de cierto volumen mensual por número desde el 1-oct-2026. No se
      publicó tarifa porque la oficial para España no se pudo comprobar.
      Confirmarla en la cuenta de Meta antes de presupuestar a un cliente.
- [ ] **Campos del aviso de Idealista (13-dic)**.
      `/blog/automatizar-respuesta-leads-idealista-inmobiliaria` describe la
      respuesta automática a leads de portales. Antes de activarla en una
      agencia, comprobar con avisos reales suyos qué campos trae el aviso y
      si el formulario recoge permiso para WhatsApp.

- [ ] **Revisar /ayuda-digitalizacion-castilla-y-leon el 16 de febrero de
      2027 (18-dic)**. La oferta del ICE ya no está (ver «Hecho»). La página
      explica la convocatoria de 2026 para quien tenga el proyecto hecho y
      pagado en el año y dice que un proyecto nuevo ya no entra. El 15-feb
      cierra el plazo de solicitud: ese día la página deja de servir tal
      cual. Si el ICE ha sacado otra convocatoria, se ponen sus tramos y
      fechas y se recupera la oferta (está en el historial, PR #130; el
      precio de 2.500 € quedó sin validar). Si no, se deja como explicación
      de cómo funciona la ayuda sin fechas vivas, o se retira con una
      redirección a /servicios/implementacion-crm-gohighlevel y se quita su
      línea de llms.txt y del sitemap.

- [ ] **Testimonio de Xavi en el caso de EB (14-dic)**. Dice «el sistema que
      montó Ramiro en GoHighLevel» y «hemos cerrado eventos que antes se nos
      escapaban». La app de propuestas la hizo sobre todo Phil, y lo de los
      eventos cerrados no tiene documento detrás. Es una cita aprobada, así
      que solo él puede cambiarla: si se le pide una versión nueva, que diga
      lo que ve él (por ejemplo, la propuesta en minutos y el correo ordenado
      en el CRM).
- [ ] **Base del bot de GHL (14-dic)**. `rianex-chatbot-kb.md` (24-nov) aún
      dice el −85 % de EB; la del 25-nov no. Comprobar cuál está cargada en
      el bot de GHL y, si se recarga, añadir lo de la plataforma de agentes de
      Growth4U (igual que en `src/lib/chat-prompt.ts`).

- [ ] **Hermetic fuera del artículo de WhatsApp (11-dic)**. El artículo
      `/blog/whatsapp-automatizacion-ventas` (y su versión inglesa) decía que
      «Hermetic implementó este sistema» y que pasó a «0 leads sin respuesta
      en las primeras 24 horas». No hay ningún otro rastro de Hermetic en la
      web ni en los casos, así que lo he quitado y en su lugar va qué medir.
      Si es un cliente real (tuyo o de Growth4U) y puede citarse, se vuelve a
      poner con lo que esté medido.

- [ ] **Revisar el artículo nuevo «Cómo crear una agencia de IA» (10-dic)**
      (`/blog/como-crear-una-agencia-de-ia`, con versión inglesa). Sale del
      informe de Sigma: es la única búsqueda que trae tráfico según Semrush
      y Google la estaba resolviendo con el artículo de implementación. Lo
      que conviene mirar: que se cuente el trabajo con Growth4U como
      «llevamos el outbound de varios de sus clientes» y que la respuesta a
      «¿una agencia de marketing puede ofrecer IA sin contratar a nadie?»
      describa un socio técnico, que es lo que estás hablando con Súmate,
      sin ofrecerlo como servicio con precio; los rangos publicados
      (desde 1.500 €, 5.000-25.000 €, 1.000-5.000 €/mes); y la frase de
      que industria y logística se apoya en tu trayectoria. El lector de esta
      búsqueda no es siempre cliente (mucha gente que quiere montar su
      propia agencia); el que nos interesa es la agencia de marketing que
      quiere vender IA.

- [ ] **Mandar el mapa después de cada consultoría (9-dic)**. Desde el
      PR #119, /diagnostico promete «el mapa de un proceso en 30 minutos»:
      elegimos un proceso, lo dibujamos con el cliente, le decimos qué
      automatizaríamos primero y cuánto costaría, y **le mandamos el mapa por
      escrito, trabaje o no con nosotros**. Hay que cumplirlo en cada llamada
      (pasos, quién los hace, con qué herramienta, cuánto tardan y qué
      haríamos primero). Fuera del repo, revisar si la base del bot de GHL y
      los mensajes de Harvey describen la consultoría sin el mapa.
- [ ] **Validar las dos ofertas nuevas de clínicas e inmobiliarias (9-dic)**
      en `/ofertas` (`src/lib/ofertas.ts`): «Recepción por WhatsApp para
      clínicas» y «Respuesta en minutos a los leads de portales
      inmobiliarios». Precio y plazo salen del radar del 8-dic como
      orientativos: 3 semanas, desde 2.500 € de puesta en marcha y 150 €/mes.
      Revisar el precio, si la cuota de 150 € cubre el uso de WhatsApp y del
      modelo, y la prueba: las dos se apoyan en el caso de Hospital Capilar
      «con Growth4U» (sin cifras), porque no hay caso propio de clínica ni de
      inmobiliaria. El piloto de Navidad para clínicas (900 €, 1 semana) no
      está en la web a propósito: caduca el 6-ene y va en los mensajes.
      Mismo precio añadido a la FAQ de coste de `/soluciones/inmobiliarias` y
      de `/servicios/agente-ia-whatsapp`.

- [ ] **Validar el reposicionamiento del 25-nov** (lo pediste: «actualiza la
      web con el enfoque que estoy haciendo ahora»). Lo que más conviene
      revisar:
      - **Precios de las ocho ofertas cerradas del 25-nov** (`src/lib/ofertas.ts`), que
        son recomendación mía salvo el radar (3.100 € + 190 €/mes) y la app
        interna (6.000 € + 200 €/mes), que salen de propuestas tuyas. Falta
        el plazo del outbound en LinkedIn y qué cubre cada cuota mensual.
      - **Casos**: Eventos Barcelona como proyecto de Rianex con «17 de 50
        oportunidades en 7 semanas» y LinkedIn (1.298 / 477 / 62); Tribeca
        con la auditoría (3 críticos, 9 altos, 6 medios; 64 % y 73 %);
        Growth4U con sus clientes sin nombre; Hospital Capilar sin el −32 %
        y sin su cita (la cita decía que bajó el coste por paciente).
      - **Nissan**: se nombra el puesto, nunca cifras (decisión del 25-nov).
      - **Servicio de software a medida** y **página de industria y
        logística** (sin caso industrial propio todavía: se apoya en tu
        trayectoria).
      - **LinkedIn**: textos nuevos en `linkedin/textos-linkedin-2026-11-25.md`
        y base del bot en `rianex-chatbot-kb.2026-11-25.md` (fuera del repo).
        Pegar la base en el bot de GHL cuando valides los precios.

- [ ] **Validar los cuatro servicios de canal (25-nov)**: `/servicios/creacion-de-webs`,
      `/servicios/email-marketing`, `/servicios/outbound-linkedin` y
      `/servicios/cold-calling`, en el grupo nuevo «Canales de captación» de
      /servicios y de la portada. Sin casos, sin plazos y sin precio publicado
      (se da en la consultoría). Revisar lo que prometen: Next.js en Vercel o
      embudos de GoHighLevel, cambios en Next.js con el mantenimiento
      mensual, que ningún correo nuevo sale sin revisión, mensajes de LinkedIn
      aprobados antes de enviar en Valley, quién hace las llamadas (la ficha
      no lo dice), marcador del CRM, grabación y resumen con IA, y que el
      agente de voz no hace llamadas comerciales en frío. Las FAQ legales
      (LGTel art. 66, Circular 1/2023 de la AEPD, LOPDGDD arts. 19 y 23, LSSI
      art. 21, Reglamento de IA art. 50, Acuerdo de usuario de LinkedIn 8.2
      y 3.4) están comprobadas en la fuente el 25-nov. El formulario de
      diagnóstico no tiene opción para estos servicios.
- [ ] **Validar las dos páginas de sector nuevas (25-nov)**:
      `/soluciones/inmobiliarias` y `/soluciones/negocios-con-cita`. No tienen
      caso propio y lo dicen sin inventar cifras, pero prometen cosas que
      salen de las landings y de las fichas: respuesta «en minutos» a los
      leads de los portales también de noche y en fin de semana, lectura del
      correo de aviso del portal (y conexión por API si el software
      inmobiliario la tiene), informe semanal automático al propietario,
      plazo de 4 a 8 semanas («el primer agente suele estar atendiendo en la
      semana 4»), precios generales (implantación 5.000-25.000 €; el
      discovery se quitó el 17-dic), recordatorio al reservar y el día antes, lista de
      espera, mensajes de recuperación y petición de reseñas. La de negocios
      con cita lleva un bloque «A tener en cuenta» (el agente dice que es una
      IA, no se nombra el tratamiento si hay datos de salud, hace falta la
      API oficial de WhatsApp): si no lo quieres, se quita.
- [ ] **Repasar las traducciones al inglés (25-nov)**: 39 artículos y los
      dos textos legales. Las cifras van en notación inglesa (€1,500, 30%).
      En los artículos de GTM, «tiene el código cerrado» se tradujo como
      «is code-complete»: si querías decir código no abierto, se cambia. Los
      textos legales en inglés dicen que la versión que vincula es la
      castellana.
- [ ] **GEO: estar donde miran los asistentes (auditoría del 25-nov).** Claude
      no nombra a Rianex en ninguna de las 12 preguntas (informe del 4-nov),
      y buscando «Rianex agencia automatización IA Ávila» o «rianex.es» la web
      no sale. Los asistentes recomiendan agencias a partir de listados de
      terceros: upliora.es, clutch.co, javadex.es, sortlist, aisuperior.com,
      malt.com, ecosistemastartup.com, el directorio de agencias de Semrush y
      experts.n8n.io. Rianex no está en ninguno. Por orden: (1) perfiles en
      Clutch (con una reseña verificada de Eventos Barcelona), Sortlist
      (hecho el 25-nov: sortlist.com/agency/rianex, ya en `sameAs`; faltan
      reseñas, trabajos y equipo para subir el índice de calidad del 42%),
      experts.n8n.io (piloto cerrado con lista de espera: piden 3 clientes
      activos con n8n, ser miembro activo de la comunidad y trabajar en
      Reino Unido, Irlanda, norte de Europa o Norteamérica; mientras tanto,
      perfil en community.n8n.io y plantillas en n8n.io/creators),
      directorio de partners de HighLevel, Malt y Google
      Business Profile en Ávila, con el mismo nombre, descripción y URL;
      (2) escribir a upliora, aisuperior y ecosistemastartup para entrar en
      sus listas de agencias de automatización con IA en España; (3) los dos
      enlaces de Eventos Barcelona y Tribeca Media, que siguen pendientes.
      Cada perfil que se abra se añade al `sameAs` del JSON-LD de la home.
      Esto pesa más que cualquier cambio dentro de la web.
- [ ] **Enlaces externos, estado a 3-dic.** Search Console sigue viendo 0
      enlaces externos. Lo que hay y lo que falta:
      - Publicadas: techreviewer.co/companies/rianex (verificada el 1-dic) y
        aiagentsdirectory.com/agency/rianex (27-nov), las dos con enlace
        `nofollow` a la web y ya en `sameAs`. The AI Agent Index sigue en
        cola (gratis, semanas; 39 $ para salir en 3 días).
      - **Altas del 3-dic** (cuenta hola@rianex.es, claves en el llavero
        del Mac como «Rianex directorio: <nombre>», teléfono de empresa
        +34 614 694 802). Estado a 8-dic: **TechBehemoths**
        (techbehemoths.com/company/rianex) y **DesignRush**
        (designrush.com/agency/profile/rianex) publicadas, las dos con
        enlace `nofollow` a la web y ya en `sameAs`. **GoodFirms**: ficha
        enviada el 3-dic y **rechazada** («REJECTED» en el panel) sin
        motivo en avisos ni en el correo; la URL pública redirige a la
        portada. El 8-dic restablecí la clave (la del llavero es la
        buena) y pregunté el motivo por el formulario de contacto del
        panel (responden en 24 h laborables a hola@rianex.es). Cuando la
        aprueben, añadir su URL a `RIANEX_PERFILES` en `src/lib/seo.ts`.
        **Europages**: publicada el 8-dic en
        europages.es/es/company/rianex-22440279 (plan gratuito, enlace
        `nofollow`, ya en `sameAs`), con descripción, logo y los 18
        servicios de la web como productos, cada uno con su texto, la
        imagen social de su página y el enlace a /servicios/<slug>, sin
        precios. Al añadir un servicio a la web, subirlo también allí.
        **El 14-dic Europages la rechazó** («no hemos podido verificar la
        información», perfil desactivado; motivo «Non-verifiable» de su
        ayuda). Se añadió /aviso-legal con NIF y domicilio, y la dirección
        de /privacidad pasó a ser la misma de la ficha (Doctor Jesús Galán
        69). Falta pedir la revisión por el formulario de soporte de
        Europages; si no la recuperan, quitar su URL de `RIANEX_PERFILES`.
        **F6S**: el alta se para en un
        «No soy un robot»; la tiene que hacer Ramiro. Clutch y G2 siguen
        para Ramiro (verifican reseñas llamando a clientes).
      - **Artículos en estos directorios** (mirado el 8-dic): solo
        TechBehemoths da un artículo con enlace `dofollow`, y va dentro
        de los planes de pago CORE (1 artículo) y PRO (2 y una
        entrevista), con tema pactado con su equipo; su formulario
        abierto `/contribute` es para autores a título personal y enlaza
        a la página personal, no a la empresa. GoodFirms tiene parados
        los artículos de invitados. DesignRush los vende (columnas de
        colaborador y patrocinios desde 2.000 $/mes). Europages y F6S no
        tienen artículos. Nada de esto se hace sin decisión de Ramiro.
      - **AI Superior**: aceptado el 30-dic el 3.er puesto de su lista de
        agencias de IA en España, mención sin enlace, a cambio de un enlace
        dofollow a aisuperior.com. Puesto (solo en la versión en español) en
        `/blog/agencia-automatizacion-vs-freelance-vs-equipo-interno`, en
        dofollow por decisión de Ramiro aunque sea un intercambio. Comprobar
        hacia el 13-ene que han publicado la mención.
      - **Cadena de Suministro**: tribuna entregada el 27-nov, sin publicar
        todavía. Si no sale, preguntar a Ricardo Ochoa hacia el 10-dic.
      - **El Referente**: artículo en estudio; ficha de Scoutyn enviada. Ha
        ofrecido tarifas de pago.
      - Sin respuesta desde el 26-nov: CIO España, Computing, Marketing4eCommerce,
        Digital Biz (da enlace dofollow), InfoPLC, Benchmark Email, Upliora y
        Ecosistema Startup. Seguimiento corto hacia el 10-17 de diciembre.
      - **Altas que piden cuenta nueva** (necesitan tu OK expreso o hacerlas
        tú): TechBehemoths, DesignRush, GoodFirms, G2, Clutch, F6S y
        Europages. El 3-dic comprobé que con el Chrome de Rianex ya no
        bloquean la entrada; la ficha para pegar está en
        `directorios-y-medios-2026-11-26.md`.
      - Los dos enlaces que más pesarían siguen siendo los de las webs de
        Eventos Barcelona y Tribeca Media.
- [ ] **Medir la visibilidad cada mes**: el único informe es del 4-nov y
      solo pregunta a Claude. Con las claves de Perplexity, Gemini y OpenAI,
      programar `npm run visibilidad-ia` en rianex-server el día 1 de cada mes.
- [ ] **`/sobre-mi` se queda corta** (417 palabras, foto de 200×200) y es la
      página que sostiene la firma de los 39 artículos. Pásame trayectoria
      con fechas, el máster donde das clase, proyectos con nombre y la foto
      original, y la amplío.
- [ ] **Core Web Vitals sin medir**: el 25-nov la API de PageSpeed dio cuota
      agotada. Pasar pagespeed.web.dev a la home, `/diagnostico` y un
      artículo, en móvil. Desde el 26-nov el aviso de cookies es una
      tarjeta pequeña abajo y ya no debería ser el elemento más grande.

- [ ] **Dónde buscar clics (24-nov-2026).** En 90 días, el 89% de las impresiones sin marca está más allá de la posición 50 y solo el 1% en el top 10: las búsquedas genéricas («automatización de procesos con IA», «agentes de IA») no traerán clics en meses. Prioridad: búsquedas de compra donde ya salimos en el top 20 (licitaciones: «busco una herramienta para redactar ofertas técnicas…» en la 6-8), búsquedas entre la 4 y la 15, y artículos para búsquedas concretas en nichos con poca competencia en español (GoHighLevel en español, qué es n8n). El informe semanal de Rizzo ya elige así. Lo que mueve la búsqueda genérica son enlaces externos.
- [x] **«Proyectos de IA a medida» vuelve al principio del título (24-nov-2026).** El #73 lo había cambiado a «Precio de…» y apartó la única búsqueda sin marca con volumen en el top 30 (101 impresiones en 90 días, posición 30). Título: «Proyectos de IA a medida para empresas: precio, plazos y ejemplos»; H2 con «en producción» (posición 13). Regla: al cambiar el título de una página con impresiones, la búsqueda que las trae va al principio. Medir en 2-3 semanas.
- [x] **Grupo «automatización de procesos con IA» ordenado (24-nov-2026).** Página principal: por dónde empezar. Ejemplos y herramientas dejan de usar la frase principal en título, descripción y enlaces (se quedan con «ejemplos» e «IA para automatizar procesos / herramientas»); cuánto cuesta se fusiona en la página de precio con 301; los cuatro artículos enlazan al servicio. Medir en 4-6 semanas: la principal debería salir de la posición 80; si herramientas sigue sin búsquedas propias, fusionarla en la principal. Para el top 10 de la búsqueda genérica harán falta enlaces externos.
- [x] ~~**Subir de la posición 80 los artículos de «automatizar procesos con IA».** Por dónde empezar, ejemplos, herramientas y cómo implementar suman ~2.800 impresiones en 90 días en la posición 77-82 y 0 clics (Search Console, 24-nov). Revisar si se canibalizan entre sí y decidir cuál es la página principal de cada búsqueda antes de reescribir.
- [x] **Títulos y descripciones para clics (24-nov-2026).** Seis páginas que ya salen en primera página sin clics: cross-selling por WhatsApp (pos. 7), /en/diagnostico (pos. 5-6), caso Tribeca Media (pos. 8,6, casi todo búsquedas de la marca), n8n 3 (pos. 10), Clay/Treg/ColdIQ (pos. 4-5) y GTM engineering. Títulos con la palabra exacta que se busca y una promesa que el contenido cumple. Medir el CTR en 2-3 semanas.

- [ ] **IA selectiva: validar plazo y precio (25-nov-2026).** La ficha
      `/servicios/ia-selectiva` dice que la medición y el mapa del flujo
      llevan 1-2 semanas y el rediseño 2-4 más, y que la medición es la
      auditoría del gasto en IA (desde 1.500 €, oferta ya publicada; antes
      decía «discovery») y el rediseño una implantación.
      Lo supuse yo con los precios ya publicados: confírmalo o dime qué
      cambiar. La landing `/l/ia-selectiva` está lista para una campaña o
      para el enlace de los mensajes de prospección a empresas que ya usan IA.

- [ ] **Control con cámaras e IA: lo que queda abierto.** El 24-nov
      validaste el plazo (3 a 6 semanas), el precio (instalación más cuota
      mensual), que la prueba con grabaciones va aparte de la consultoría y
      con precio cerrado, y que no se compra nada: se instala en los sistemas
      del cliente. Quedan dos cosas: (1) el **precio de la prueba**, que no
      se publica pero tendrás que dar en cada consultoría, y (2) que un
      **asesor de protección de datos** lea las FAQ legales (art. 22 y 89 de
      la LOPDGDD, evaluación de impacto, matrículas) antes de gastar en
      anuncios. Decidido por mí: las "sugerencias de la semana" del panel se
      ofrecen como parte del informe semanal (Claude lee los datos de la
      semana y propone; decide el gerente). Sin caso propio todavía: en
      cuanto haya un piloto, cambiamos la banda de prueba de las landings
      por el caso. Las landings son `noindex` como el resto de `/l/`; si
      quieres que posicionen solas, las pasamos a `/soluciones/` con versión
      en inglés.

- [ ] **¿El diagnóstico gratis lleva entregable por escrito?** (radar del
      23-nov, referencia Noah). Si después de cada llamada de 30 minutos vas
      a mandar en 24 horas una página con los 2-3 procesos a automatizar
      primero, horas y coste orientativo, lo prometemos en `/diagnostico`
      con un bloque "Qué te llevas" y un `Service` en JSON-LD. Sin tu OK no
      se promete.

- [ ] **Saldo de Anthropic para el chat**: el 20-nov se cargaron 5 $
      (unas 50 conversaciones con Opus, a ~0,10 $ cada una). Activa la
      recarga automática o un aviso de saldo en console.anthropic.com: sin
      saldo, el chat responde con error y el lead solo ve el calendario.
- [ ] **Pegar la categoría "AI Workflow & Business Automation"** en el
      titular de la página de LinkedIn, la base del bot de GHL y la imagen
      `public/og.png` (fuera del alcance del código).

- [ ] **Bot de GHL: que diga que es una IA (obligatorio desde el 2-ago-2026,
      art. 50 del AI Act).** La base `rianex-chatbot-kb.md` (fuera del repo)
      ya lo pide en el primer mensaje desde el 11-nov: hay que pegarla en el
      bot de GHL. Revisar también cualquier agente de WhatsApp o de voz
      entregado a clientes: aviso en el primer mensaje o saludo de voz, y
      quién se encarga del marcado del contenido antes del 2-dic-2026.

- [ ] **Landings de campaña**: cinco por nicho para Meta, LinkedIn y outbound
      (`/l/agencias-de-marketing`, `/l/empresas-de-eventos`, `/l/clinicas`,
      `/l/inmobiliarias`, `/l/negocios-con-cita`; copia en `src/lib/nichos.ts`)
      y una por servicio para Google Ads de búsqueda (`/l/<servicio>`,
      `src/lib/landings.ts`). Para anuncios, añade UTM a la URL,
      p. ej. `https://www.rianex.es/l/agente-ia-whatsapp?utm_source=meta&utm_campaign=agente-nov`.
      Cada lead que entra por una landing llega a GoHighLevel con las
      etiquetas `landing-<servicio>` y `utm-<fuente>` (también los parciales
      del paso 1), y el payload del lead guarda todas las UTM. En GA4,
      `generate_lead` lleva el parámetro `landing`: regístralo como dimensión
      personalizada (Administrar → Definiciones personalizadas) para verlo en
      los informes. Revisa los titulares de cada landing antes de gastar en
      anuncios.

- [ ] **¿Cobra Rianex por resultado?** El artículo "Cobrar la IA por
      resultado" (9-nov) explica el formato (implantación cerrada + cuota
      base + importe por cita confirmada con tope) sin decir que Rianex lo
      ofrezca. Si decides ofrecerlo, pásame la cuota base y el importe por
      cita y añadimos el bloque "Cómo cobramos" en la ficha del agente de
      WhatsApp y en el artículo. Eventos Barcelona no tiene agente de citas,
      así que no sirve para calcular el coste real por cita: hará falta el
      primer cliente propio con agente de citas.

- [ ] **Validar el bloque "Mantenimiento mensual" (11-nov)** en las fichas
      del agente de WhatsApp, automatización de procesos e implantación de
      CRM (`src/lib/mantenimiento.ts`). Promete cuatro cosas: pruebas con
      casos reales antes de cada cambio de modelo, informe mensual de coste
      por respuesta correcta, registro de cambios en el CRM y revisión de
      claves y proveedores, dentro del retainer de 1.000-5.000 €/mes. Si algo
      no lo vas a dar, se quita; si tienes un precio de entrada para el
      mantenimiento de un solo agente, lo ponemos.
- [ ] **FUNDAE en la ficha de formación (16-nov)**: la web dice que Rianex
      imparte el taller y da "el programa, las horas, el control de
      asistencia y la factura" para justificar la bonificación, y que la
      gestión la hace la empresa o una entidad organizadora (su gestoría).
      Confirma que lo puedes dar así. Si quieres hacer tú de entidad
      organizadora, hay que darse de alta en la aplicación de FUNDAE.

- [ ] **Validar los servicios nuevos (nov-2026)**: Kit IA, Formación en IA y
      Asesoramiento en IA (`src/lib/servicios.ts` y `src/lib/content.ts`).
      Revisar sobre todo: plazos (Kit 2-3 semanas, taller 1-2 semanas de
      preparación, hoja de ruta 2-4 semanas), que el asesoramiento use el
      rango de retainer (1.000-5.000 €/mes; el discovery se quitó el 17-dic y la
      hoja de ruta va dentro de la primera cuota), que
      Kit y formación salgan sin precio ("te lo damos en la consultoría") y que
      la formación diga que eres "profesor de Industria 4.0 en un máster
      universitario" (sale de la base del bot; si prefieres no decirlo, se
      quita). Si tienes precio de partida para el Kit o un taller, pásamelo.
- [ ] **Fotos reales para las fichas**: hoy cada servicio lleva vídeo
      ilustrativo (Remotion) y un esquema "Así funciona", pero ninguna foto.
      Lo que más sumaría: una foto tuya dando una formación o un taller (para
      /servicios/formacion-ia-empresas y Kit IA) y capturas reales,
      anonimizadas y con permiso, del sistema de Eventos Barcelona (la
      propuesta en web) y del panel de Tribeca.
- [ ] **Bot de GHL y LinkedIn con los servicios nuevos**: la base del bot
      (`rianex-chatbot-kb.md`) y la página de LinkedIn no conocen el Kit IA,
      la formación ni el asesoramiento.

- [ ] **GA4, canal "IA"**: Administrar → Grupos de canales → crear un grupo
      con un canal "IA" cuya fuente coincida con
      `chatgpt|openai|perplexity|gemini|copilot|claude|deepseek|grok` (por
      encima de "Referral"), y marcar `ai_referral` como evento clave en
      cuanto llegue el primero.
- [ ] **Claves para `npm run visibilidad-ia`**: sin claves solo pregunta a
      Claude. Con `PERPLEXITY_API_KEY`, `GEMINI_API_KEY` y `OPENAI_API_KEY`
      en el entorno pregunta también a Perplexity, Gemini y ChatGPT. Decidir
      si se programa una vez al mes en rianex-server, como el radar.

- [ ] **Home para «agencia de automatización» (24-nov)**: title «Agencia de
      automatización con IA en Ávila», H1 con la keyword, H2 con variantes,
      enlaces internos bajo «qué hacemos», FAQ nueva y JSON-LD
      Organization + ProfessionalService con Ávila. Revisar en GSC a las 2 y
      4 semanas las consultas «agencia de automatización», «agencia de
      automatización con ia» y «automatización con ia para empresas». Si la
      posición no se mueve, el freno son los enlaces externos y los perfiles
      (Google Business Profile, Clutch, Sortlist).

- Tras el rediseño (nov-2026): revisar en GSC la home (title nuevo) a las 2 y 4 semanas, y actualizar el texto de la página de LinkedIn y la base del bot de GHL con "consultoría gratuita" en vez de "diagnóstico gratuito".

- [ ] **Marcar `generate_lead` como evento clave en GA4**: en cuanto llegue
      el primer diagnóstico, Administrar → Eventos → Eventos recientes →
      estrella en `generate_lead` (y en `diagnostico_agendar` si quieres
      medir también las reservas). GA4 no deja marcarlo antes de recibirlo.

- [ ] **Bing, revisar hacia el 8 de enero**: a 8 de diciembre tiene 62
      URLs indexadas de las 162 del sitemap (leído el 3-dic sin errores).
      No reenviar en bloque por URL Submission ni por IndexNow: ya conoce
      todas las URLs. IndexNow lleva 2.700 envíos desde octubre, varias
      veces la web entera (806 el 25-nov). A partir de ahora, solo las URLs
      que cambian, con `node scripts/indexnow.mjs <urls>`. Lo que más lo
      movería son los enlaces externos (ver la tarea de enlaces).
- [ ] **Forks públicos**: el original ya es privado, pero
      `ramirogrowth4u/rianex` (tuyo) y `philippe-G4U/rianex` siguen públicos y
      salen buscando "Rianex". Borrar el tuyo (Settings → Danger Zone → Delete)
      y pedirle a Philippe que borre el suyo.
- [ ] **Foto en alta**: la de LinkedIn solo se puede bajar a 200×200. Si
      quieres una más grande en `/sobre-mi`, pásame el original.
- [ ] **Perfiles fuera de la web**: Google
      Business Profile (Ávila), directorio de partners de HighLevel, Clutch o
      Sortlist. Mismo nombre, descripción y URL en todos.
- [ ] **Enlaces externos (lo que más movería el pilar)**: GSC no ve
      ninguno. Pedir a Eventos Barcelona y Tribeca Media un enlace "sistema
      implementado por Rianex", idealmente uno de ellos al artículo
      `/blog/automatizar-procesos-con-ia-por-donde-empezar`, y enlazar ese
      artículo desde tu LinkedIn (post o sección Destacados).
- [ ] **Después de cada despliegue con URLs nuevas**: `npm run indexnow`.

- [ ] **Precio del agente de WhatsApp**: la FAQ de
      /servicios/agente-ia-whatsapp usa el rango general de implementación
      (5.000-25.000 €) y explica los costes de uso de Meta y del modelo. Si
      tienes un precio de partida propio para este servicio, pásamelo.
      El radar del 30-nov propone además una línea con el consumo por cada
      100 conversaciones (Permut publica 310 €/mes por 400): no se ha puesto
      porque necesita cifras validadas por ti.
- [ ] **Validar la ficha de formación (30-nov)**: los pasos de
      /servicios/formacion-ia-empresas empiezan ahora por una sesión con
      dirección y dejan «una persona de referencia» en cada equipo (idea del
      radar del 30-nov, a partir de cómo vende Every). Revisa que es como
      quieres impartirla.
- [ ] **Página de LinkedIn de Rianex**: pegar el eslogan y la descripción
      nuevos (en `linkedin/textos-linkedin-es.md` de tu carpeta local).

## Código

- [ ] **Medir las páginas de cámaras con IA (hacia el 21-ene-2027).** Las tres
      nuevas y el artículo del 30-dic (ver «Hecho»): impresiones y consultas en
      Search Console, y solicitudes con origen «cámaras». Si una entra en el
      top 30, ampliar esa. El mismo día se añadieron parkings, almacenes y
      gimnasios; medirlas a la vez.

- [ ] **Medir hacia el 21-ene los 10 artículos y los tres refuerzos del 29-dic**
      (lista en «Hecho»). Mirar posibles solapes: `/blog/que-es-un-crm` con
      `/blog/crm-para-pymes`, e `/blog/ia-para-empresas` con
      `/blog/como-implementar-ia-en-tu-empresa` y la portada.
      Revisar cada mes los importes de `/blog/precio-claude`, y
      `/blog/reglamento-ia-pymes` si se aprueba la ley española.

- [ ] **Medir hacia el 21-ene el servicio GEO y los 15 artículos del 28-dic**
      (lista en «Hecho»): impresiones y posición de cada uno en Search
      Console. Mirar que `/blog/que-es-un-agente-de-ia` no compita con
      `/blog/agentes-de-ia-para-empresas-cuando-compensan`.

- [ ] **Datos con caducidad en esos artículos**: tarifas de WhatsApp
      (`whatsapp-business-api`) y planes de n8n (`precio-n8n`), cada
      trimestre; `kit-digital-2027`, después del 1-feb-2027 (fin de la
      consulta de Red.es) y cuando salga la convocatoria; fechas de
      Verifactu y factura electrónica (`erp-para-pymes`) si vuelven a moverse.

- [ ] **Medir hacia el 21-ene las tres páginas de compra del 28-dic**:
      `/chatbot-para-empresas`, `/agencia-de-ia` y
      `/consultoria-inteligencia-artificial`. Partida (DataForSEO, 28-dic):
      rianex.es no salía en el top 10 de ninguna. Mirar también que
      `/agencia-de-ia` no le quite a la portada «agencia de automatización
      con ia», ni la de consultoría a `/consultoria-ia-avila`.

- [ ] **Medir hacia el 21-ene las dos acciones del 21-dic**: posición y
      clics de «agencia de email marketing» (partida 21,9) en
      `/servicios/email-marketing`, y si `/blog/que-es-n8n-cuando-contratar`
      aparece para «qué es n8n», «n8n que es» y «para qué sirve n8n».
      Indexación pedida el 21-dic (cola prioritaria) para el artículo y la
      ficha, en ES y EN; IndexNow avisado el mismo día.

- [ ] **Medir el trabajo del 12 y 13-dic hacia el 7 y el 21 de enero de
      2027** (PR #124–#128), junto a las mediciones de los cambios del 10 y
      el 11-dic. Posiciones en Search Console de las diez oportunidades de
      top 1 (Instantly vs Smartlead, leads de Idealista, calculadora de
      no-shows, GoHighLevel implementation Spain, WhatsApp con n8n,
      consultoría IA Ávila, precio de auditoría IA, plantilla de presupuesto
      de eventos, reporting de agencia y cuánto cuesta automatizar en una
      pyme), de las que movieron los enlaces internos de la fase 2
      (ejemplos 15,9, propuestas comerciales 14,2, proyectos de IA a medida
      17,5 con 176 impresiones, GoHighLevel 18–22,7) y enlaces externos.
      Bing hacia el 8 de enero. Base para comparar: 0 enlaces externos en
      Search Console el 3-dic y, en la medición de Claude del 4-nov, Rianex
      nombrada 0 de 12 veces y citada 0 de 12 (`npm run visibilidad-ia`).
      Hasta medir, nada de contenido nuevo para estas búsquedas: el freno es
      la autoridad externa (Sortlist, Clutch, enlaces de clientes).

- [ ] **Medir las keywords del informe de Sigma hacia el 7 y el 21 de
      enero (cambios del 10-dic).** Posiciones de partida en Search Console
      (90 días): «ejemplos de automatización de procesos» 15,9; «generador de
      propuestas para licitaciones» 24,3; «gohighlevel en español» 22,7, «que
      es gohighlevel» 18, «gohighlevel» 48,7; «implantar ia en empresa» 84,8,
      «implementación ia empresas» 83,2; «como crear una agencia de ia» 6 con
      el artículo equivocado; «automatización de procesos con ia» 80,9 y
      «automatización procesos ia pyme» 88,4. Las que pueden llegar al top 5
      solo con la web son las cuatro primeras; implementación, pyme y la
      genérica no se moverán sin enlaces externos (ver la tarea de enlaces).
      El título de licitaciones cambió otra vez, así que su medición del
      16-dic queda mezclada.
- [ ] **Medir las tres páginas cerca del top 10 hacia el 7 y el 21 de
      enero (cambios del 11-dic).** Partida en Search Console (90 días):
      «proyectos de ia a medida» 17,5 con 176 impresiones y «proyectos de ia
      en produccion» 13 (`/blog/proyectos-de-ia-a-medida-ejemplos-plazos-precio`);
      «whatsapp sales automation» 18,1 con 17 impresiones y «whatsapp sales
      machine» 8 (`/en/blog/whatsapp-automatizacion-ventas`); «propuestas
      comerciales» 14,2 (`/blog/propuestas-comerciales-automaticas`).

Pendiente de la auditoría del 25-nov (segunda tanda), por impacto:

- [ ] **`Organization`**: faltan `legalName` y `foundingDate` (necesito la
      razón social y la fecha de alta), y cada perfil externo nuevo en
      `sameAs`. `contactPoint` ya está.
- [ ] **Menores**: `/testimonios` solo crecerá con más opiniones (desde el
      25-nov enlaza a las reseñas de Sortlist y a los casos). 13 artículos sin
      `updated`.
- [ ] **Dos artículos que han bajado, mirar el 21-ene**: `que-es-gtm-engineering`
      (posición 9,1 → 22,4) y `propuestas-licitaciones-con-ia` (33,9 → 58,8),
      comparando 27-oct/23-nov con 26-nov/18-dic. Si siguen abajo, revisar
      qué páginas les han quitado la consulta. Mirar también
      `automatizar-recepcion-clinica` (47,7 → 70,6 en las mismas fechas):
      reenfocado el 21-dic a «automatización citas clínicas whatsapp» (PR
      #193; esa búsqueda tenía 54 impresiones en 28 días en la posición 84).
- [ ] **Repetir la auditoría con claude-seo**: el plugin está instalado en el
      Claude Code de Ramiro (`claude-seo@agricidaniel-claude-seo`, 2.6.2). En
      una sesión nueva, `/seo audit https://www.rianex.es`; o, más barato, sus
      comprobaciones deterministas por URL (`page_checks.py`,
      `sitemap_discovery.py`, `transport_check.py`, `agentic_check.py`) con
      `~/.claude/plugins/cache/agricidaniel-claude-seo/claude-seo/2.6.2/scripts/claude-seo run <script>`.
- [ ] **Revisar con calma (25-nov), salió al buscar fuentes**: la
      llamada por WhatsApp de GoHighLevel (artículo del agente de voz) sigue
      en beta y pide que el número no use Coexistence y un límite de 2.000
      conversaciones; «es la automatización con mejor retorno» (clínicas) y
      «quien busca una clínica llama a varias» no tienen fuente.
- [ ] **Artículos nuevos: traducción al inglés**. Desde el 25-nov cada
      artículo tiene su traducción en `src/content/blog-en/<slug>.mdx` (mismo
      nombre de fichero, enlaces internos con `/en`, sección «## Frequently
      asked questions»). Un artículo nuevo sin traducir no rompe nada:
      `/en/blog/<slug>` redirige al original (307) hasta que exista. Al
      revisar un artículo castellano, revisar también su traducción. El radar
      y cualquier sesión que publique deberían crear las dos versiones.
- [ ] **`lastmod` del sitemap**: desde el 25-nov sale de la constante
      `LASTMOD` de `src/app/sitemap.ts`, por sección. Hay que actualizarla en
      el mismo PR que cambie el contenido de una sección.

- [ ] **Vídeo de prospección B2B**: es el único de los ocho servicios sin
      vídeo (`~/rianex-videos`, hace falta un visual nuevo). Tampoco tienen
      vídeo Kit IA, formación ni asesoramiento.
Por orden de impacto:

- [ ] **Más go-to-market**: faltan artículos de infraestructura de email
      (dominios, calentamiento, SPF/DKIM/DMARC con Instantly) y de LinkedIn
      con Valley. Treg es muy nuevo: revisar en enero si sus datos del
      artículo de enriquecimiento siguen vigentes.
- [ ] **Serie de agentes (Tribeca), siguientes artículos**: el agente
      de contenido cuando Content tenga algo construido; y traspasos entre
      agentes cuando el runner los tenga. Revisar antes el estado en
      `~/Documents/tribeca/KEYWORKERS_Estado_Agentes_*.md`.
- [ ] **Indexar lo del radar del 7-dic**: pedir en Search Console la
      indexación de `/blog/dots-chatgpt-agentes-empresa` y
      `/en/blog/dots-chatgpt-agentes-empresa` (nuevos) y volver a pedir la
      de n8n 3 y Clay/Treg/ColdIQ en los dos idiomas (actualizados). Medir
      hacia el 22-dic si n8n 3 baja de la posición 6,9 y «coldiq vs clay»
      de la 6. Adelanto del radar del 21-dic (datos hasta el 18-dic):
      «coldiq vs clay» en la 5,6 y la página de n8n 3 en inglés en la 19,7;
      falta la de castellano y cerrar el punto con los datos del 22-dic.

- [ ] **Cifras sin fuente en artículos antiguos**: el de propuestas dice
      "en 8 minutos: cómo lo hago" con ese tono de primera persona de antes.
      Revisar los artículos de abril que quedan (propuestas, WhatsApp) con el
      mismo criterio que la home. El de cualificar leads ya está (16-nov).
- [ ] **Directrices del art. 50 en el DOUE**: el radar del 16-nov dice que
      salieron el 12-nov como comunicación C/2026/6005 (CELEX 52026XC06005),
      pero solo lo cuenta CASRAI y EUR-Lex no se pudo abrir. Si se confirma,
      añadir la referencia en `/blog/ai-act-chatbot-decir-que-es-ia` antes
      del 2-dic.
- [ ] **Revisar a mediados de noviembre** el pilar "por dónde empezar"
      (title "qué es y por dónde empezar" desde el 26 de octubre): posición
      para "automatización de procesos con ia" (78 a 26 de octubre) y
      "automatizar procesos con ia" (66), y si aparecen clics. El techo lo
      pone la autoridad del dominio: el top 10 es Microsoft, Oracle, AWS,
      IBM e Informatica, y rianex.es tiene 0 enlaces externos.
- [ ] **Textos legales con `noindex`** (prioridad baja).

## Hecho

- 2027-01-01 · PR #NNN · Artículo «IA con los documentos de tu empresa» (ES y EN),
  `/blog/ia-con-documentos-de-tu-empresa`, con prueba propia (24 preguntas sobre una
  carpeta inventada, leída entera o con buscador, a dos modelos). Enlaces desde
  ChatGPT, Claude o Copilot y atención al cliente (ES y EN), gestión documental
  (solo ES) y la ficha del Kit IA. **Revisar cada trimestre los límites y precios
  de ChatGPT, Claude, Gemini Notebook y Copilot.** Medir en GSC hacia el 21-ene.
- **Cámaras con IA: supermercados, talleres y limpieza (30-dic-2026)**.
  `/camaras-con-ia-para-supermercados`, `/camaras-con-ia-para-talleres` y
  `/camaras-con-ia-para-limpieza`, solo en castellano. Apuntan a «IA para
  supermercados», «IA para talleres mecánicos» y «control de limpieza» / «IA
  para empresas de limpieza» (autocompletado, sin volumen medido). Con esto
  los siete sectores de `/l/camaras-ia-*` tienen página indexable, y los
  enlaces internos en castellano van a ella; las `/l/` quedan para campañas.

- 2026-12-30 · PR #270 · Artículo «Factura electrónica obligatoria» (ES y EN),
  `/blog/factura-electronica-obligatoria`, con prueba propia (20 facturas
  estructuradas, programa con y sin tabla de equivalencias frente a dos modelos)
  y la norma comprobada en BOE y AEAT. Enlaces desde facturas, pedidos y
  albaranes y gestorías (ES y EN), y ERP y digitalización (solo ES). **Revisar
  el calendario de la AEAT cada trimestre.** Medir en GSC hacia el 21-ene.
- **Cámaras con IA: parkings, almacenes y gimnasios (30-dic-2026)**.
  `/camaras-con-ia-para-parkings`, `/camaras-con-ia-para-almacenes` y
  `/camaras-con-ia-para-gimnasios`, solo en castellano. En el autocompletado
  casi no hay búsquedas con «IA» en estos tres: apuntan también a «cámaras
  para parking», «cámaras para almacenes» y «aforo gimnasio».

- 2026-12-30 · PR #268 · Artículo «Presupuestos con IA» (ES y EN),
  `/blog/presupuestos-con-ia`, con prueba propia (20 correos con tarifa limpia y
  12 con seis errores en la tarifa) y el Código Civil comprobado en el BOE.
  Enlaces desde propuestas comerciales, pedidos y albaranes y Excel (ES y EN) y
  ERP (solo ES). Keyword sin volumen medido. Medir en GSC hacia el 21-ene.
- **Cámaras con IA: páginas que posicionan y artículo (30-dic-2026)**. Las
  siete `/l/camaras-ia-*` llevan noindex, así que por sector no salía nada en
  Google. Nuevas, solo en castellano (`src/lib/paginas-camaras.ts`):
  `/camaras-con-ia-para-restaurantes`, `/camaras-con-ia-para-tiendas`
  (también «contador de personas para tienda») y
  `/videoanalitica-varios-locales`. Artículo
  `/blog/analitica-de-video-con-ia` (proceso, 12 funciones y límites medidos
  en el prototipo). La ficha pasa a «cámaras con IA para negocios:
  videoanalítica», con tres preguntas nuevas. Consultas elegidas con el
  autocompletado de Google, sin volumen medido (sin saldo en DataForSEO).
  Regla: la vajilla sin recoger y lo servido en barra dependen de la prueba,
  no se dan por hechos.

- 2026-12-30 · PR #267 · `/blog/voicebot` ampliado en su misma URL para cubrir
  «agente de IA para llamadas» y «automatizar llamadas» (precio, amortización,
  llamadas salientes, prefijo 400), con versión en inglés nueva. Enlaces desde
  Vapi vs Retell, agente de voz en WhatsApp, cobros, recepción de clínica y la
  ficha del servicio de WhatsApp. En Vapi vs Retell, aclarado que los 82-129 $
  no incluyen el operador. Precios de terceros leídos el 30-dic: revisarlos
  cada trimestre. Medir en GSC hacia el 21-ene.

- 2026-12-30 · PR #266 · Artículo «Automatizar cobros con IA» (ES y EN),
  `/blog/automatizar-cobros-con-ia`, con prueba propia (40 respuestas clasificadas
  y 8 contestaciones redactadas) y la ley comprobada en el BOE. Enlaces desde
  facturas, clasificar correo y aprobación humana (ES y EN) y cuadro de mando
  (solo ES). **En enero, cambiar el tipo de demora (10,40 %) por el del primer
  semestre de 2027** en los dos idiomas. Medir en GSC hacia el 21-ene.
- 2026-12-29 · PR #264 · Artículo «Automatizar Excel con IA» (ES y EN),
  `/blog/automatizar-excel-con-ia`, con prueba propia (lectura de 150 y 600 filas,
  fórmulas y tabla sucia). Enlaces desde extraer PDF, sin programar y
  ChatGPT/Claude/Copilot (ES y EN), y desde cuadro de mando y ERP (solo ES).
  Sin comprobar en Excel real si `CONTAR.SI` distingue «Avila» de «Ávila»; el
  texto lo dice. Medir en GSC hacia el 21-ene.
- 2026-12-29 · Página de sector `/soluciones/asesorias-gestorias` (ES y EN) y
  pregunta «¿Por qué hay quien monta una automatización desde 399 €?» en
  `/servicios/automatizacion-procesos-ia` (radar del 28-dic). Desde ahora es la
  página comercial de gestorías; el artículo `/blog/ia-para-gestorias-y-asesorias`
  informa y enlaza a ella, y `/agentes-ia#legal` también. Sin caso del sector, y
  se dice. El precio de adaptar el clasificador a clientes y trimestres sigue sin
  validar: la página da el de la oferta. Medir el 21-ene.
- 2026-12-29 · «Cross-selling por WhatsApp» (ES y EN) con ejemplos de clínica,
  taller y academia: disparador, plantilla y cuándo no se envía (brief del
  radar del 28-dic). Título y descripción nuevos. Antes, «cross selling
  whatsapp» tenía 37 impresiones en 28 días y posición 14,7: medir el 21-ene.
- **Resto de la lista de keywords sin publicar (29-dic).** Diez artículos en castellano: ia-para-empresas, que-es-un-crm, reglamento-ia-pymes, precio-claude, digitalizacion-de-empresas, recordatorio-de-citas, voicebot, automatizar-instagram, software-gestion-pedidos-y-almacen y calcular-plazos-procesales. Tres refuerzos: «qué es RPA» en `/blog/ia-vs-rpa`, «OCR de facturas» en `/blog/automatizar-facturas-con-ia` y «qué es la automatización de procesos» en la ficha del servicio (ES y EN). La búsqueda «calculadora plazos procesales» se ataca con una guía: la web no tiene calculadora, porque obligaría a mantener los festivos de cada municipio.

- **Servicio GEO y 15 artículos de keywords sin publicar (28-dic).** `/servicios/agencia-geo` (ES y EN), sin caso publicado ni garantía de resultado y con precio a medida. Artículos solo en castellano, porque el volumen medido es de España: gestion-documental-con-ia, crm-para-pymes, erp-para-pymes, whatsapp-business-api, captacion-de-clientes, ia-para-abogados, que-es-un-agente-de-ia, como-crear-un-agente-de-ia, cuadro-de-mando, embudo-de-ventas, que-es-mcp, precio-n8n, kit-digital-2027, crear-pagina-web-con-ia y vision-artificial-empresas. Enlaces de entrada desde artículos ya publicados, sin tocar sus fechas. Rianex no puede anunciarse como agente digitalizador hasta que Red.es resuelva la adhesión: no decirlo en la web.

- **Artículo «IA para gestorías y asesorías» (29-dic, PR #262).** Prioridad 4 del informe de keywords del 28-dic. `/blog/ia-para-gestorias-y-asesorias`, ES y EN: qué queda en el programa y qué se automatiza, notificaciones electrónicas (abrirlas las da por notificadas), autorización del cliente (art. 28 RGPD) y cuenta con supuestos. Enlaces de entrada desde ejemplos, clasificar correo e IA para abogados (este solo en ES). La página comercial sigue siendo `/agentes-ia#legal`. Medir en GSC hacia el 21-ene.
- **Artículo «Extraer datos de PDF con IA» (29-dic, PR #260).** Prioridad 3 del informe de keywords del 28-dic. `/blog/extraer-datos-pdf-con-ia`, ES y EN: método según el tipo de PDF, instrucciones para copiar, prueba propia con 12 documentos inventados y Claude Haiku 5.5 (163/163 con texto, 159/163 en escaneo malo), comprobaciones y cuenta. No compite con facturas («OCR de facturas») ni con gestión documental (archivar y encontrar). Enlaces de entrada desde sin programar, IA vs RPA, facturas y gestión documental, y la página del servicio de automatización. Medir en GSC hacia el 21-ene.
- **Artículo «Formación en IA obligatoria» (28-dic, PR #256).** Prioridad 2 del informe de keywords del 28-dic. `/blog/formacion-ia-obligatoria-empresas`, ES y EN: artículo 4 del Reglamento de IA antes y después del Ómnibus (texto literal del BOE), qué no exige, sanciones, plan para pyme y FUNDAE. Enlaces de entrada desde ChatGPT/Claude/Copilot, chatbot y AI Act, y la página de formación. **Revisar** si se vuelve a presentar la ley española de IA (el proyecto caducó con la disolución de las Cortes). Medir en GSC hacia el 21-ene.

- **Kit IA y agencia de email marketing, dos retoques (28-dic, PR #257).** De las 13 propuestas de cambios que Rizzo tenía abiertas, lo demás ya estaba hecho o descartado. En `/servicios/kit-ia`, la frase que se ve en «En resumen» ya dice qué lleva el Kit (cuentas, asistente, plantillas y formación); antes eso quedaba plegado. En `/servicios/email-marketing`, H1 «Agencia de email marketing automatizado», igual que el title, con el campo nuevo `h1` de `src/lib/servicios.ts`: el nombre del servicio en menús y enlaces no cambia. ES y EN. Medir el 21-ene.

- **Chatbot para empresas, agencia de IA y consultoría de inteligencia artificial (28-dic).** Tres páginas solo en castellano, `/chatbot-para-empresas`, `/agencia-de-ia` y `/consultoria-inteligencia-artificial`, con textos en `src/lib/paginas-clave.ts` y una vista común (`PaginaClaveView`). Volumen al mes en España (DataForSEO, 28-dic): «agencia ia» 880, «agencia de ia» 720, «consultoría ia» 320, «consultoría inteligencia artificial» 90, «chatbot para empresas» 90 con CPC de 23,7. Reparto de búsquedas para no canibalizar, en la cabecera del fichero de datos. Service, FAQPage y BreadcrumbList, versión Markdown, sitemap, llms.txt, pie y enlaces desde seis artículos y la portada. Sin cifras ni precios nuevos.

- **Artículo «ChatGPT, Claude o Copilot para empresas» (28-dic, PR #254).** Prioridad 1 del informe de keywords del 28-dic. `/blog/chatgpt-claude-copilot-para-empresas`, ES y EN: precios de ChatGPT Business, Claude Team, Copilot y Gemini comprobados en las páginas oficiales el 28-dic, qué hace cada uno con los datos, cuál elegir según la suite, coste para diez personas y prueba antes del pago anual; enlaza al Kit IA y a formación. Enlaces de entrada desde herramientas, dots y cómo implementar IA (ES y EN). **Revisar el 1-ene-2027**: acaba la promoción de Copilot (15,60 €) y no se sabe si los paquetes 20,36/17,58 € la llevan; revisar precios cada trimestre. Medir en GSC hacia el 21-ene.

- **Vídeo de outbound en LinkedIn (26-dic, PR #249).** Vídeo de servicio de 1:05: búsqueda guardada, la secuencia con una persona ficticia que pide reunión, envíos del día aprobados y respuestas clasificadas en el CRM. Sale en /servicios con su pantalla, en la ficha con el botón de reproducir y en los seis casos que usan el servicio.

- **Preguntas frecuentes del servicio de automatización (26-dic, PR #248).** Punto 6 del plan de keywords de automatización IA (§7 del informe del 23-dic). `/servicios/automatizacion-procesos-ia` pasa de 6 a 11 preguntas, ES y EN, en `src/lib/servicios.ts`: qué procesos se pueden automatizar con IA, qué tareas no conviene automatizar, IA o RPA, si se puede sin programar y cuánto se tarda (el mismo plazo del bloque de plazos). Las cuatro que se ven sin desplegar no cambian; las nuevas salen en el HTML y en el FAQPage. «¿Cómo sé si me compensa?» remite a la guía del ROI. Guías relacionadas del servicio: + facturas, pedidos y albaranes, clasificar correo, ROI, IA vs RPA y sin programar. Respuestas en texto plano (el componente no admite enlaces), coherentes con los artículos: RPA «puede romperse», no se deja sola una decisión que no se puede deshacer. El pilar ya tenía estas preguntas; no se toca. Medir con el resto de la tanda el 21-ene.

- **Vídeo de email marketing (24-dic, PR #247).** Vídeo de servicio de 1:08 con la secuencia de un contacto que pidió presupuesto en una empresa ficticia, segmentos, dominio autenticado y reactivación. Sale en /servicios con su pantalla, en la ficha con el botón de reproducir y en el caso de Hulahoop.

- **Enlaces de la tanda de automatización IA a sectores y Castilla y León (24-dic, PR #246).** Guías añadidas en `src/lib/sectores.ts`: clínicas (atención al cliente, ROI), eventos (clasificar correo), academias y negocios con cita (atención al cliente), industria y logística (pedidos y albaranes, facturas). Enlaces en el texto, ES y EN: facturas, clasificar correo e IA vs RPA a industria y logística; clasificar correo a eventos; ROI y atención al cliente a clínicas; atención al cliente a negocios con cita. Provincias: las páginas son solo en castellano y sus enlaces van a servicios, así que no se tocan; facturas, pedidos y atención al cliente (solo ES) enlazan al índice `/automatizacion-ia-castilla-y-leon`, que enlaza a las nueve provincias. Cribar CV y sin programar se quedan sin sector: ninguno encaja.

- **Vídeo de asesoramiento en IA (24-dic, PR #245).** Vídeo nuevo de 1:03 en ~/rianex-videos (`servicio-asesoramiento-ia`, animación `src/visuals/asesoramiento-ia.tsx`: la revisión mensual con dirección de una empresa ficticia, con la hoja de ruta por impacto, una propuesta de proveedor revisada, el coste de la IA con tope, el resultado y la decisión del mes). En la web: `public/videos/servicio-asesoramiento-ia{.mp4,.jpg,-ui.webp}` y entrada en `SERVICIO_VIDEO` con nota de ejemplo ficticio. Sale con pantalla en /servicios, en su ficha (botón de vídeo) y en las listas de servicios de agencias, industria y los casos que lo usan. Barrido 0 de 232.

- **Automatizar la atención al cliente con IA (24-dic, PR #244).** `/blog/automatizar-atencion-al-cliente-con-ia`, ES y EN, cluster `automatizacion-ia`, con portada. Último hueco de la lista de keywords de automatización IA («automatizar tickets / soporte con IA»); keyword principal «automatizar la atención al cliente con IA», «tickets de soporte» de secundaria. Brief con SERP por WebSearch (sin PAA ni AI Overview), siete páginas leídas enteras, QA independiente con seo-content aplicado. Ley verificada en el BOE: Ley 10/2025 de servicios de atención a la clientela (BOE-A-2025-26698: art. 2 ámbito, art. 8 atención personalizada con bots y 3 minutos, art. 17 plazos, 12 meses de adaptación hasta el 28-dic-2026) y art. 21 LGDCU (atención personal directa, clave y justificante, 15 días). El art. 21.2 se ha modificado varias veces (2014, 2020, 2025): no atribuir a la Ley 10/2025 la regla de la atención personal. Cuenta de coste a 25 €/h, como el artículo de ROI. Enlaces de entrada desde clasificar-correo, agentes-de-ia-para-empresas y ai-act-chatbot, ES y EN. Medir en GSC hacia el 21-ene con el resto de la tanda.

- **Vídeo de formación en IA (24-dic, PR #243).** Vídeo nuevo de 1:00 en ~/rianex-videos (`servicio-formacion-ia-empresas`, animación `src/visuals/formacion-ia.tsx`: un taller de ventas con un cliente ficticio en el que la tarea se pide por partes, se revisa y se guarda como plantilla, más itinerarios por perfil, persona de referencia y sesión de dudas). En la web: `public/videos/servicio-formacion-ia-empresas{.mp4,.jpg,-ui.webp}` y entrada en `SERVICIO_VIDEO` con nota de ejemplo ficticio. Sale con pantalla en /servicios y con botón de vídeo en su ficha. Barrido 0 de 232.

- **Automatizar con IA sin programar (24-dic, PR #242).** `/blog/automatizar-con-ia-sin-programar`, ES y EN, cluster `automatizacion-ia`, con portada. Hueco «automatización con IA sin programar / no-code» de la lista de keywords de automatización IA. Brief contra la SERP del 24-dic (WebSearch, sin PAA ni AI Overview; la copan academias de cursos, un consultor-formador y un proveedor; Coderhouse 404 y KeepCoding 403) y QA independiente con `seo-content` (publicar con cambios menores, aplicados). Ángulo: un primer flujo paso a paso sin depender de una herramienta, cómo probarlo con 30-50 casos reales, qué lo rompe, datos personales (incluido el historial de la herramienta) y cuándo deja de ser algo para montar solo; tabla montarlo tú / formar al equipo / encargarlo. Enlaces entrantes desde la FAQ «¿Se puede automatizar sin programar?» de herramientas y desde «¿Lo monto yo o contrato a alguien?» de qué es n8n (ES y EN). En el mismo PR: el dato de Eventos Barcelona del artículo de ROI (#240) decía «una sola corrección de las instrucciones»; según el caso fueron reglas de código tras una revisión, 19 decisiones de 122 correos, todas a mejor. Corregido en ES y EN. Y en qué es n8n, «modelo de IA tomando decisiones» pasa a «decidiendo algo que no se puede deshacer», para que no choque con el artículo nuevo. Falta medir en GSC hacia el 21-ene.

- **Vídeo de Kit IA (24-dic, PR #241).** Vídeo nuevo de 1:02 hecho en ~/rianex-videos (`servicio-kit-ia`, animación `src/visuals/kit-ia.tsx`: el asistente de una empresa ficticia contestando con un documento interno, más cuentas, plantillas por puesto y guía de datos). En la web: `public/videos/servicio-kit-ia{.mp4,.jpg,-ui.webp}` y entrada en `SERVICIO_VIDEO` con nota de ejemplo ficticio. Con eso Kit IA sale con pantalla en /servicios, en su ficha (botón de vídeo) y en el ejemplo de Soria, y entra en el JSON-LD VideoObject. Barrido 0 de 232.

- **ROI de automatizar procesos con IA (24-dic, PR #240).** `/blog/roi-automatizacion-procesos-ia`, ES y EN, cluster `automatizacion-ia`, con portada. Hueco «artículo de ROI con la calculadora» de la lista de keywords de automatización IA. Brief contra la SERP del 24-dic (WebSearch, sin PAA ni AI Overview; la copan blogs de proveedores con precios hipotéticos) y QA independiente con `seo-content` (78/100, dos bloqueantes resueltos: el clasificador de correo no tiene coste por uso porque el modelo va en servidor propio, y el ejemplo del buzón no pasaba la cuenta pesimista del propio artículo; ahora lo dice y la regla está reformulada). Mismas fórmulas que la calculadora, tres ejemplos con precios publicados (supuestos, no clientes) y tabla resumen; INE ETCL 3T 2026 (26,42 €/hora efectiva) e IVA no deducible en clínicas (Ley 37/1992, art. 20.Uno.3.º). Enlaces entrantes desde la FAQ de ROI de «medir un proceso», la FAQ «¿Cómo sé si me va a compensar?» de «cuánto cuesta» (ES y EN) y la lista de guías de la calculadora, donde sustituye a «proyectos a medida». La FAQ de la calculadora usaba 150 €/mes en su ejemplo, por debajo de la cuota mínima publicada: ahora 190 €/mes y unos 21 meses (ES y EN). Falta medir en GSC hacia el 21-ene.

- **Pantalla de producto en todas las páginas de provincia (24-dic, PR #239).** Los tres ejemplos que enlazan a un sector (León, Salamanca, Segovia) enseñan la pantalla del agente de WhatsApp (campo `pantalla` en `EjemploProvincia`); el índice de Castilla y León y Ávila llevan tres servicios con pantalla (`SERVICIOS_CYL`: agente, automatización de procesos, propuestas). Soria sigue con un ejemplo sin imagen: Kit IA no tiene vídeo. Barrido 0 de 232.

- **IA vs RPA (23-dic, PR #238).** `/blog/ia-vs-rpa`, ES y EN, cluster `automatizacion-ia`, con portada. No había nada sobre RPA en la web. Brief contra la SERP del 23-dic (WebSearch, sin PAA ni AI Overview; la copan vendedores de RPA e IA) y QA independiente (78/100, cambios aplicados). Ángulo: la comparación es a tres (RPA, conexión por API, IA) y la regla para una pyme es mirar primero si sus programas tienen API; la RPA queda como plan B. Sin precios de licencias de RPA (sin fuente fiable); enlaza al artículo de precios. Caso EB: todo por API, el modelo decide en 2 de 8 pasos. Enlaces entrantes desde por dónde empezar (junto a su tabla clásica frente a IA) y herramientas de IA (familia de conectores), ES y EN, sin tocar su fecha. Falta medir en GSC hacia el 21-ene.

- **Pantalla de producto en los casos (23-dic, PR #237).** «Servicios de este caso» enseña la pantalla del producto de cada servicio con vídeo en los 9 casos; los que no tienen vídeo (Outbound en LinkedIn, cold calling, email marketing, asesoramiento) siguen como fila. La lista sale de un componente compartido con los sectores, `src/components/ui/ServiciosPantalla.tsx`. Barrido 0 de 232.

- **Pantalla de producto en las páginas de sector (23-dic, PR #236).** El bloque «¿Qué servicios lo resuelven?» de los 7 sectores enseña la pantalla del producto de cada servicio con vídeo (mismas teselas que /servicios); los que no tienen vídeo (asesoramiento) siguen como fila. Barrido 0 de 232.

- **Enlaces a los cuatro artículos de procesos (23-dic, PR #235).** Desde siete artículos ya publicados, ES y EN, con ancla descriptiva y sin tocar su fecha (no es revisión de fondo): por dónde empezar (facturas, pedidos y correo en la línea de «Operaciones y papeleo»), ejemplos de automatización (§11 al de correo y §16 al de pedidos), herramientas (facturas), el de Gmail y Drive (pedidos y facturas), RGPD («descartar una candidatura») y AI Act («seleccionar personal») al de currículums. Quedan con 3 entrantes facturas y pedidos, 2 correo y currículums, más los que se enlazan entre ellos. No se enlazó desde «medir un proceso»: no tiene una frase donde encaje sin forzarla.

- **Cuatro artículos de procesos concretos (23-dic, PR #234).** Huecos de «automatizar [proceso] con IA» sin página en la web: `/blog/automatizar-facturas-con-ia`, `/blog/clasificar-correo-con-ia`, `/blog/automatizar-pedidos-y-albaranes-con-ia` y `/blog/cribar-curriculums-con-ia`, ES y EN, cluster `automatizacion-ia`, con portada. Cada uno con brief contra la SERP del 23-dic (WebSearch, sin PAA ni AI Overview) y QA independiente. Normativa sacada de fuente oficial: Verifactu hasta el 6-oct-2028 (RDL 43/2026, AEAT), factura electrónica B2B 6-oct-2027 (>8 M€) y 6-oct-2028 (resto), AI Act alto riesgo en empleo desde el 2-dic-2027 (Comisión Europea), nota de la AEPD del 23-sep-2026. Los tres primeros se enlazan entre sí; el de correo enlaza la herramienta del clasificador como demo y no usa su término («clasificador de correo con IA») en title ni H1, para no quitárselo. El de currículums lo debe revisar la asesoría laboral o el DPD de Ramiro. Enlaces entrantes en el PR siguiente. Falta medir en GSC hacia el 21-ene.

- **Pantalla de producto en las fichas de servicio (23-dic, PR #233).** Las 11 fichas con vídeo enseñan la pantalla del producto (el mismo `-ui.webp` de las listas, 4:3) con un botón de reproducir y el rótulo «Ver el vídeo · 0:56»; al pulsar se cambia por el vídeo, que arranca solo. El `<video>` sigue en el HTML (oculto, sin precarga) y `play()` se llama dentro del clic para que Safari lo deje arrancar. Componente `src/components/ui/VideoProducto.tsx`; `PantallaServicio` admite rótulo propio. El JSON-LD del vídeo sigue con la carátula como miniatura. Barrido 0 de 232.

- **Servicios y casos se distinguen a la vista (23-dic, PR #232).** Ramiro: «que se diferencie bien». Las dos cosas enseñaban la carátula de su vídeo, con la misma plantilla oscura, y las fichas empezaban igual. Ahora: un **servicio** enseña la pantalla del producto (chat, CRM, propuesta, panel...), recortada del vídeo en 4:3 (`/videos/<nombre>-ui.webp`, campo `ui` de `SERVICIO_VIDEO`) con rótulo neutro «Así funciona»; un **caso** enseña la carátula con el logo del cliente en 16:9 y el rótulo amarillo «Caso real». Componentes `PantallaServicio`, `FotogramaCaso` y `RotuloCaso` en `src/components/ui/Fotograma.tsx`, usados en portada, /servicios, /agentes-ia, provincias, /casos-de-exito, sectores y fichas. Las fichas dicen qué son sobre el titular (`kicker` de `PageShell`): «Servicio · trabajo» o logo + «Caso real · sector». Donde una cifra de caso sale en una página de servicio lleva «Caso real» delante. Regla: el amarillo de rótulo es para lo que es prueba. Un servicio nuevo con vídeo necesita su recorte `-ui.webp` (960×720).

- **Casos sin la cifra repetida (23-dic, PR #231).** En ocho de los nueve casos una de las tres cifras clave decía lo mismo que la cifra grande que tiene justo encima (en Kintai, «del 9 % al 26 %» dos veces seguidas). Cada caso marca ahora en `src/lib/casos.ts` cuál es (`metricResult`, posición en `results`, igual en los dos idiomas) y la ficha no la enseña entre las cifras clave; va plegada en «Más resultados», porque en tres casos lleva un dato que no sale en otro sitio (Teros 144 de 167, Eventos Barcelona «de 1-3 días», Dozen la fecha de lanzamiento). La versión Markdown sigue con todos los resultados. En un caso nuevo, poner `metricResult` si algún resultado repite la cifra de la ficha.

- **Páginas de sector y fichas de caso más cortas (23-dic, PR #230).** Sector: a la vista quedan resumen (una frase), cifras, el ejemplo, qué se automatiza (solo títulos, cada uno se abre), el caso real con su cifra y el fotograma del vídeo, precio, cuatro preguntas y los servicios; dolores, cómo se empieza, para tus clientes, de dónde viene el método, cuidados, qué medimos, plazo, operación y guías pasan a «Más detalle». Caso: arriba la cifra grande con las tres cifras clave junto al vídeo, después qué se montó (solo títulos) y la cita; el problema, más resultados, tarea a tarea y guías van plegados, y los servicios salen una sola vez. `Plegado`, `MasDetalle` y `ListaDetalle` viven ahora en `src/components/ui/Plegado.tsx` (los usan fichas, sectores y casos). `Answer` pliega también los resúmenes de dos frases. Todo sigue en el HTML (`<details>`). En móvil, sectores un 33 % más cortos de media y casos un 39 %.

- **Fichas de servicio y /ofertas más cortas (23-dic, PR #229).** Fichas: a la vista quedan resumen (una frase), vídeo y qué consigues, así funciona, qué incluye con plazo y precio, casos (una fila) y cuatro preguntas; problema y para quién, encaje, método, operación gestionada, dónde se usa y guías pasan al bloque plegado «Más detalle». /ofertas: cada oferta es una fila que se abre (nombre, precio y plazo a la vista), la tabla citable queda plegada, las herramientas en una línea y las preguntas plegadas con cuatro a la vista. En móvil la ficha mide un 36 % menos y /ofertas un 67 % menos. Todo lo plegado va en `<details>` y sigue en el HTML. `Preguntas` acepta `visibles` y `more`.

- **Web sin cajas y con menos texto (23-dic, PR #228).** Ramiro: «no me gusta tanta caja, necesito menos texto». `.card`, `.tag` y `.data-tag` pierden el recuadro en globals.css (bloque abierto con una línea fina arriba) y hay clase `.media` para fotogramas sin marco. Portada: cifras al aire sin panel, entradilla y rótulos de cifras más cortos. /servicios: fotogramas grandes sin caja, servicios sin vídeo en filas, párrafo largo y «qué te contamos cada mes» plegados en `<details>`. /casos-de-exito: una fila por caso (logo, frase, cifra, fotograma), sin recuadro de cifra ni Reto/Solución en la lista; la tabla citable, plegada. Fichas de servicio, sector, caso, ofertas, provincias, agentes, blog y landings: fuera recuadros; «En resumen» enseña la primera frase y pliega el resto (sigue en el HTML). No devolver bordes enteros ni rellenos de tarjeta.

- **Portadas del blog en 3D, revertidas (23-dic, PR #226 y #227).** Se probaron renders 3D y a Ramiro no le gustaron; el blog vuelve a las portadas planas del PR #225. La composicion 3D (`portada-3d`) queda en ~/rianex-videos por si se retoma con otra direccion de arte.

- **Portadas del blog (23-dic, PR #225).** 52 portadas diseñadas en Remotion (composición `portada-blog` en ~/rianex-videos, `scripts/portadas-blog.mjs`): un motivo por cluster (flujo, chat, embudo, sobres, kanban) con el acento de cada tema y variación determinista por slug. WebP 1280×720 en public/blog/portadas/ (314 KB las 52). Salen en las tarjetas de /blog (lazy) y bajo la cabecera de cada artículo; `blogCover()` en lib/blog.ts. Para un artículo nuevo: añadirlo al blog y ejecutar `node scripts/portadas-blog.mjs <slug>` en ~/rianex-videos.
- **Revisión de coherencia de toda la web (23-dic, PR #224).** Tres revisores (cifras, ES/EN, superficies de agentes). Corregido: Kintai 9→26 % atribuido a Growth4U en /ofertas y home.ts; cruce de Kintai unificado (666/65/31); Hulahoop «se cambiaron 1.252 de 1.371»; caso Growth4U «seis tienen su caso»; Monzo EN «law-firm»→«accountancy»; cita de Tribeca EN unificada; artículo «cómo crear una agencia de IA» ya no dice que cobramos el diagnóstico; «en los proyectos grandes» en el rango 1.000–5.000 €/mes (mantenimiento, tiers, servicios); chat del formulario con los 9 casos y las ofertas; llms.txt/md con «siete herramientas» y teléfono; viñetas dobles de los .md; /consultoria-ia-avila.md nuevo (middleware, rewrite, leer_pagina); artículo del MCP con las 7 acciones; cuarto trabajo nombrado igual en los llms; pie «Sectores»/«Industries»/«About us»; Implementación→Implantación; % con espacio en ES; calculadora ROI con sus valores reales y cuota 190 €; «24 h laborables»; teléfono en el schema; Care «envía el recordatorio»; Tribeca Content Agent al día; transformations.ts (muerto) borrado. Pendiente de decisión: Xavi/Cavi en el testimonio de EB, Teros 400+253 vs 223/250, nombres cortos de servicios por superficie, eslogan «AI Workflow & Business Automation», tramos de presupuesto del formulario.
- **WebMCP en /diagnostico (23-dic, PR #223).** Herramienta imperativa `solicitar_consultoria_rianex` (atada a /api/leads, consentimiento RGPD obligatorio, `consequentialHint`, sin tocar el honeypot) registrada mientras el formulario está montado, y `tooldescription` en el `<form>`. Solo la ven navegadores con WebMCP (ChatGPT escritorio, Chrome/Edge en origin trial); en el resto no hace nada. Con esto la auditoría agent-friendly queda completa.
- **ai-catalog.json y security.txt (22-dic, PR #222).** `/.well-known/ai-catalog.json` (ARD 1.0, validado sin errores: una entrada con el servidor MCP) con línea `Agentmap:` en robots.txt y mención en llms.txt, y `/.well-known/security.txt` (RFC 9116: contacto hola@rianex.es, caduca 22-dic-2027 — renovarlo antes). De la auditoría agent-friendly quedan solo: anotar /diagnostico para WebMCP y repetir Lighthouse Agentic con cuota.
- **llms-full.txt y /en/llms.txt (22-dic, PR #221).**
  /llms-full.txt con todo el contenido comercial (portada, ofertas, servicios,
  agentes, sectores, casos y provincias; ~330 KB, el blog solo como índice) y
  /en/llms.txt en inglés, los dos generados en el build desde los mismos datos
  que las páginas; /llms.txt los enlaza. Cierra dos P3 de la auditoría del
  22-dic (PR #220).

- **Web más agent-friendly (22-dic, PR #220).**
  De la auditoría de agent-readiness: Markdown por `Accept` y por `.md` para
  los índices (/servicios, /soluciones, /casos-de-exito, /blog), /agentes-ia
  (ES y EN) y las 9 páginas de Castilla y León; `Vary: Accept` en las
  respuestas Markdown; `<link rel="alternate" type="text/markdown">` en esas
  páginas; cuatro herramientas de lectura nuevas en el MCP (`listar_casos`,
  `listar_agentes_ia`, `listar_provincias`, `leer_pagina`); llms.txt con las
  provincias, /consultoria-ia-avila y las herramientas nuevas, y
  .well-known/mcp.json al día. Pendiente de otra vez: llms-full.txt,
  /en/llms.txt, ai-catalog.json, WebMCP en /diagnostico, security.txt y medir
  Lighthouse Agentic cuando PageSpeed tenga cuota.

- **Vídeo en la ficha de desarrollo a medida (22-dic, PR #219).**
  El vídeo «Desarrollo a medida con IA» (56 s, re-renderizado) conectado a
  /servicios/desarrollo-software-a-medida. Con él salen sus fotogramas en
  /servicios, la home no cambia y las provincias que lo enlazan ganan el suyo.

- **Fotogramas de los vídeos en las páginas de provincias (22-dic, PR #218).**
  En las ocho páginas /automatizacion-ia-*, cada ejemplo cuyo servicio tiene
  vídeo muestra el fotograma con «Míralo en un minuto», enlazado a la ficha.
  Los ejemplos de desarrollo a medida y Kit IA no tienen vídeo y quedan igual.

- **Fotogramas de los vídeos en la home (22-dic, PR #217).**
  Cada uno de los cuatro trabajos de la portada muestra el fotograma de su
  vídeo más representativo (agente de WhatsApp, outbound, procesos, IA
  selectiva) con «Míralo en un minuto», enlazado a la ficha. ES y EN, lazy.

- **Fotogramas de los vídeos en la lista de /casos-de-exito (22-dic, PR #216).**
  Cada caso con vídeo (los 7 de Growth4U, EB y Tribeca) muestra en la lista el
  fotograma enlazado a su ficha con el rótulo «Míralo en un minuto», en ES y
  EN. Lazy, sin descargar el vídeo.

- **Fotogramas de los vídeos en la lista de /servicios (22-dic, PR #214).**
  Las tarjetas de /servicios con vídeo muestran el fotograma con el rótulo
  «Míralo en un minuto», como las de /agentes-ia, en ES y EN. Lazy, sin
  descargar el vídeo. Los ocho vídeos 4:5 (7 casos G4U + outbound) quedaron
  además programados en la página de LinkedIn de Rianex (22-dic a 5-ene).

- **Logo de Hospital Capilar aclarado (22-dic, PR #212).**
  El PNG llevaba la transparencia a medias y se veía gris sobre el fondo
  oscuro. Curva gamma sobre el alpha; vídeo del caso re-renderizado con su
  poster.

- **Anclas internas de «proyectos de IA a medida» limpiadas (22-dic, PR #213).**
  La página `/blog/proyectos-de-ia-a-medida-ejemplos-plazos-precio` está en
  posición 7-15 para «proyectos de ia a medida» (239 impresiones en 90 días,
  0 clics; la mejor consulta sin marca con volumen). Cuatro artículos (agencia
  vs freelance, los dos de GTM engineering y medir-un-proceso) y sus cuatro
  equivalentes en inglés la enlazaban con el ancla «cuánto cuesta automatizar
  un proceso con IA», herencia de antes de que existiera la página de coste
  (`cuanto-cuesta-automatizar-procesos-ia-pyme`, 13-dic): le decían a Google
  que esta página trata de coste y competían con la página de coste. Los 8
  enlaces pasan a la página de coste (su destino correcto, +8 anclas exactas
  allí) y en los dos contextos de ES y dos de EN que también hablan de plazos
  se añade un enlace con el ancla exacta «proyectos de IA a medida» / «custom
  AI projects». La página queda con 8 anclas exactas (antes 6) y sin ruido de
  coste. No se tocó el contenido de la página ni su fecha. Medir hacia el
  7-ene; el techo real es la autoridad (1 enlace externo real), no on-page.

- **Vídeo para los siete casos de Growth4U (22-dic, PR #211)**. Hechos en
  el proyecto Remotion ~/rianex-videos (voz Álvaro, ~1 min cada uno), uno
  por caso: Hospital Capilar, Growth4U, Monzo, Kintai, Teros, Hulahoop y
  Dozen, siempre rotulados «con Growth4U», sin costes ni datos personales.
  Cuatro animaciones nuevas (Monzo, Kintai, Hulahoop, Dozen) en
  src/visuals/casos-g4u.tsx. Conectados en el campo `video` de casos.ts:
  la ficha añade sola la sección «El caso en vídeo» y el VideoObject.
  Versión LinkedIn (4:5 con subtítulos) renderizada en ~/rianex-videos/out.

- **Schema y enlazado interno de las páginas nuevas, auditados (21-dic, Fase 2)**.
  Repasado `/agentes-ia` y las páginas por provincia. Ya estaban bien: las
  provinciales con `Service` + `FAQPage` + `BreadcrumbList` y hub-and-spoke
  completo (CyL ↔ 9 provincias ↔ Ávila, con enlaces a servicios y casos);
  `/agentes-ia` con `ItemList` de los 6 productos y enlaces a servicios y
  casos; todas en el sitemap. Único arreglo: `/agentes-ia` no emitía
  `BreadcrumbList` como el resto de tipos de página — añadido (ES e inglés),
  en `AgentesView.tsx`. El freno de posicionamiento sigue siendo la autoridad
  externa (enlaces), no el código: ver la tarea de enlaces y las mediciones
  de enero.

- **Ancla de la recepcionista (21-dic)**. Ramiro validó el segundo número:
  una recepcionista ronda los 1.500 €/mes. Está en la descripción del
  trabajo 01 (atender) y en el resumen de Rianex Care, ES y EN, como la del
  comercial (2.000 €). El mismo día validó la tercera: un administrativo,
  unos 1.800 €/mes, en el trabajo 03 (operaciones y papeleo) y en Rianex
  Ops. Las tres anclas completas: comercial 2.000, administrativo 1.800,
  recepcionista 1.500. El trabajo 04 no lleva ancla a propósito (se vende
  con las cifras de Tribeca y Growth4U).

- **Comparación con el sueldo de un comercial (21-dic)**. Ramiro validó el
  ancla: un comercial ronda los 2.000 €/mes. Está en el lead de la portada
  («cuotas desde 190 €. Un comercial cuesta unos 2.000 € al mes»), en la
  descripción del trabajo 02 (seguimiento) y en el resumen de Rianex Growth,
  ES y EN. No generalizarla a atender/papeleo ni a proyectos grandes: la FAQ
  publica 1.000–5.000 €/mes en sistemas grandes y chocaría.

- **El servicio como foco; el agente, el cómo (21-dic)**. Decisión de Ramiro:
  las empresas compran el trabajo hecho, no el agente. Portada: el lead
  arranca por el trabajo («Atender a tus clientes… ese trabajo queda hecho»)
  y la IA queda como el medio. «Agentes IA» fuera del menú (sigue en el pie,
  la portada y /servicios; la página no se toca de URL ni de title). En
  /agentes-ia manda el resultado: las tarjetas y los H2 son ahora el tagline
  («Capta, cualifica…») y el nombre del producto pasa a «Lo hace Rianex
  Growth». OJO para la medición del 21-ene: la página pierde el enlace del
  menú desde el 21-dic; leer los datos en dos tramos.

- **Fondo 3D en la portada (21-dic)**. Malla de puntos que ondula detrás del
  titular (`src/components/HeroFondo3D.tsx`), con drei (`Points`,
  `PointMaterial`, `PerformanceMonitor`) y postprocessing (bloom solo en los
  puntos amarillos). Solo escritorio con ratón y sin movimiento reducido; se
  baja con el primer gesto del visitante, así que no entra en la carga inicial
  ni en Lighthouse. Si el equipo va lento, quita el bloom y baja la resolución.
  three fijado en 0.187 (postprocessing pide < 0.188).

- **Vídeo propio de prospección B2B (21-dic, PR #199)**. Nuevo
  `servicio-outbound-b2b` en el proyecto Remotion ~/rianex-videos (1:06,
  voz Álvaro): empresas puntuadas con datos verificados → secuencias de
  email y LinkedIn coordinadas → respuestas clasificadas en el CRM.
  Publicado en /videos y conectado en SERVICIO_VIDEO["outbound-b2b"]: sale
  en la ficha /servicios/outbound-b2b, en la lista de /servicios y en
  Rianex Growth de /agentes-ia, que antes reutilizaba el del embudo.

- **/agentes-ia con imagen y vídeo (21-dic)**. Ramiro: «solo veo texto».
  Cada tarjeta de producto lleva el fotograma de su vídeo con el rótulo
  «Míralo en un minuto», y cada sección el vídeo de demo del servicio que
  mejor lo enseña (Remotion, ya publicados en /servicios; preload=none, solo
  carga el fotograma). Mapa en PRODUCTO_VIDEO de AgentesView.tsx; Growth
  lleva el del embudo porque outbound no tiene vídeo aún (hacerlo sería la
  mejora natural, con g4u-video en ~/rianex-videos).

- **/agentes-ia también en inglés (21-dic)**. Petición de Ramiro. Vista común
  en components/agentes/AgentesView.tsx, productos traducidos en
  src/lib/agentes.ts (PRODUCTOS_POR_IDIOMA), /en/agentes-ia con hreflang
  recíproco en el sitemap, «AI Agents» en el menú y el pie ingleses y fuera
  de SOLO_ES en el selector de idioma.

- **Agentes por producto y páginas locales de Castilla y León (21-dic)**.
  Petición de Ramiro. (1) /agentes-ia: los agentes con nombre —Rianex Growth,
  Ops, Care, Industry, Resto y Legal—, cada uno con las piezas enlazadas a sus
  fichas de /servicios y su caso; en el menú ES como «Agentes IA». (2) Ocho
  páginas /automatizacion-ia-<provincia> (todas menos Ávila, que conserva
  /consultoria-ia-avila) con texto, ejemplos y FAQ propios por provincia, más
  el índice /automatizacion-ia-castilla-y-leon; enlaces cruzados entre todas
  y desde la de Ávila, en el pie y en llms.txt. Solo en castellano. Las dos
  líneas (Automatización y Agentes de IA) quedan enlazadas desde la portada.
  Medir hacia el 21-ene: «automatización burgos», «automatización con ia
  valladolid», «agencia ia león» en GSC.

- **Tres acciones del informe semanal del 21-dic (PR #194)**.
  (1) `/servicios/email-marketing` (ES y EN) apunta a «agencia de email
  marketing» (posición 21,9, 9 impresiones, 0 clics): title «Agencia de
  email marketing automatizado | Rianex», descripción con «agencia de email
  marketing», la primera frase del «En resumen» dice que Rianex es una
  agencia de email marketing automatizado y hay una pregunta nueva, «¿Qué
  hace una agencia de email marketing como Rianex?». El H1 y la tarjeta de
  /servicios no cambian. (2) **No hecho, a propósito**: «servicios de
  testing para empresas» (posición 23,5 con /diagnostico, 12 impresiones)
  busca empresas de pruebas de software (QA), que Rianex no vende, y
  /diagnostico no habla de testing en ninguna parte. Meter esa búsqueda en
  la página que convierte la llenaría de visitas que no compran. (3)
  Artículo nuevo `/blog/que-es-n8n-cuando-contratar` (ES y EN): qué es,
  para qué lo usa una empresa, precio en la nube y en servidor propio,
  licencia, mantenimiento y cuándo montarlo uno mismo o contratar; enlazado
  desde n8n vs Make vs Zapier. Medir hacia el 21-ene (ver «Código»).

- **Ideas del radar del 21-dic (PR #193)**. Pregunta frecuente de la cuota
  mensual en la oferta de clínicas (/ofertas) y en /soluciones/clinicas, sin
  nombrar a la competencia que vende en pago único. Bloque «Para vender IA a
  vuestros clientes» en /soluciones/agencias-de-marketing, por proyecto y sin
  marca blanca, reventa ni comisiones (decisión del 3-dic). Herramienta nueva
  `/herramientas/clasificador-correo-distribuidora` (ES y EN): diez correos
  ficticios de una distribuidora, el lector elige destino y lo compara con
  el clasificador; dice a las claras que cotejar contra el ERP es una
  ampliación aparte. `/blog/automatizar-recepcion-clinica` (ES y EN)
  reenfocado a «automatización citas clínicas whatsapp» con el brief del
  radar. Medir el artículo y la herramienta hacia el 21-ene.

- **Mediciones atrasadas en Search Console (20-dic)**. Ramiro: «sí, haz las
  mediciones y limpia la lista». Datos hasta el 18-dic.
  - *Títulos cortos del 25-nov (PR #93, 31 URL).* Comparado 27-oct/23-nov
    (28 días) con 26-nov/18-dic (23 días). Impresiones de 70 a 158 al día,
    clics de 4 a 3; sin el pilar, de 22 a 32 impresiones al día y de 4 a 1
    clic, posición media de 41,7 a 33,9. Con tan pocos clics no se ve ningún
    efecto del título en el CTR, ni a favor ni en contra: se dejan como
    están. Las posiciones se mueven por otras cosas (las páginas de
    diciembre): suben el pilar (81,4 → 74,6), proyectos de IA a medida
    (26,2 → 20) y herramientas (82,9 → 69,6); bajan GTM y licitaciones (ver
    el punto del 21-ene) y recepción de clínica (47,7 → 70,6).
  - *«Proyectos de ia a medida».* Posición 25 la semana del 24-nov, 17 en
    28 días y **8,8 la última semana (12-18 dic, 44 impresiones)**: ya en
    primera página, aún sin clics. El artículo redirigido
    `desarrollo-a-medida-con-ia-cuando-construir` ya no saca impresiones esa
    semana: Google ha pasado la redirección.
  - *Fichas reenfocadas el 29-oct.* Muy poco volumen para sacar nada:
    1-28 oct frente a 21-nov/18-dic, outbound-b2b 0 → 8 impresiones
    (posición 72), agente-ia-whatsapp 0 → 7 (1 clic, posición 11,7),
    implementación de CRM 1 → 3 (posición 3,7), generador de propuestas 14 →
    14 (posición 55 → 74), embudo de captación 2 → 0. «outbound b2b» no ha
    salido nunca como consulta, así que no ha perdido nada; lo único con
    «outbound» es «linkedin outbound» (2 clics). No hace falta artículo propio.
  - Quitados de la lista: «Borrar el lead de prueba» (sus oportunidades en
    GHL se borraron el 15-dic y sus solicitudes en Supabase el 20-dic; el
    contacto de pruebas de GHL se queda para las pruebas) y «Editor de blog
    del panel» (el panel ya no existe).

- **Limpieza de los restos del panel de admin (19-dic)**. Ramiro: «límpialo».
  - El chat firmaba sus tokens con `NEXTAUTH_SECRET` porque no existía
    `CHAT_TOKEN_SECRET`. Se creó `CHAT_TOKEN_SECRET` nuevo en Vercel
    (Production y Preview) y `src/lib/chat-token.ts` ya solo lee esa.
  - Borradas en Vercel `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `ADMIN_EMAIL` y
    `ADMIN_PASSWORD_HASH`.
  - Tablas `Testimonial` y `PageView` fuera del esquema, con migración
    `20261219120000_drop_testimonial_pageview` (el build no migra: se aplica
    a mano en Supabase). Borrada también la solicitud de prueba del MCP en
    `LeadSubmission`. `BlogPost` se queda: la usan los scripts del blog.

- **Aviso de cookies con permiso de publicidad (18-dic)**. Ramiro: «sí,
  hazlo», a la pregunta de añadir el permiso de Google Ads al botón «Aceptar»
  y explicarlo. Antes «Aceptar» solo concedía `analytics_storage` y Google Ads
  no podía unir una solicitud al clic del anuncio.
  - Dos finalidades: analítica (`analytics_storage`) y medición de anuncios
    (`ad_storage` y `ad_user_data`). `ad_personalization` va siempre denegado:
    no hay publicidad personalizada ni remarketing, y así lo dice la política.
    Si un día se quiere remarketing hay que pedirlo aparte.
  - «Aceptar» concede las dos, «Rechazar» ninguna y «Elegir» despliega una
    casilla por finalidad, sin marcar (la guía de la AEPD pide poder elegir por
    finalidad). El aviso sigue siendo la tarjeta pequeña.
  - Lo guardado (`rianex-cookie-consent`): `all`, `analytics`, `ads` o
    `rejected`. El `accepted` de antes sigue valiendo solo para la analítica:
    a esos visitantes no se les preguntó por la publicidad. La
    correspondencia está una sola vez en `src/lib/consent-valores.ts` y la
    leen el aviso y el script en línea de `RootDocument`.
  - Botón «Cambiar mi elección» en `/cookies` (y en inglés): reabre el aviso
    con lo elegido. No había forma de retirar el permiso. Al retirarlo se
    borran las cookies `_ga*`, `_gcl_*` y `_gac_*`.
  - Política de cookies (ES y EN): apartado de publicitarias (Google Ads,
    `_gcl_au` y `_gcl_aw`, 90 días, sin publicidad personalizada) y cómo
    cambiar la elección. Corregida de paso una frase que no era cierta:
    decía que al rechazar Google Analytics «no se activa», cuando en modo
    consentimiento Google recibe un aviso sin cookies de la visita. Política
    de privacidad: Google Ads entre los destinatarios.

- **Página de «solicitud enviada» para medir conversiones (18-dic)**. Ramiro
  está montando una campaña en Google Ads y la conversión por página apuntaba
  a la portada. Antes el formulario confirmaba en la misma URL.
  - `/diagnostico/gracias` y `/en/diagnostico/gracias`: `noindex`, fuera del
    sitemap, de llms.txt y del Markdown. Enseñan lo que antes salía dentro del
    formulario: el aviso de recibido, el botón del calendario con los datos
    ya rellenos y el chat de precualificación si hay token.
  - Al enviarse bien, `DiagnosticForm` (página de consultoría y landings
    `/l/…`) guarda nombre, contacto y token en `sessionStorage`
    (`src/lib/solicitud.ts`, nada en la URL) y va a la página con carga
    completa. `generate_lead` se manda desde allí, una vez por solicitud
    (marca `contada`), con sector, idioma y landing.
  - Sin solicitud en la pestaña la página no se enseña: el script en línea de
    `RootDocument` devuelve al formulario antes de cargar gtag.js, así que
    entrar escribiendo la dirección no cuenta. Con solicitud, gtag.js se pide
    al momento en vez de esperar a la primera interacción o a los 3,5 s.
  - Si el navegador no deja escribir en `sessionStorage`, la confirmación
    sale en la misma página como antes. Si se vuelve atrás y el navegador
    restaura el formulario (bfcache), se enseña la confirmación y no el
    formulario bloqueado.
  - El pie no repite la banda de «pide el mapa» en esa página. La política de
    cookies (ES y EN) dice lo del almacenamiento de sesión.
  - Probado en local con `/api/leads` interceptado (sin crear leads) y
    Google cortado: envío en castellano, inglés y desde una landing a 390 px,
    entrada directa (con y sin `gclid`), recarga, calendario, chat,
    almacenamiento bloqueado y vuelta atrás simulada.

- **Móvil más limpio (18-dic)**. «En el móvil hay mucha información». La
  lista de casos pasa de 13.000 a 6.000 px: en el móvil cada caso es logo,
  nombre, una línea, la cifra y «Leer el caso completo» (reto, solución, stack
  y la tabla solo desde sm). En la ficha de caso, titular más pequeño, cifras
  clave y «Qué montó» como lista sin cajas, y «Qué cambió» ya no repite las
  tres cifras clave. En la portada, los trabajos sin la lista de tareas (un
  enlace «Ver qué incluye») y sin herramientas y guías bajo «Cómo trabajamos».
  De paso, fuera los dos últimos restos de coste en Kintai y Growth4U.

- **Dozen con sus 30 registros (18-dic)**. La campaña de Meta trajo 30
  registros entre el 11-dic y su cierre; ahora es la cifra de su tarjeta, del
  resumen, de los resultados y de llms.txt (ES y EN). Sin coste por registro.

- **Marca, velocidad y tareas concretas en la portada (18-dic)**. Ramiro:
  «cuando busco en google rianex no sale» y si la web podía mejorar en
  diseño, rapidez y en que se entienda qué se puede automatizar.
  - Marca: el title de la portada lleva la marca delante («Rianex: agencia de
    automatización con IA para empresas», también en inglés), la descripción
    empieza por «Rianex es una agencia…» y el primer párrafo del hero dice «En
    Rianex montamos…» (antes el nombre no salía como texto hasta media
    página). `withBrand` ya no añade « | Rianex» a un título que la lleva.
    En `RIANEX_PERFILES` entra theaiagentindex.com (enlaza a la web). El canal
    de YouTube «Rianex» (@rianex6266) que sale en Google NO es nuestro: no
    añadirlo. La portada sale en el sitemap con barra final, que es la
    canónica que elige Google (la inspección decía «sin sitemap de
    referencia»).
  - Velocidad: `motion` fuera de lo que se carga en todas las páginas.
    `Reveal` es HTML con `data-reveal` más un script en línea en
    `RootDocument` (IntersectionObserver) y CSS en `globals.css`;
    `ScrollProgress` y la entrada del aviso de cookies son CSS. Borrados
    `MotionProvider`, `motion-features` y `ProcessBoard`, que no se usaban.
    `motion` solo queda en `DiagnosticForm`. gtag.js se pide con la primera
    interacción o 3,5 s después de `load` (la cola con el consentimiento y el
    `config` sigue en el head): se deja de contar a quien se va antes de 3,5 s
    sin tocar nada. No volver a poner el `<script async>` en el head ni a
    importar `motion` en un componente del layout.
  - Portada: en «Qué automatizamos» cada trabajo lista tareas concretas
    («Contestar WhatsApp y teléfono a cualquier hora») en vez de chips con el
    nombre del servicio. El nombre sigue en `label` (MCP y /index.md); la
    tarea va en `task`, en `src/lib/portada.ts`.
  - Comprobado en local: barrido de las 203 URL a 390 px (768 bloques, ninguno
    oculto, sin desbordes ni errores), sin JavaScript, con movimiento
    reducido, navegación de cliente y buscador del blog.

- **Casos de Growth4U sin costes (18-dic)**. Fuera también el «coste por
  acierto medido» del caso de Growth4U, de Kintai y de la página de agencias
  (ES y EN). No hablar de costes en los clientes de Growth4U.

- **Kintai sin costes (18-dic)**. Fuera los «0,17 $ por móvil» y «3 $ en
  total» de la ficha de Kintai, del caso de Growth4U y de la oferta de
  enriquecimiento (ES y EN). No publicar costes de clientes de Growth4U.

- **Tarea a tarea en los casos de Growth4U (18-dic)**. Cada ficha de Monzo,
  Kintai, Teros, Hulahoop, Dozen y Hospital Capilar lleva un registro de las
  tareas hechas con Claude, por mes, plegado a partir de la quinta (también en
  el markdown de /casos-de-exito/*.md). Corregido de paso: Monzo 1.500
  despachos en tres tandas de 500, la campaña de Meta de Dozen sí se lanzó,
  Hospital Capilar en pasado. Sin nombres de personas, costes, IDs ni nombres
  internos; las 30 altas de Dozen no salen sin su visto bueno.

- **Descripción de Sortlist al día (18-dic)**. Eslogan y descripción
  reescritos en español e inglés con los cuatro trabajos, sin discovery de
  pago y con la operación a 390 €/mes; Sortlist tradujo solo el francés,
  italiano, neerlandés y alemán. Límite del campo: 2.000 caracteres. El
  servicio de IA decía «El discovery arranca en 1.500 €»: corregido. La
  dirección (Doctor Jesús Galán, 69) ya coincidía con el aviso legal. El
  máximo de 1.000.000 € del rango no tiene campo en el panel.

- **Clientes de Growth4U con nombre: confirmado (18-dic)**. Ramiro confirma
  que tiene permiso para publicar con nombre a Monzo, Kintai, Teros,
  Hulahoop, Dozen, Paymatico y Viday, y que lo de Paymatico (captación en
  GoHighLevel) se hizo. Kintai corregido como fintech de financiación para
  pymes y autónomos (PR #176).

- **Fuera el panel de admin; las reseñas de Sortlist en la web (18-dic)**.
  Ramiro: «eliminame el panel de admin, no aporta valor», y que los
  testimonios sean los de Sortlist. Se quitaron `/admin`, `/api/admin`,
  next-auth, el login, la analítica propia (`/api/track`, con su apartado en
  la política de cookies: solo queda GA4) y el formulario «Deja tu
  testimonio» con `/api/testimonials`. Las tres reseñas de Sortlist (Tribeca
  Media, Growth4U y Eventos Barcelona, 5 de 5) están fijas en
  `src/lib/resenas.ts` y salen en la portada y en /testimonios, con el
  proyecto de cada una; una nueva se añade con un PR. Sin marcado Review ni
  AggregateRating (reseñas de la propia empresa). Las tablas `Testimonial` y
  `PageView` y las variables `NEXTAUTH_*` y `ADMIN_*` se borraron el 19-dic
  (ver «Hecho»).

- **Casos con los clientes de Growth4U, cifras de la portada y fuera el chat
  de GoHighLevel (18-dic)**. Cinco casos nuevos con nombre (Monzo, Kintai,
  Teros, Hulahoop, Dozen) en ES y EN, separados en /casos-de-exito en un
  bloque «Con Growth4U»; enlazados desde outbound B2B, outbound LinkedIn y
  cold calling. La portada cambia sus cuatro cifras por resultados que se
  entienden solos: 8 min por propuesta, 17 oportunidades sacadas del
  correo, ×3 contactos con móvil (Kintai) y 24/7 por WhatsApp (Hospital
  Capilar). El chat de GoHighLevel sale de la web, del aviso de cookies y
  de las políticas de cookies y privacidad.

- **La web, lista para agentes de IA (18-dic)**. Ramiro preguntó si tenía
  sentido una web sin capa visual para agentes; la respuesta fue que no
  hace falta otra web, sino completar la que hay y dejar que un agente pueda
  actuar, no solo leer. Cambios:
  - Portada en Markdown en `/index.md` y `/en/index.md` (de `portada.ts` y
    `content.ts`, en `src/lib/fichas-md.ts`), anunciada con
    `<link rel="alternate" type="text/markdown">`.
  - Negociación por cabecera: las páginas con versión Markdown (portada,
    artículos, fichas, sectores, casos y /ofertas) la devuelven en su misma
    URL si la petición prefiere `Accept: text/markdown`
    (`src/middleware.ts`, con `Vary: Accept`). El `middleware.ts` de la
    raíz no se ejecutaba nunca (con `src/` Next solo lee
    `src/middleware.ts`); protegía /admin, que ya se protege en su layout y
    en cada ruta de /api/admin, así que se quitó.
  - `llms.txt` sin fecha escrita a mano: «Actualizado» sale de lo último de
    `LASTMOD` y de los artículos. Anuncia la portada en Markdown, la
    negociación y el MCP.
  - Servidor MCP en `/mcp` (`src/app/mcp/route.ts`, Streamable HTTP sin
    estado ni autenticación) con `consultar_servicios`,
    `ver_huecos_consultoria` (API de huecos libres del calendario de la
    consultoría; si falla, da el enlace de reserva) y `pedir_consultoria`
    (mismo camino que el formulario: base de datos, contacto con
    `lead-completo` y `origen-agente-ia`, oportunidad en el pipeline, así
    que salta «New lead»; límite por IP y una solicitud por correo cada
    24 h). Descripción en `/.well-known/mcp.json`.
  - Artículo contándolo (18-dic, ES y EN):
    /blog/preparar-web-para-agentes-de-ia, cluster «agentes-ia».
  - Pendiente: medir si algún agente lo usa (logs de Vercel de `/mcp` y
    contactos con `origen-agente-ia`) el 21 de enero, con la medición de
    marca.

- **Oferta del ICE fuera de /ofertas (18-dic)**. Ramiro: «sí, quita la
  tarjeta del ICE». La oferta pedía firmar antes del 18 de diciembre para
  llegar a pagar el proyecto en 2026, así que desde ese día el texto era
  viejo; se adelanta lo que estaba previsto para el 1 de enero.
  `primer-crm-ayuda-ice-castilla-y-leon` sale de `src/lib/ofertas.ts` y el
  recuento vuelve a «diez» (OfertasView, OfertaPrecio y llms.txt).
  /ayuda-digitalizacion-castilla-y-leon se queda, sin oferta: dice arriba
  que la convocatoria de 2026 solo cubre proyectos hechos y pagados en el
  año, que quien lo tenga puede pedir la ayuda hasta el 15 de febrero y que
  un proyecto que empiece ahora ya no entra. Pregunta nueva «¿Todavía puedo
  pedir la ayuda?» y el bloque oscuro pasa a «Si ibas a empezar ahora», con
  la consultoría y la implantación de CRM. Tramos, fechas y condiciones no
  cambian. LASTMOD de `ofertas` al 18-dic.

- **Prueba real del formulario de la consultoría (17-dic)**. Ramiro:
  «prueba el formulario de la consultoría con el correo de pruebas». Dos
  envíos en producción (el correo de pruebas y un alias suyo). Funciona:
  los cinco pasos y sus validaciones, la captura parcial, el guardado, el
  contacto y la oportunidad en GHL con sus 16 campos, el correo de
  confirmación al lead, el aviso interno y el enlace al calendario con los
  datos puestos. Arreglado en el código:
  - `/contacts/upsert` de GHL **sustituye** las etiquetas del contacto. Un
    contacto que ya estuviera en el CRM perdía las suyas al rellenar el
    formulario (el de pruebas perdió `chat-ia`). `upsertContact`
    (`src/lib/ghl.ts`) lee antes las que tiene y las manda juntas; para un
    contacto nuevo no cambia nada.
  - La empresa va también al contacto (`companyName`): antes solo quedaba
    en el nombre de la oportunidad.
  - La pantalla final decía «Hemos recibido tu diagnóstico»; ahora,
    «solicitud». Y un fallo del servidor se enseñaba en inglés y crudo
    («Database unavailable»); ahora sale el texto del idioma.

  Verificado en producción tras el merge (PR #163), con un tercer envío:
  el contacto de pruebas llevaba una etiqueta de control y la conserva, la
  empresa queda en su ficha y los dos correos siguen saliendo.

  Pendiente, fuera del código:
  - **El chat de precualificación da error** («No he podido responder»):
    la clave de la API de Claude de la web no tiene saldo. Vuelve solo al
    recargar.
  - **Los dos correos salen de la automatización «New lead» de GHL** y se
    editan allí: la confirmación hablaba de «diagnóstico» y de «proceso
    comercial», y el aviso interno solo decía «Empresa:», vacío. Reescritos
    el 17-dic en `docs/correos-crm/` (confirmación con la llamada y el mapa;
    aviso con todos los datos del formulario y enlace a la ficha); el 18-dic
    la confirmación pasó a texto plano (PR #166). **Pegados en GHL el
    18-dic** (automatización en la versión 13, publicada) y comprobados con
    una oportunidad de prueba creada a mano en el contacto de pruebas: los
    dos correos salen con los campos rellenos, la reserva prellenada y la
    baja en castellano. Al aviso interno GHL le añade al final su línea de
    baja en inglés. El recordatorio de «New incomplete-lead»
    («Completa tu Diagnóstico») se reescribió y pegó el mismo 18-dic
    (`recordatorio-lead-incompleto.html`, versión 7). Probado ese día con
    un alias del correo de pruebas que se quedó en el paso 1: el
    recordatorio salió a los 10 minutos, con los enlaces rellenos; contacto
    borrado después. La bienvenida se acortó a cuatro párrafos con la firma
    HTML de hola@ («New lead», versión 14) y se probó con una oportunidad
    de prueba, ya borrada. `/diagnostico?email=` devuelve a «+» el espacio
    con que llega un «+» sin codificar desde el enlace del CRM.
  - Para probar el formulario sin contar una conversión, cortar las
    llamadas a Google Analytics en el navegador de la prueba.

- **Repaso de toda la web: markdown del blog sin convertir y tres páginas
  que se salían del móvil (17-dic)**. Ramiro: «¿ya está toda la web
  bien?». Control en local a 390 px sobre las 191 URL del sitemap (ancho,
  errores de JavaScript, imágenes rotas, un solo H1) y repaso visual de
  las plantillas que faltaban. Salió esto, todo ya en producción antes del
  arreglo:
  - El conversor de markdown del blog (`src/lib/markdown.tsx`) solo
    entendía negritas y enlaces, y sin anidar. Un enlace dentro de una
    negrita salía como texto: en «proyectos de IA a medida» las dos
    llamadas a la consultoría se leían `[Diagnóstico gratis…](/diagnostico)`
    y no enlazaban; lo mismo en «agentes de IA para empresas» y en
    «integrar GoHighLevel». Las cursivas salían con sus asteriscos (30 en
    6 artículos), el código con comillas invertidas (2 artículos), las
    citas con «>» delante (2) y el separador como «---» (3). Todo por
    duplicado, en castellano e inglés. Ahora se convierten: negrita con
    enlace dentro, `<em>`, `<code>`, `<blockquote>` y `<hr>`. Sin
    lookbehind en la expresión, porque el artículo es un componente de
    cliente y un Safari anterior al 16.4 no la compila.
  - Se salían de la pantalla en móvil la plantilla de presupuesto de
    eventos (436 px en un móvil de 390: la tabla de «Margen sobre venta o
    sobre coste» ensanchaba la rejilla) y los artículos de n8n 3 (535 px,
    por una variable de entorno de 44 caracteres en una lista) y de
    integrar GoHighLevel (445 px, por la URL del enlace sin convertir).
    Arreglado con `min-w-0` en las columnas y en las filas de lista, y
    `break-words` en el cuerpo del artículo.
  - De paso, las preguntas de las tres calculadoras y de la plantilla van
    en acordeón, como en el resto de la web.
  Tras el arreglo, los 100 artículos pasan sin markdown a la vista, sin
  desbordes y sin errores. Al escribir un artículo nuevo: la sintaxis que
  entiende el conversor es `##`, `###`, listas con `-` y numeradas, tablas,
  `>`, `---`, `**negrita**`, `*cursiva*`, `` `código` `` y enlaces; nada
  más (ni imágenes, ni `####`, ni listas anidadas).
- **Fichas de servicio y páginas de sector, con menos información a la
  vista (17-dic)**. Ramiro: «¿podrías mejorar aún más la web?». La
  auditoría de ese día (191 URL del sitemap, Lighthouse en móvil) dio la
  parte técnica por buena: 100 en accesibilidad, buenas prácticas y SEO y
  93 a 98 en rendimiento en portada, /servicios, una ficha, la guía pilar
  y /diagnostico; sin títulos ni descripciones duplicados y sin enlaces
  internos rotos. Lo que quedaba era el «veo mucha información» en las
  páginas de dentro: una ficha medía 13.358 px en móvil frente a los 8.248
  de la portada. Cambios de plantilla, sin reescribir textos: preguntas
  frecuentes en acordeón (`ui/Preguntas.tsx`) en fichas, sectores,
  landings, /diagnostico y /soluciones; guías relacionadas en lista de
  títulos, cuatro a la vista y el resto tras «Ver todas las guías»; el
  precio de la ficha en un solo bloque (la oferta cerrada va dentro de
  «¿Cuánto cuesta?», antes había dos titulares «¿Cuánto cuesta?»
  seguidos); lo que incluye la operación gestionada, plegado; los casos,
  en resumen con enlace (el reto y la solución completos quedan en la
  página del caso); «Otros servicios» enseña las piezas del mismo trabajo
  y pliega el resto; pasos, dolores, ofertas y servicios pasan de tarjetas
  a filas con línea. Todo lo plegado va en `<details>` y sigue en el HTML:
  mismos enlaces internos y mismo JSON-LD que antes (comprobado ficha a
  ficha contra producción). La ficha de automatización de procesos baja a
  8.911 px en móvil (un 33 % menos) y la de agencias de 12.285 a 10.913.
  De paso, el plazo de /servicios/automatizacion-procesos-ia decía «4 a 6
  semanas» y ahora dice lo que el resto de la web: entre 4 y 8, con el
  primer proceso en la semana 4. Medir el 7 y el 21 de enero que las
  fichas no pierden posición (las respuestas plegadas siguen contando
  como contenido, pero es un cambio de las 36 fichas a la vez).
- **Asesoramiento en IA: la hoja de ruta va dentro de la primera cuota
  (17-dic)**. Ramiro: «la hoja de ruta va dentro de la primera cuota».
  Cierra el hueco que dejó quitar el discovery de pago. En
  /servicios/asesoramiento-ia, en castellano e inglés, lo dicen tres
  sitios: «¿Cuánto tarda?», la nota del bloque de precio y la pregunta
  «¿Cuánto cuesta?» (el mapa de procesos y la hoja de ruta del arranque
  van dentro de la primera cuota y no se cobran aparte; el seguimiento
  sigue en 1.000 a 5.000 € al mes). El bloque de precio con tramos admite
  ahora una nota propia del servicio (`priceNote`), que sustituye a la
  genérica; solo la usa asesoramiento.
- **Discovery de pago, fuera de toda la web (17-dic)**. Ramiro: «quita el
  discovery de pago de toda la web». Ya no aparece como fase ni como
  precio en ningún sitio, en castellano ni en inglés. Lo que se cuenta
  ahora: consultoría gratuita de 30 minutos, implantación a precio cerrado
  (5.000 a 25.000 € a medida; ofertas cerradas desde 2.500 € + 390 €/mes) y
  operación mensual; el diseño es la primera fase de la implantación y no
  se cobra aparte, con alcance, plazo y precio por escrito antes de
  empezar. Dónde estaba: los tramos de precio de las fichas de servicio
  (de tres a dos; asesoramiento enseña solo la operación), la pregunta
  «¿Cuánto cuesta?» de la portada, de las fichas, de las landings de nicho
  y de /diagnostico, el bloque de precio sin oferta (`OfertaPrecio`), las
  páginas de inmobiliarias e industria (el paso «Discovery de pago» pasa a
  «Medición y alcance», sin coste aparte), /consultoria-ia-avila, el
  prompt del chat y llms.txt. En el blog, siete artículos: el de precio de
  una auditoría (el diagnóstico de quien aún no ha automatizado pasa a
  0 €; las tres auditorías con precio publicado se quedan), el de cuánto
  cuesta automatizar (sin la fila de discovery; los escenarios B y C bajan
  a 5.000 €/17.000 € y 39.000 €), el de proyectos a medida (la fase se
  llama «Definición» y va dentro de la implementación), y una frase en
  reporting de agencia, cómo implementar IA, los veinte ejemplos y GTM
  engineering. No se tocan las auditorías ni las ofertas «desde 1.500 €»,
  que son trabajos con entregable propio. IA selectiva: la medición remite
  a la auditoría del gasto en IA, desde 1.500 €, que ya estaba publicada.
- **Guía pilar de «automatización con IA», rehecha (17-dic)**. Ramiro:
  «rehaz la guía». `/blog/automatizar-procesos-con-ia-por-donde-empezar`,
  misma URL, en castellano e inglés. Antes abría con una anécdota y dejaba
  la definición para el segundo bloque; ahora la definición son las dos
  primeras frases y los encabezados son las preguntas de ese resultado de
  Google: qué es y en qué se diferencia de la automatización clásica (con
  tabla), qué se puede automatizar en una empresa (los cuatro trabajos),
  cuatro ejemplos reales separando lo que hacen las reglas de lo que hace
  la IA (propuestas y correo de Eventos Barcelona, Hospital Capilar con
  Growth4U, Tribeca Media), cómo se hace en seis pasos, por qué proceso
  empezar, qué herramientas se usan (tabla de cuatro piezas), cuánto tarda
  y cuánto cuesta, errores y el estudio de Anthropic. Título nuevo:
  «Automatización con IA: qué es, qué se puede automatizar y cómo empezar»
  (antes «Automatización de procesos con IA: qué es y por dónde empezar»).
  11 preguntas frecuentes en el FAQPage, entre ellas la diferencia con la
  automatización clásica, que no estaba. Todas las cifras salen de las
  fichas de caso ya publicadas. Precio: consultoría gratuita, oferta
  cerrada desde 2.500 € + 390 €/mes y proyecto a medida de 5.000 a
  25.000 €; el «discovery desde 1.500 €» ya no aparece en la guía. Plazo alineado con el
  resto de la web: primer proceso hacia la semana 4, de 4 a 8 en total
  (antes decía de 4 a 6). Pasado por el detector de tono
  (`~/rizzo/scripts/revisar_texto.py`): la versión anterior tenía 5 avisos,
  esta ninguno. Punto de partida para medir el 21-ene: 3.445 impresiones en
  28 días y posición 74,5 la URL; «automatización con ia» en la 70,8.
- **El estilo sobrio de la portada, en toda la web (17-dic)**. Ramiro, al
  ver la portada: «lleva el estilo al resto de la web». Todas las páginas
  públicas pasan a fondo grafito, titulares en minúscula y a ancho normal,
  líneas finas en vez de cajas y cintas, y el amarillo solo en botones,
  numeración y la llamada del pie. Cabecera en grafito con la marca en
  claro. Cómo está hecho: los colores semánticos son variables CSS con dos
  temas (grafito para la web, claro para `/admin` y para la hoja del
  presupuesto que se imprime), más `.on-tape` para lo que va dentro de un
  bloque amarillo; los titulares usan clases comunes (`.h-page`,
  `.h-section`, `.h-sub`, `.h-card`) y los campos de formulario `.field`.
  El bloque amarillo «En resumen» de las fichas es ahora una respuesta con
  línea a la izquierda (`Answer`), para que el único bloque amarillo de
  cada página sea la llamada del pie. El cuerpo de los artículos sube de 14
  a 17 px en una columna más estrecha. La tarjeta social de `/og` llevaba
  la paleta de una versión anterior (blanco y lima) y pasa a grafito y
  amarillo. De paso: Tailwind no leía `src/lib`, así que las clases del
  cuerpo de los artículos solo funcionaban si existían en otro sitio.
  Sin cambios de texto, de URL ni de datos estructurados. `DESIGN.md`
  describe el sistema nuevo.
- **Portada sobria y orientada a «automatización con IA» (16-dic)**.
  Ramiro: «mejora la web home, veo mucha información… quiero posicionar en
  la automatización con IA», con una portada de referencia que le gusta
  «porque es simple e impacta». De ella se toma la estructura y la
  contención, no los textos ni la marca: un solo fondo grafito, titulares en
  minúscula, secciones numeradas y una idea por bloque. La portada pasa de
  8.310 a 6.159 px en escritorio, de 11.110 a 8.241 en el móvil y de 1.040 a
  unas 640 palabras. Los cuatro trabajos se contaban tres veces (tira del
  hero, «Servicios por resultados» y casos) y ahora una: lista numerada con
  enlaces a sus piezas, y el 04 como única fila amarilla, con Tribeca Media
  y Growth4U y el enlace a la página de agencias. Las cifras de los casos
  suben al hero como panel de pruebas (8 min, 17 de 50, 0 y 26 %, cada una
  con su cliente y su caso); el 64 % de Tribeca ya no está en la portada,
  que era una duda abierta. Fuera: el carrusel de herramientas, las tarjetas
  de casos, el carrusel de testimonios (quedan dos fijos) y la franja de
  Ávila (queda el enlace junto al fundador). El hero cambia el campo de
  email por dos botones; el campo sigue en el cierre. SEO: título «Agencia
  de automatización con IA para empresas» (antes «… en Ávila», que tiene su
  página), H1 «Automatización con IA para empresas. Nosotros hacemos el
  trabajo.», dos preguntas nuevas arriba («¿Qué es la automatización con
  IA?» y «¿Qué se puede automatizar con IA en una empresa?», las que salen
  en «Otras preguntas» de Google) y, en inglés, la de qué hace una agencia,
  que faltaba. Las preguntas visibles pasan a cinco y en este orden: qué es,
  qué se puede automatizar, qué hace una agencia, cuánto cuesta y cuánto
  tarda. Textos en src/lib/portada.ts; de home.ts se quitan los de las
  secciones sustituidas.
- **Páginas de agencias y de industria rehechas (16-dic)**. Ramiro: «haz la
  página de agencias y la de industria». Se rehacen en sus mismas
  direcciones, /soluciones/agencias-de-marketing y
  /soluciones/industria-logistica, para no competir con las que ya estaban
  indexadas (138 y 40 impresiones en 28 días, posición 70-80: no había nada
  que perder). Agencias pasa de «automatizamos tu agencia» a «el equipo de
  IA de tu agencia»: auditar, construir y operar, con tres cifras de casos
  (64 % y 0 de Tribeca Media, 94 pruebas de Growth4U), un ejemplo de coste
  de IA por cliente con datos inventados y marcados, y la auditoría de
  2 semanas desde 2.000 € como entrada cuando ya hay agentes. Industria pasa
  de «automatización con IA» a «software de operaciones y ERP a medida»: la
  aplicación que sustituye a la hoja, módulos de gestión propios, discovery
  de pago como entrada y la trayectoria de planta como origen del método.
  Nissan, sin cifras; Michelin, con el 6 % que ya estaba publicado; y se
  dice que no hay caso de cliente industrial. La plantilla de sector gana
  tres bloques opcionales (`proofs`, `ways`, `background` en sectores.ts),
  que también salen en la versión `.md`. El caso de Tribeca enlaza ahora a
  la página de agencias, y esta enseña las tres ofertas de responsable de
  IA además de la de outbound. No hay cifras nuevas: todas salen de
  casos.ts, ofertas.ts y trayectoria.ts.

- **«Ofertas» fuera del pie (16-dic)**. Ramiro: «quita también el enlace de
  ofertas del pie». Quitado en español e inglés. /ofertas sigue viva y en el
  sitemap, pero ya no tiene ningún enlace en el menú ni en el pie: se llega
  desde las fichas de servicio y de sector, las calculadoras, la página de
  Ávila, el blog y llms.txt. No volver a enlazarla desde el menú, el pie ni
  la portada.

- **Trabajo 04 destacado en la portada y pruebas revisadas (16-dic)**.
  Ramiro: «quiero que te vendas más en el trabajo 04 que hago en Growth4U y
  Tribeca en la home». En «Servicios por resultados», el responsable de IA
  externo deja de ser una fila más y pasa a un bloque grafito a todo el
  ancho: para quién es, una cifra por cada promesa del titular (0 cambios sin
  visto bueno y 64 % de llamadas al modelo más caro, de Tribeca Media; 4
  piezas de su plataforma de agentes, de Growth4U) y botón a la consultoría.
  Todas las cifras estaban ya en la ficha de su caso. La entradilla del hero
  suma «si ya tienes IA en marcha, nos hacemos cargo de ella». Pruebas: la
  del trabajo 03 se cuenta como papeleo (17 de 50 oportunidades entraron
  solas en el CRM, sin que nadie las tecleara); **no se cruzaron las del 02 y
  el 03**, como se propuso al principio, porque el clasificador de correo
  está en Operaciones y el generador de propuestas en Seguimiento, y cruzarlas
  descuadraba /servicios y /ofertas. La tarjeta de Growth4U abre con el 26 %
  de contactos con móvil (antes, 9 %) en vez de los 86 s del vídeo. Coherencia:
  «casi 1.000 tests» se atribuye a la plataforma de Tribeca y lo de Rianex
  son 135 (bloque de control de /casos-de-exito y cinco artículos, ES y EN);
  /sobre-mi dice agencia que opera cada mes, no «mi estudio»; la pregunta de
  precio de /diagnostico cuenta implantación a precio cerrado, cuota y
  discovery en los proyectos a medida; PRODUCT.md y DESIGN.md describen la web
  del 16-dic (decían que no se vende software y que los precios van en la
  portada).

- **Portada pulida, «Ofertas» fuera del menú y buscador en el blog (16-dic)**.
  Ramiro: «me gusta la home ahora aunque quiero que la mejores más, las
  ofertas no me convence que aparezca, pon un buscador en blog». Portada: el
  final del titular («el trabajo.») en amarillo; en «Servicios por
  resultados» el nombre de cada trabajo va en etiqueta negra; «Cómo
  trabajamos» pasa de un párrafo y tres puntos por paso a número grande y una
  frase, apilado en el móvil (antes, carrusel que cortaba las tarjetas), con
  tres guías enlazadas debajo; los casos abren con la cifra y pierden el
  párrafo. Menú: sin «Ofertas» en español ni en inglés; /ofertas sigue viva,
  en el sitemap y enlazada desde el pie, las fichas y el blog. El enlace del pie se quitó
  después, el mismo día (entrada de arriba). Blog:
  buscador en /blog y /en/blog que filtra en el navegador por título,
  descripción y etiquetas, sin acentos ni mayúsculas y con varias palabras a
  la vez; no cambia el HTML que ve Google (los 50 artículos siguen saliendo
  enlazados en el servidor).

- **Cobro 50/50 y promesa de salida, confirmados por Ramiro (16-dic)**. La
  implantación se cobra mitad al empezar y mitad a la entrega, y si el
  cliente deja el servicio se lleva el sistema documentado. Las dos cosas ya
  estaban publicadas desde el PR #141; no hay que cambiar textos. Del
  modelo Service as Software solo queda pendiente el «desde» de cada
  trabajo.

- **Portada más impactante y con menos bloques, /servicios compacta, Nosotros sin
  trayectoria (16-dic)**. Ramiro: «quita lo de dónde viene el método en
  nosotros; mejora la página de servicios (hay mucha info); la home tiene
  mucha info, quiero algo más bestia visualmente» y después «más simple,
  con una idea clara y que se vean los servicios/resultados». Portada: hero
  grafito con una sola idea en el titular gigante y, en la misma pantalla,
  los cuatro resultados (fuera el tablero animado y la banda de cifras, que
  ahora van en cada resultado), «Servicios por resultados» en franja
  amarilla con letra grande y la cifra de cada caso, preguntas frecuentes
  con seis visibles y el resto plegado, y fuera de la home las ofertas,
  «Para quién» (Audience), las guías y el bloque largo de Ávila. Ese bloque pasa entero a
  `/consultoria-ia-avila` (solo ES, con su FAQPage; en sitemap, SOLO_ES y
  pie), y la home deja una franja que lo enlaza. El menú cambia «Para quién»
  por «Sectores» (/soluciones). /servicios: cabecera negra por resultado y
  fichas como tarjetas compactas (título y una línea); el problema, para
  quién y entregables quedan en cada ficha. /sobre-mi sin «De dónde viene el
  método» (Nissan, UCAV, Michelin; `trayectoria.ts` se queda sin usar en la
  web). Medir en enero si la home baja en «consultoría IA Ávila».

- **Servicios por resultados (16-dic)**. Ramiro: «orienta la web más a
  servicios como resultados y que se vea muy visible». Cada trabajo de
  `servicios.groups` lleva `result` (el titular) y `proof` (cifra de un caso
  propio publicado: HC con G4U 24/7, EB 8 min, EB 17 de 50, Tribeca 0). En
  la portada la sección pasa a «Servicios por resultados», va justo debajo
  del hero (antes de «cómo trabajamos») y cada tarjeta se titula con el
  resultado y una banda negra con la cifra. /servicios enseña resultado y
  caso en cada trabajo, y cada ficha de servicio dice de qué resultado es
  pieza. llms.txt igual.

- **Cuotas de operación validadas (16-dic)**. Ramiro validó la propuesta:
  clínicas e inmobiliarias 390 €/mes (antes 150), clasificador de correo
  450 €/mes (antes 150); el resto igual. Cambiado en `ofertas.ts`, la
  calculadora de ausencias (valor por defecto 390), las FAQ de
  `servicios.ts` y `sectores.ts` y los artículos ES/EN que citaban 150 €.
  «Cuota desde 150 €» pasa a «desde 190 €» (radar, la más baja).
  Recalculado: escenario A de «Cuánto cuesta» 7.180 € el primer año
  (2.500 + 390 × 12); en «Reducir no-shows» el ejemplo de la calculadora
  pasa de ~8 a ~28 meses de payback y el texto lo dice. La calculadora de
  ROI sigue con 150 €/mes de ejemplo genérico (no es una oferta).

- **La web entera en cuatro trabajos (16-dic)**. Decisión de Ramiro: «los
  cuatro trabajos sí, cámaras fuera de portada, precio en consultoría».
  `servicios.groups` de `content.ts` pasa de cuatro líneas de catálogo a
  cuatro trabajos (ids `atender`, `seguimiento`, `operaciones`,
  `responsable`) con qué hacemos, qué medimos cada mes y las fichas como
  piezas, más un grupo `extra` (cámaras, formación, Kit IA) que solo sale en
  /servicios y en el pie. La portada (`Services.tsx`) enseña los cuatro
  trabajos y «Para empezar» (mapa gratis, auditoría, medición, calculadora)
  en vez de «Servicios complementarios»; sin chips de cámaras en «Y
  también» ni en industria. `ofertas.ts`: `LineaId` son los mismos cuatro
  trabajos y cada uno tiene una oferta `destacada` (clínicas, outbound
  LinkedIn, clasificador de correo, auditoría de agentes); en /ofertas las
  demás van plegadas en `<details>` con su ancla (un script las abre si se
  llega por `#slug`) y la portada enseña las cuatro destacadas. También
  llms.txt (servicios agrupados por trabajo), metadatos de /servicios y el
  prompt del chat. Ninguna URL cambia.

- **Artículo «Service as Software: qué es y qué cambia cuando lo compra una
  pyme» (16-dic)**, `/blog/service-as-software-que-es`, ES y EN. Es el
  artículo del blog que quedaba pendiente del PR #141: sale del resumen del
  pódcast de Greg Isenberg con Nick (Orgo) y del ensayo de Foundation Capital
  (2024), y apunta a quien compra, no a quien quiere montar una agencia (eso
  ya lo cubre `/blog/como-crear-una-agencia-de-ia`). Cuenta el modelo de
  implantación 50/50 + operación gestionada con los rangos ya publicados, sin
  las cuotas nuevas que están por validar. Cita el caso de Eventos Barcelona
  (8 pasos, la IA decide en 2).

- **Web orientada a Service as Software (16-dic)**. Portada (titular «nosotros
  hacemos el trabajo», tres pasos: consultoría gratuita, implantación y
  operación gestionada), FAQ nueva sobre vender el trabajo hecho, tabla de
  inversión con «Operación gestionada» en vez de «Retainer», bloque de
  operación en las fichas, /ofertas con «Implantación» y «Operación mensual»
  y un entregable de operación en las ofertas con cuota, la oferta de
  clínicas renombrada a «Captación de pacientes por WhatsApp para clínicas»
  (el slug no cambia), metadatos, schema, llms.txt y prompt del chat; ES y
  EN. Fichas de sector, landings y blog quedan para otro PR.
- **Service as Software en sectores, landings y blog (16-dic)**. Fichas de
  /soluciones: el resumen de cada sector dice que lo operamos después y qué
  se informa cada mes, y un bloque común «Y después, lo operamos nosotros»
  junto al plazo (ES y EN). Landings /l/: el bloque «Cómo trabajamos» pasa a
  consultoría, implantación y operación gestionada (sin operación en Kit IA y
  formación) y los titulares de WhatsApp, procesos, asesoramiento y nichos
  lo mencionan. Blog: «cuánto cuesta automatizar» reescrito con la operación
  gestionada en lugar del retainer, «reporting de agencias» y «proyectos a
  medida» igual, la comparativa agencia/freelance/interno y «cómo crear una
  agencia de IA» con un párrafo sobre service as software, y el precio de
  las ofertas rotulado como implantación más operación en todos los
  artículos (ES y EN, con `updated`).

- **Cámaras con IA: fuera la promesa de «no hay que comprar equipos» (15-dic)**.
  Al montar un prototipo para el primer lead (un restaurante) se vio que el
  análisis necesita un ordenador dedicado en el local: el del TPV no sirve y
  el grabador no ejecuta modelos. Ficha /servicios/control-con-camaras-ia
  (pasos, precio y tres FAQ, ES y EN), landings /l/control-con-camaras-ia y
  /l/camaras-ia-*, los dos artículos de cámaras (ES y EN, `updated` 15-dic),
  el prompt del chat y PRODUCT.md dicen ahora que el pequeño ordenador va
  incluido en la instalación (o un servidor del cliente si da la talla).
  LASTMOD de servicios al 15-dic. Sigue pendiente de decidir: la web dice
  que no hay «control individual de empleados», pero la espera hasta que se
  atiende una mesa mide al equipo (art. 89 LOPDGDD).

- **Página /aviso-legal (14-dic)**. Datos del titular según el art. 10 de
  la LSSI (nombre, NIF, domicilio, correo, teléfono de empresa, actividad,
  sin registro mercantil por ser autónomo), en ES y EN, enlazada en el pie
  y en el de las landings, y en el sitemap. La dirección de /privacidad
  pasa a Calle Doctor Jesús Galán, 69, 05003 Ávila (la de Europages y
  Sortlist); versión de la política 2026-12. Motivo: Europages rechazó la
  ficha por no poder verificar los datos de la empresa.

- **Sortlist y Clutch al día con la web (14-dic)**. Cierra la tarea del
  13-dic. Se entró con el navegador automatizado (perfil por defecto del MCP
  de Playwright, no `~/.playwright-profile`); Ramiro escribió las
  contraseñas. **Sortlist**: eslogan y descripción nuevos en español (sin la
  IA de Sortlist) y su traducción en la pestaña inglesa; quedan tres
  servicios, Inteligencia Artificial 1.500 €, Growth Marketing 2.500 € y
  Desarrollo de Software 5.000 €, sin Email Marketing ni Creación de Sitios
  Web; teléfono de empresa; sede Calle Doctor Jesús Galán, 69, Ávila (Sortlist
  no admite solo la ciudad). El trabajo de EB queda en «proposals in 8
  minutes», sin el −85 % ni la frase de la conversión, que no tenía fuente.
  **Clutch**: web www.rianex.es (antes Rianex.vercel.app), correo de ventas
  hola@, teléfono de empresa, sede con número, tagline y descripción en
  inglés, mínimo $1,000+ (antes $5,000+), servicios AI Development 40, AI
  Agents 20, CRM 20, Custom Software 10 y AI Consulting 10 (fuera SEO, diseño
  y desarrollo web, IT Strategy, Business Consulting y Generative AI),
  sectores publicidad 50, eventos 25, salud 15 e inmobiliario 10, y clientes
  Small Business 100. Los idiomas no se pueden elegir en el plan gratuito.
  Comprobado en las fichas públicas.

- **Nombre del cliente en el título de cifras de los casos (14-dic, PR
  #137)**. El bloque de cifras mostraba «¿Qué cambió en {c}?» en todos los
  casos, en español y en inglés. Lo vio Clutch al leer el caso de EB.

- **Página /ayuda-digitalizacion-castilla-y-leon (14-dic, PR #136)**. Idea 1
  del radar del 14-dic (estilo XRAY.Tech). Solo en español, indexable, sin
  hreflang a /en. Tramos, las tres fechas, quién puede pedirla, qué cubre,
  la oferta de 2 semanas y FAQ con JSON-LD. Datos del extracto del BOCYL
  (28-10-2026, BDNS 937837) y la Orden EYH/575/2026. Enlazada desde la
  oferta en /ofertas, el sitemap y llms.txt.

- **Artículo de ejemplos reordenado por sector (14-dic, PR #135)**. Brief
  del radar del 14-dic. /blog/ejemplos-automatizacion-procesos-con-ia (ES y
  EN) pasa de departamentos a sectores: agencias, clínicas, inmobiliarias,
  gestorías, talleres, industria y dos comunes. Cada ejemplo enlaza a su
  oferta (/ofertas#slug) o a su página de sector, con tabla de precios y
  plazos sacada de las fichas y sin cifras de ahorro (remite a la
  calculadora de ROI). Quitado «pyme» del título. Medir en enero
  «ejemplos de automatización de procesos» (45 impresiones, posición 15,8
  antes del cambio).

- **Versión inglesa de seis artículos del 13-dic (14-dic)**. Instantly vs
  Smartlead, leads de Idealista, WhatsApp con n8n, precio de auditoría IA,
  reporting para agencias y cuánto cuesta automatizar en una pyme ya tienen
  su fichero en `src/content/blog-en`, con enlaces internos a `/en`, las
  mismas fuentes y la sección `## Frequently asked questions`; su
  `/en/blog/<slug>` deja de redirigir al original. Traducción fiel, sin
  cifras ni afirmaciones nuevas.

- **Ejemplo en /soluciones/inmobiliarias (14-dic, PR #132)**. Un aviso de
  Idealista un sábado a las 21:37, las tres preguntas (presupuesto, hipoteca
  y si tiene que vender), la visita elegida y lo que encuentra el comercial
  el lunes. Marcado como ejemplo, igual que agencias y clínicas.

- **Ejemplo con números en las soluciones y cierres por sector en el blog
  (14-dic, PR #131)**. Ideas 2 y 3 del radar del 14-dic. Agencias muestra un
  informe de noviembre de ejemplo (tabla Meta/Google y el comentario que
  redacta la IA); clínicas, la conversación de un paciente nuevo de 22:14 a
  las 9:00 del día siguiente. Los dos dicen que son datos de ejemplo. Los
  cuatro artículos de sector (recepción y no-shows de clínica, reporting de
  agencia y leads de Idealista) cierran con «¿Lo adaptamos a tu…?» y lo que
  dibujamos en la consultoría para ese sector.

- **Oferta temporal «Primer CRM con la ayuda del ICE» en /ofertas (14-dic,
  PR #130)**. Radar del 14-dic. Datos comprobados en el extracto y las bases
  del BOCYL: primeras herramientas digitales, microempresas de Castilla y
  León, 1.800 € desde 2.500 € de gasto, pagado en 2026, orden de llegada y
  actividades excluidas.

- 2026-12-14 · Casos al día con lo que se hace en EB y Growth4U. **EB**:
  211 casos de prueba en el clasificador (antes 155, también en /ofertas), la
  regla de diciembre que deja la venta en frío fuera de Clientes probada
  contra 51 correos reales, el paso solo a ventas de quien pide presupuesto
  en LinkedIn y el origen del lead deducido sin UTM. **Growth4U**: el caso, la
  tarjeta, /servicios/desarrollo-software-a-medida, el bot y llms.txt suman
  las piezas de su plataforma de agentes de IA (MCP con el CRM, cobro de APIs
  con saldo, biblioteca de documentos, vídeo que encarga un agente), sin
  nombres internos, sin sus clientes y diciendo que se hizo con su equipo
  técnico. LASTMOD de casos, servicios y ofertas al 14-dic.

- 2026-12-13 · Fin de semana de posicionamiento, con otro asistente; sin
  gasto. Cada PR con preview y OK de Ramiro antes del merge. **PR #124**:
  home ES/EN ordenada en los dos pilares (automatización operativa y
  comercial con IA), ofertas cerradas con precio y plazo, bloque «Quién
  está detrás» con Ramiro, prueba visual de vuelta en móvil y arreglos de
  accesibilidad; sin tocar URLs ni SEO. **PR #125** (fase 2): precio y FAQ
  de coste en las páginas de sector (clínicas e inmobiliarias, 2.500 € +
  150 €/mes), tablas citables de ofertas y casos, schema, `llms.txt`
  reenfocado en los pilares, Clutch en `sameAs`, calculadora de ROI ES/EN
  (`/herramientas/calculadora-roi-automatizacion`) y enlaces internos a
  las búsquedas cerca del top 10 sin tocar títulos; no se hizo página de
  asesorías por no haber caso ni oferta. **PR #126**: comparativa
  Instantly vs Smartlead con precios oficiales del 13-dic y marco
  RGPD/LSSI; respuesta automática a leads de Idealista conectada con la
  oferta de inmobiliarias; calculadora de ausencias en clínica ES/EN
  (`/herramientas/calculadora-ausencias-clinica`) con la guía
  `/blog/reducir-no-shows-clinica`. **PR #127**: la ficha inglesa de
  implementación de CRM pasa a «GoHighLevel implementation in Spain
  (HubSpot too)» con enlaces desde artículos ingleses que ya posicionan;
  tutorial de WhatsApp con n8n (API oficial frente a atajos por QR,
  ventana de 24 horas, plantillas, RGPD); sección «Consultoría de IA en
  Ávila» en la home, sin URL nueva; y fuera de toda la web lo de que
  responder en 24 horas no cuesta nada en Meta. **PR #128**: precio de
  auditoría IA (discovery desde 1.500 € + IVA, auditoría de agentes desde
  2.000 €), plantilla de presupuesto para eventos sin registro
  (`/herramientas/plantilla-presupuesto-eventos`), reporting automático
  para agencias (sin oferta ni caso, y lo dice) y cuánto cuesta
  automatizar en una pyme el primer año. Las diez búsquedas salen de unas
  73 comprobadas en Google el 13-dic. Informes y paquete de Sortlist y
  Clutch de ese trabajo: fuera del repo.

- 2026-12-11 · Páginas cerca del top 10 según Search Console. **WhatsApp
  para ventas** (ES y EN): reescrito con respuesta corta, los seis flujos que
  se automatizan, API o aplicación, normas de Meta (ventana de 24 horas,
  plantillas, consentimiento, IA de propósito general prohibida desde el
  15-ene-2026, AI Act), qué medir, cuánto cuesta (el precio cerrado de
  clínicas e inmobiliarias ya publicado) y dos FAQ nuevas; seoTitle «WhatsApp
  sales automation: a practical guide». **Proyectos de IA a medida** (ES y
  EN): de cinco a siete ejemplos (asistente sobre documentos internos y
  control con cámaras), sinónimos «desarrollo / solución de IA a medida» en
  la respuesta corta, description nueva y fuera dos contrastes. **Propuestas
  comerciales** (ES): sección «Qué es una propuesta comercial», ejemplo de
  estructura, dos FAQ nuevas y seoTitle «Propuestas comerciales: qué incluir
  y cómo automatizarlas»; la versión inglesa, que se había quedado atrás el
  25-nov, ya está al día.
- 2026-12-10 · Keywords del informe de Sigma (Semrush) cruzadas con Search
  Console. «Ejemplos de automatización de procesos»: el artículo pasa de 15
  a 20 ejemplos (recursos humanos, compras y logística), definición en la
  respuesta corta, FAQ «¿Qué ejemplos de automatización de procesos hay en
  una empresa?» y enlaces internos con la keyword desde el pilar,
  herramientas, medir e implementación (antes decían «quince ejemplos»).
  Implementación: `seoTitle` «Implantar IA en empresas: guía de
  implementación en 5 pasos» (la consulta con más impresiones es «implantar
  ia en empresa»). Licitaciones: `seoTitle` «Generador de propuestas para
  licitaciones con IA». GoHighLevel: `seoTitle` «Qué es GoHighLevel: guía en
  español y cuándo compensa», secciones «GoHighLevel en español» y «Cuánto
  cuesta» con dos FAQ, y nota de nombres (HighLevel, Go HighLevel, GHL).
  Artículo nuevo «Cómo crear una agencia de IA», enlazado desde la
  comparativa de agencia/freelance y la página de agencias de marketing.
  Todo con versión inglesa (PR #120).

- 2026-12-09 · La consultoría gratuita promete un entregable (idea de
  LeftClick, radar del 8-dic): /diagnostico pasa a «El mapa de un proceso
  en 30 minutos», con un paso nuevo «El mapa» y la FAQ «¿Qué me llevo si no
  trabajamos juntos?». Botones «Pide el mapa de tu proceso» / «Get your
  process map» y, en menú, pie y cabecera de las landings, «Mapa gratis de
  tu proceso» / «Free process map». Title y description de /diagnostico,
  llms.txt y el prompt del chat de precualificación al día. Las menciones a
  «la consultoría gratuita» dentro de fichas, FAQ y artículos se quedan:
  la etiqueta de /diagnostico sigue siendo «Consultoría gratuita» (PR #119).

- 2026-12-09 · Dos ofertas cerradas nuevas en `/ofertas` para los sectores
  que está contactando la prospección (radar del 8-dic): «Recepción por
  WhatsApp para clínicas» (línea de automatización) y «Respuesta en minutos a
  los leads de portales inmobiliarios» (captación), las dos primeras de su
  línea, con versión en inglés, `.md`, JSON-LD y su pregunta de precio. De
  ocho a diez en la página, la portada, la meta description y `llms.txt`;
  FAQ de coste de inmobiliarias y del agente de WhatsApp con el precio
  cerrado. LASTMOD de home, ofertas, servicios y soluciones al 9-dic
  (PR #118).

- 2026-12-08 · Repaso de Bing Webmaster (pendiente desde el 1-dic por la
  sesión caducada): 62 URLs indexadas (22 el 11-nov), 1 excluida y 0
  errores; 20 impresiones y 0 clics del 7-oct al 6-dic (sobre todo «qué es un
  GTM engineer», en posición 3-8, y «rianex», en la 4); 0 citas en Copilot;
  1 enlace externo (elreferente.es).

- 2026-12-08 · Radar del 7-dic (cifras comprobadas en fuente primaria:
  blog de n8n, lista oficial de cambios de la 3.0, docs de self-healing,
  anuncio y ayuda de OpenAI, coldiq.com). n8n 3 reescrito como «ya es
  estable» (3.4.1 publicada el 26-nov, por defecto desde el 1-dic; cómo
  fijar la 2.x con Docker y Watchtower; tabla «¿me afecta?»; nodos
  retirados que añadió la estable, AI Transform incluido; qué hacer si se
  actualizó sola; self-healing). Errores del radar corregidos: el fin de
  soporte de la 1.x es el 31-ene-2027 (n8n lo retrasó un mes), el
  self-healing llegó con la 2.49.5 (no con la 3) y está también en
  Registered Community. Clay/Treg/ColdIQ: ColdIQ pasa de agencia a
  plataforma de datos (Pro 99 $, Scale 547 $, Enterprise 1.999 $; MCP con
  OAuth; agencia como opción) y FAQ nueva «¿qué diferencia hay entre
  ColdIQ y Clay?». Artículo nuevo `dots-chatgpt-agentes-empresa` (Plus en
  el EEE según el anuncio; la nota de versiones solo nombra el EEE para
  Pro; OpenAI no dice dónde guarda los datos de los dots), enlazado desde
  el Kit IA. Menciones de n8n 3 y ColdIQ al día en n8n vs Make vs Zapier y
  prospección B2B. Cierra «actualizar el artículo de n8n 3.0 cuando salga
  la estable».

- 2026-12-03 · Páginas pendientes del informe de indexación (datos del
  27-nov):
  - Las 7 páginas en inglés cuya indexación se pidió el 1-dic y los 3
    comparativos en castellano (agencia vs freelance, GoHighLevel vs
    HubSpot y Vapi vs Retell) ya están en Google (inspección en vivo).
    Cierra el punto de comprobarlas hacia el 8-dic. También lo están las 12
    URLs publicadas desde el 24-nov (artículos de Gmail y Drive, IA
    selectiva y cámaras, y las fichas de IA selectiva, cámaras y software a
    medida, en los dos idiomas).
  - Por qué tardaban: en la home en inglés las tarjetas de eventos,
    inmobiliarias y negocios con cita llevaban al caso de Eventos
    Barcelona, al servicio de CRM y al agente de WhatsApp (se escribieron
    antes que las fichas de sector en inglés), y «ver testimonios» llevaba
    a `/testimonios` en castellano. Ahora van a `/en/soluciones/eventos`,
    `/en/soluciones/inmobiliarias`, `/en/soluciones/negocios-con-cita` y
    `/en/testimonios`. Antes `/en/testimonios` solo la enlazaba el selector
    de idioma, y las dos fichas de sector solo `/en/soluciones`.
  - Testimonios en el pie, en castellano e inglés: `/testimonios` tenía 3
    enlaces internos y `/en/testimonios` 1; ahora salen en todas las páginas.
  - `LASTMOD.home` al 3-dic.
  - Lo demás sin indexar es lo esperado: imágenes `/og` y versiones `.md`
    (llevan la canónica en la cabecera `Link`), las 3 landings
    `/l/camaras-ia-*` con noindex a propósito y las redirecciones.

- 2026-12-03 · Revisión completa de la web (rastreo de las 162 URLs,
  Lighthouse móvil en 20 páginas, capturas en móvil y escritorio):
  - El selector de idioma de la home apuntaba a `/en/index` (404): al
    regenerar la portada, `usePathname` devuelve `/index`. Causaba además un
    error de hidratación en la home: por lo mismo el pie pintaba en el
    servidor un bloque de consultoría que la home no lleva. Normalizado en
    el hook `usePath` (`src/components/use-path.ts`), que usan todos los
    componentes públicos en vez de `usePathname`.
  - El titular de todas las páginas con `PageShell` (servicios, sectores,
    casos, ofertas, diagnóstico, blog, sobre mí…, unas 80 URLs) se servía con
    `opacity:0` hasta hidratar. Ahora sale visible, igual que el bloque «En
    resumen» de las fichas y las dos primeras tarjetas del blog. En local,
    el LCP de /diagnostico, /servicios, /blog y las fichas baja de 4,4–4,9 s
    a 0,8–0,9 s.
  - Enlaces y numeración de los artículos en amarillo sobre fondo claro
    (contraste 1,37:1): ahora ámbar oscuro y subrayados.
  - Botón «Pide tu consultoría gratuita» bajo el titular de las fichas de
    servicio, sector y caso y de /servicios y /soluciones, y junto al
    precio en las de servicio: antes no había ninguno hasta el pie.
  - Accesibilidad: tablas con primera columna como cabecera de fila, campo
    de foto de /testimonios con nombre, etiqueta del selector de idioma que
    incluye el texto visible y «Abrir menú» traducido en inglés.
  - Sin tocar porque estaba bien: enlaces internos (ninguno roto más),
    títulos, descripciones, canónicas, H1, datos estructurados, imágenes
    (los pósters de vídeo ya están optimizados) y cabeceras de seguridad.
    Los 18 enlaces externos con error son bloqueos a robots, no enlaces
    rotos.

- 2026-12-01 · Repaso de Search Console (28 días): 4.490 impresiones, 10
  clics, posición 64,3; 154 páginas indexadas (88 el 25-nov, la subida es
  la versión en inglés). Revisiones cerradas:
  - Canibalización del pilar: «automatización de procesos con ia» (753
    impresiones, posición 81,4) ya solo la sacan el pilar (posición 80 en 7
    días) y la ficha del servicio; ejemplos y herramientas dejaron de
    competir. La posición no sube: el freno son los enlaces externos.
  - GTM Engineering: sin canibalización, solo sale el artículo de
    definición (3 impresiones). No se toca el título del otro.
  - Kit IA, formación y asesoramiento: indexadas, con 22, 47 y 38
    impresiones (kit IA en posición 24,5).
  - Outbound en LinkedIn y cold calling: en Google, también en inglés.
  - Sin indexar (37): 21 rastreadas son imágenes `/og/...` y versiones
    `.md` (esperado, subirá con las `.md` de las fichas), 3 `noindex` de
    `/l/camaras-ia-*`, 3 redirecciones y 10 descubiertas, de las que 7
    seguían fuera: indexación pedida y aceptada.

- 2026-12-01 · Web más corta en móvil, segunda tanda. A 390 px de ancho la
  home pasa de 15.215 a 11.756 px (−23 %), /servicios de 18.621 a 10.793
  (−42 %) y /ofertas de 16.129 a 14.773. En móvil se quitan el tablero de
  procesos del hero, la descripción de cada grupo de servicios, la tarjeta
  de sectores dentro de servicios (sus enlaces ya están en «Y también»),
  «Quién nos llama», el bloque de empresas (la banda de casos va justo
  debajo con las mismas tres), las guías a partir de la cuarta y la lista
  de 18 servicios del pie (queda «Ver los 18 servicios»); en /servicios
  cada ficha deja solo el problema. Todo sigue en el HTML, solo se oculta
  por debajo de 640 px. En /ofertas el precio va primero y plazo y cuota en
  dos columnas. Escritorio queda igual al píxel (home, /servicios y
  /ofertas medidas a 1.280 px contra main).

- 2026-12-01 · Markdown para asistentes también en las fichas: los 18
  servicios, los 7 sectores, los 4 casos y /ofertas, en castellano y en
  inglés (60 URLs), con solo añadir `.md` (`/servicios/<slug>.md`,
  `/ofertas.md`, `/en/...`). Sale de los mismos datos que la página
  (`src/lib/fichas-md.ts`, ruta `src/app/md/[lang]/fichas`), lleva la
  canónica HTML en la cabecera `Link` y cada página lo anuncia con
  `<link rel="alternate" type="text/markdown">`. `llms.txt` lo explica.

- 2026-11-30 · Home más corta en móvil: de 24.775 px a unos 16.000 px a
  390 px de ancho (−35 %). Por debajo de 640 px las tarjetas de qué hacemos,
  servicios, sectores, perfiles, empresas y casos se deslizan de lado en vez
  de apilarse (`src/components/rail.ts`); los servicios complementarios solo
  enseñan título y enlace, y las preguntas frecuentes van algo más
  compactas. Todo el texto sigue en el HTML. Tablet y escritorio miden lo
  mismo que antes, sección por sección.
- 2026-11-30 · Radar del 30-nov. Artículo nuevo «Agentes de IA en Gmail y
  Drive: qué cambia el 1 de febrero de 2027» (ES y EN), con las cifras
  comprobadas en las páginas de Google (cuotas, precios por 1.000
  operaciones y anexo de herramientas de IA). El radar decía que el MCP de
  Gmail no puede enviar correos; la tabla de cuotas de Google lista
  `send_message`, `reply` y `forward`, así que el artículo dice lo que
  dice Google. «Por dónde empezar» suma el estudio de Anthropic con 58
  empresas (80 de 100 herramientas automatizaban trabajo manual) y una FAQ;
  «aprobación humana» suma la *elicitation* de MCP y el caso del MCP de
  Notion. FAQ de Google Workspace en /servicios/automatizacion-procesos-ia
  y una línea en /servicios/integracion-gohighlevel-hubspot; pasos de
  formación empezando por dirección. Enlaces internos desde integrar
  GoHighLevel y herramientas. `LASTMOD.servicios` al 30-nov.
- 2026-11-26 · Aviso de cookies otra vez pequeño y sin bloquear, a
  petición de Ramiro: tarjeta de 22rem abajo a la derecha en escritorio (a la izquierda tapaba el email del hero) y
  barra de ~136 px abajo en móvil, sin fondo oscuro, sin bloquear el scroll
  y sin robar el foco. Rechazar sigue al mismo tamaño que Aceptar. Mientras
  no se elige, Analytics sigue denegado y el chat no carga. Deshace el modal
  del 24-nov: vigilar en GA4 si bajan las sesiones medidas.

- 2026-11-26 · Repaso GEO de las 160 URLs del sitemap (respuesta directa,
  preguntas en los H2, FAQ, fechas, autor, fuentes externas, cifras). El blog
  ya cumplía; las páginas comerciales no tenían fecha ni fuentes. Cambios:
  (1) línea «Actualizado el … por Ramiro Pérez Rodero» y `WebPage` con
  `dateModified` en servicios, sectores, casos y /ofertas, con la fecha de
  `src/lib/lastmod.ts`, que ahora comparten el sitemap, el JSON-LD y la
  página; (2) bloque «Fuentes» y `citation` en las nueve fichas que citan
  normas (cold calling, email marketing, outbound B2B y LinkedIn, agente de
  WhatsApp, cámaras, formación, clínicas y negocios con cita), con el ancla
  del artículo en el BOE, comprobadas el 26-nov (`src/lib/fuentes.ts`); sin
  fuentes de adorno en el resto; (3) títulos de sección en forma de pregunta
  en servicios, sectores y casos («¿Cuánto cuesta?», «¿Qué problema tenía
  Eventos Barcelona?»); (4) /ofertas con una pregunta de precio y plazo por
  oferta y su `FAQPage`, sacada de los mismos datos de las tarjetas;
  (5) arreglos: el `dateModified` de los casos seguía en el 3-oct y el
  lastmod de /sobre-mi en el 1-nov aunque se cambiaron el 25-nov.

- 2026-11-25 · Repaso con claude-seo de las 160 URLs del sitemap tras el
  reposicionamiento. Las tres descripciones nuevas de casos en castellano
  (Eventos Barcelona, Growth4U, Tribeca Media) pasaban de 160 caracteres y
  quedan en 155–158 sin cambiar lo que dicen. Las seis páginas nuevas
  (`/ofertas`, desarrollo de software y la de industria, ES y EN) salen
  limpias: título y descripción en rango, una H1, canónica, hreflang y
  JSON-LD válido. El redirect de `desarrollo-ia-a-medida` da 308. Queda lo
  de siempre: `/testimonios` corta y el aviso Low de `wide-dom-node`.

- 2026-11-25 · **Reposicionamiento con lo que Rianex hace de verdad**
  (inventario de las carpetas de EB, Tribeca, Growth4U, herramientas propias
  y LinkedIn, en `~/Documents/rianex web/inventario-2026-11-25/`). Cuatro
  líneas de trabajo (automatización, captación y go-to-market, software e IA
  a medida, auditoría y consultoría de IA) en la home, `/servicios`,
  `llms.txt` y el JSON-LD. Página nueva **`/ofertas`** con ocho ofertas
  cerradas y precio publicado (OfferCatalog). Servicio nuevo
  **`/servicios/desarrollo-software-a-medida`** (el antiguo
  `desarrollo-ia-a-medida` redirige ahí). Sector nuevo
  **`/soluciones/industria-logistica`**, también en la home. **Casos
  reescritos** con lo que dicen los documentos; fuera el −32 % de Hospital
  Capilar y el −85 % de Eventos Barcelona en toda la web, el blog y el chat
  (sin documento que los respalde). **`/sobre-mi`** con la trayectoria
  (Nissan, UCAV, Michelin, Busch) y Person con ocupaciones y formación. El
  mismo día, a petición de Ramiro, fuera todas las cifras de Nissan (web,
  textos de LinkedIn y base del bot): solo se nombra el puesto.

- 2026-11-25 · Séptima tanda (claude-seo, segunda parte), a petición de
  Ramiro. (1) **Títulos cortos**: campo `seoTitle` opcional en el
  frontmatter (máximo 60) para el `<title>`; el titular largo sigue en el H1,
  la tarjeta social y el JSON-LD. Puesto en los 31 artículos (18 ES y 13 EN)
  que pasaban de 60, con la búsqueda principal al principio. Con esto ninguna
  página del sitemap pasa de 60. (2) **Markdown para asistentes**: cada
  artículo se sirve también en `/blog/<slug>.md` y `/en/blog/<slug>.md`
  (`src/app/md`, rewrite `beforeFiles` en `next.config.mjs`), con la
  canónica al HTML en la cabecera `Link`, `<link rel="alternate"
  type="text/markdown">` en la página y una línea en `llms.txt`. (3)
  **robots.txt** pasa a route handler (`src/app/robots.txt/route.ts`) para
  añadir `Content-Signal: search=yes, ai-input=yes, ai-train=yes` en cada
  grupo; mismo contenido que antes más `Disallow: /md/` (la ruta interna).
  (4) **`/soluciones`** de 264 a 428 palabras: cuatro preguntas frecuentes
  con `FAQPage` (ES y EN) y enlaces que nombran el sector («Ver la solución
  para inmobiliarias») en vez de seis «Ver la solución para el sector».

- 2026-11-25 · Sexta tanda, con el plugin **claude-seo** (2.6.2):
  comprobaciones deterministas en las 154 URLs del sitemap (página a página,
  sitemap, TLS y cabeceras, acceso de agentes de IA, precarga y validador de
  JSON-LD). Ningún fallo crítico ni alto: todas con canonical propio, un H1,
  hreflang recíproco, JSON-LD válido, alt y dimensiones en las imágenes, y
  sin títulos ni descripciones duplicados. Corregido: (1) « | Rianex» solo
  cuando el title completo cabe en 60 caracteres (`withBrand` en
  `src/lib/seo.ts`; antes se añadía hasta 55 de base y salían títulos de
  64): 29 títulos dejan de cortarse en la SERP. (2) 19 meta descriptions de
  161 a 180 caracteres recortadas a 160 o menos; el esquema del blog baja el
  máximo de 165 a 160. (3) `/diagnostico` tenía 83 palabras: ahora explica
  cómo es la consultoría (formulario, llamada, chat opcional) y lleva cuatro
  preguntas frecuentes con `FAQPage`, en ES y EN, con los precios ya
  publicados y sin prometer el entregable escrito. (4) `/testimonios` enlaza
  a las reseñas de Sortlist y a los casos. (5) Los «Saber más / Learn more»
  de los servicios complementarios llevan texto propio. (6) Imágenes: el
  logo del pie bajaba la versión de 1200 px (3840 en retina) en todas las
  páginas para verse a 127 px; los logos de cabecera, casos, landings y la
  franja de clientes llevan `sizes`, y la foto del autor y los logos que se
  ven arriba ya no se cargan en diferido. (7) Títulos de los textos legales
  más descriptivos.

- 2026-11-25 · Quinta tanda, a petición de Ramiro. **Cuatro servicios
  nuevos** en ES y EN: creación de webs, email marketing, outbound en
  LinkedIn y cold calling B2B, en un grupo nuevo «Canales de captación» de
  `/servicios` y la home, sin precio ni plazo publicados, con FAQ legales
  contrastadas en el BOE (Ley 11/2022 art. 66, Circular 1/2023 de la AEPD,
  LOPDGDD arts. 19 y 23, LSSI art. 21, AI Act art. 50) y en las condiciones
  de uso de LinkedIn. Opción nueva en el formulario («Captar clientes: web,
  email, LinkedIn o llamadas»), antes de «Otro». **Fuentes locales**:
  Archivo y JetBrains Mono se sirven desde `src/fonts` (mismos ficheros que
  daba Google), así que el build ya no depende de Google Fonts. **Sortlist**:
  descripción y habilidades en Growth Marketing (LinkedIn, telemarketing,
  llamadas salientes, generación de leads B2B), Email Marketing y Creación
  de Sitios Web; Sortlist no tiene categorías propias de LinkedIn ni de
  llamadas.

- 2026-11-25 · **«Propuestas comerciales»**: `/blog/propuestas-comerciales-automaticas`
  con title y H1 «Propuestas comerciales automáticas con IA: hazlas en
  minutos», description nueva, sección de partes de la propuesta (qué genera
  la IA y qué revisa una persona), flujo paso a paso, CTA al diagnóstico a
  mitad y al final, enlace al servicio de generador de propuestas y enlaces
  contextuales desde los artículos de GTM engineering y de Clay/Treg/ColdIQ.
  Pendiente: medir posición de "propuestas comerciales" en 2-3 semanas, y
  actualizar su traducción (`src/content/blog-en/propuestas-comerciales-automaticas.mdx`),
  que se quedó con la versión anterior.
- 2026-11-25 · Cuarta tanda. **Cifra sin fuente fuera**: el «30-60% de
  fuga» (dos artículos, la página de academias, la ficha de automatización y
  la calculadora) y el «cinco a diez veces el ahorro de horas» no tenían
  fuente ni medición propia publicada; ahora se pide contar la fuga propia
  y la calculadora dice que su 30% es un valor de ejemplo. Si tienes datos
  medidos en tus proyectos, se vuelve a poner como experiencia propia.
  **Privacidad**: Anthropic añadido como encargado (el chat de
  precualificación), en ES y EN; versión de la política 2026-11 (se guarda
  con cada lead). **Caso Tribeca**: cita de Antonio (Country Manager),
  sacada de su reseña pública en Sortlist. **Sortlist**: IA como primer
  servicio. **Fuentes en los 39 artículos**: 78 citas verificadas nuevas en
  los 19 que no tenían (las mismas en inglés), de Meta, GoHighLevel,
  HubSpot, Make, Zapier, n8n, Google, OpenAI, AEPD, BOE (RGPD, LSSI, AI
  Act) e INE. Corregido lo que no se sostenía al contrastarlo: el «80%
  menos de probabilidades de convertir» (el estudio que se suele citar mide
  otra cosa), el 15-30% de ausencias en clínicas (sin fuente), Make ya no
  cobra por operación sino por créditos, Meta cobra desde octubre también
  los mensajes de servicio por encima de un volumen, y la importación por
  CSV de GoHighLevel admite una sola nota por contacto.

- 2026-11-25 · Tercera tanda. **Fuentes** verificadas en los cuatro
  artículos con más impresiones (por dónde empezar, proyectos de IA a
  medida, qué es GoHighLevel y qué es GTM Engineering), 21 enlaces en total
  y los mismos en inglés: documentación oficial de Zapier, Make, n8n,
  GoHighLevel, Meta y Anthropic, el RGPD y la LSSI en el BOE, y Clay y
  TechCrunch sobre el origen del puesto. **Dato propio**: la medición del
  vídeo de IA selectiva, con método, fecha y tabla, en el artículo (ES y
  EN). **Imagen social** propia para cada servicio, sector y caso en los dos
  idiomas (`/og/p/<idioma>/<sección>/<slug>`); y una imagen general
  por idioma (`/og/general/<idioma>`) para el resto: ninguna página usa
  ya `og.png`, que llevaba «Recupera 10 horas/semana». **Cifras clave y
  servicios usados** arriba en cada caso. Title de la ficha de cámaras
  acortado a «Control con cámaras e IA: mesas, plazas y colas» (pasaba de
  70 y casi repetía el del artículo). Indexación pedida en GSC para
  `/soluciones/inmobiliarias` y `/soluciones/negocios-con-cita`.

- 2026-11-25 · Auditoría, segunda tanda. **Inglés completo**: los 39
  artículos traducidos en `/en/blog/<slug>` (antes redirigían al
  castellano), con hreflang recíproco, imagen social propia
  (`/og/blog-en/<slug>`), JSON-LD en inglés y entrada en el sitemap;
  `/en/privacidad` y `/en/cookies`; el listado `/en/blog`, las guías de la
  home y las fichas de servicio, sector y caso enlazan a la traducción.
  **Sectores**: `/soluciones/inmobiliarias` y `/soluciones/negocios-con-cita`
  (ES y EN), y las tarjetas de la home ya enlazan a ellas. **Preguntas
  frecuentes** en los 8 artículos que no tenían (ahora los 39 llevan
  `FAQPage`); la última respuesta ya no arrastra el párrafo de cierre del
  artículo. **JSON-LD** en `/blog`, `/casos-de-exito`, `/soluciones`,
  `/diagnostico` y `/testimonios`, y el de `/en` en inglés, con
  `contactPoint` y `WebSite` enlazado a la organización. **Títulos**: los
  artículos de más de 55 caracteres van sin « | Rianex» (de 13 títulos por
  encima de 70 quedan 3). `llms.txt` dice «consultoría gratuita» y lista
  primero los casos propios; `manifest.webmanifest`; fuera la cabecera
  `x-powered-by`. Sitemap: 146 URLs (73 inglesas).

- 2026-11-25 · Auditoría técnica, SEO y GEO, primera tanda. (1) El selector
  de idioma es un enlace y no un botón, y las 30 URLs inglesas llevan su
  `<loc>` en el sitemap: antes no recibían ningún enlace interno. Desde un
  artículo, un texto legal o una landing, que solo existen en castellano,
  lleva a `/en`. (2) Las tarjetas de eventos y clínicas de la home enlazan a
  `/soluciones` en vez de a la landing `noindex`; las landings llevan
  canonical propia (antes `noindex` con canonical a otra URL, dos señales
  contradictorias). (3) Artículos con firma y foto enlazadas a `/sobre-mi`,
  fecha en `<time>`, «Actualizado el…» cuando hay `updated`, migas de pan y
  tres relacionados (por etiquetas y clúster); en el JSON-LD, autor y editor
  con el mismo `@id` que la home y `/sobre-mi`, logo del editor y
  `BreadcrumbList`. La fecha ya no cambia de día según la zona horaria del
  visitante. (4) Enlaces internos: licitaciones y n8n vs Make vs Zapier en
  las guías de la home, y las comparativas, el agente de voz, cross-selling
  y GTM en las fichas de servicio que les tocan. (5) `lastmod` real por
  sección en el sitemap (antes, la fecha de cada despliegue). (6) Caché de
  un día para `/videos` y `/logos` (antes `max-age=0`). Medir en 3-4
  semanas: páginas inglesas indexadas, posición de `/soluciones/clinicas` y
  `/soluciones/eventos`, y clics del artículo de licitaciones.

- 2026-11-25 · Servicio **IA selectiva** (`/servicios/ia-selectiva`, ES/EN):
  grupo propio «Optimizar la IA que ya usas» en `/servicios` y la home, con
  sus usos al lado; respuesta directa, ejemplo con el pedido del vídeo, dónde
  se usa, método en cuatro pasos, casos de Eventos Barcelona (8 pasos, la IA
  decide en 2) y Tribeca Media (coste por llamada y tope), seis FAQ y el
  vídeo de grabaciones reales. Landing `/l/ia-selectiva`, opción nueva en el
  formulario (cuenta como automatización en el lead scoring), línea en el
  chat, y el complementario «Control del coste de la IA» enlaza ahora al
  servicio. El artículo `reducir-gasto-tokens-ia-selectiva` enlaza a la ficha.

- 2026-11-24 · Vídeo de `reducir-gasto-tokens-ia-selectiva` rehecho con
  grabaciones reales (58 s): el mismo pedido ficticio ejecutado dos veces en
  un n8n aislado con un modelo local pequeño. Cifras medidas: 6 llamadas,
  1.436 tokens y 107,5 s frente a 1 llamada, 107 tokens y 5,6 s.
- 2026-11-24 · «IA para licitaciones» en `propuestas-licitaciones-con-ia`
  (ya en posición 4 para «licitaciones ia» y 6-8 para dos búsquedas de
  compra): title «IA para licitaciones: herramientas para redactar la oferta
  técnica», sección tras la respuesta corta con los tres tipos de herramienta
  (generalista, específica de licitaciones, generador propio; solo se nombra
  Gobierto Contratación, según su web), llamada al servicio, secciones cortas
  de buscar licitaciones, analizar el pliego y memoria técnica, y dos
  preguntas nuevas. Medir en 4-6 semanas.
- 2026-11-24 · `reducir-gasto-tokens-ia-selectiva` reescrito con voz propia
  (primera persona, sin giros de texto generado) y con una cuenta de ejemplo
  en tokens (números redondos, rotulados como inventados). Mismos datos,
  título, descripción, preguntas frecuentes y enlaces. Vídeo sustituido por
  la versión genérica de 1:32 (sin pádel ni Eventos Barcelona).
- 2026-11-24 · Artículo `reducir-gasto-tokens-ia-selectiva` («Cómo reducir
  el gasto en tokens de IA: IA selectiva en 6 pasos»), con vídeo propio de
  1:38 al principio. Cifras del S-1 y del folleto final de Anthropic
  comprobadas en EDGAR (80 % de ingresos por consumo, NRR ~900 % sin Pro ni
  Max, -40 % de coste por tarea de Opus 5.5 frente a Opus 5); la mediana de
  NRR del software cotizado es 109 % (Clouded Judgement, 19-nov), no el
  108 % del borrador. Caso propio: Eventos Barcelona (8 pasos, IA en 2).
  Enlaza a coste de un agente, medir un proceso, cuándo compensa un agente,
  cobrar por resultado y n8n vs Make vs Zapier. Medir en 3-4 semanas
  «reducir tokens», «coste de tokens» y «tokenmaxxing»; si no entra nada,
  decidir si se fusiona con coste de un agente en producción.

- 2026-11-24 · Aviso de cookies como modal que bloquea la página hasta que
  el visitante acepta o rechaza (antes era una tarjeta pequeña que se podía
  ignorar, y sin decisión GA4 no mide). Rechazar sigue al mismo nivel y
  tamaño que Aceptar (guía de la AEPD). En /cookies y /privacidad no
  bloquea. A vigilar en GA4: subida de sesiones medidas desde esta fecha.

- 2026-11-24 · Artículo `proyectos-de-ia-a-medida-ejemplos-plazos-precio`
  reescrito para intención de compra: title y meta con el rango de precio
  y plazo del propio texto, resumen al principio, dos llamadas a
  `/diagnostico` (tras los precios y al final, sin prometer entregable
  escrito), enlace a `/servicios/desarrollo-ia-a-medida` y una pregunta
  nueva en el FAQ ("qué incluye"), que alimenta el JSON-LD FAQPage.

- 2026-11-24 · Control con cámaras: decisiones de Ramiro aplicadas en la
  ficha (ES/EN), las landings, el chat y los dos artículos. La prueba con
  grabaciones es la primera fase, con precio cerrado y aparte de la
  consultoría gratuita; después, instalación y cuota mensual; no se compra
  ningún equipo (se instala en un ordenador o servidor del cliente, o en su
  nube).

- 2026-11-24 · Control con cámaras, segunda tanda: landing de
  supermercados (parking como contador de visitas, previsión de cola,
  derrames y aseos según el uso, con vídeo de 1:41 y captura del panel del
  gerente) y de limpieza (empresas de limpieza e instalaciones), "Tiendas y
  supermercados" separado en dos, artículo
  `camaras-con-ia-en-supermercados` con el vídeo y el primer artículo con
  secciones de supermercados y limpieza.

- 2026-11-24 · Control con cámaras e IA: ficha del servicio en castellano e
  inglés (con "Dónde se usa" por sector), grupo propio en `/servicios` y en la
  home con enlaces a las landings, cinco landings por sector con "Qué
  medimos" y privacidad, landing de Google Ads, opción nueva en el objetivo
  del formulario (puntúa como automatización), contexto en el chat de
  precualificación, `llms.txt` y metadatos de `/servicios`. Vídeo de 1:29
  (simulación: cámara de la terraza, aviso al encargado y panel del
  gerente) en la ficha, la landing de Google Ads y la de restaurantes, con
  captura del panel en esta última. Artículo
  `camaras-con-ia-para-controlar-tu-negocio` con el vídeo.

- 2026-11-23 · Radar del 23-nov (cifras comprobadas en fuente primaria):
  "ejemplos de automatización" pasa de 12 a 15 (presupuesto cerrado en un
  minuto, atender a los agentes de IA de tus clientes, revisión contable con
  firma humana; tabla de ejemplos reales de noviembre y FAQ "¿un agente puede
  llamar a mi negocio?") para atacar las búsquedas en posición 23 y 30.
  "Coste de un agente en producción" añade cómo se factura (cuota fija y
  consumo con margen por escrito, referencia Thunderphone). n8n 3.0: title
  con "estable en diciembre" y estado a fecha. Enlaces internos "doce" →
  "quince".

- 2026-11-20 · Chat de precualificación activo en producción
  (`ANTHROPIC_API_KEY` en Vercel). Prueba completa: formulario → chat de 4
  preguntas → cierre → nota en GHL sin errores. #67: si falla una respuesta,
  el mensaje vuelve a la caja en vez de bloquear el chat.
- 2026-11-18 · Categoría "AI Workflow & Business Automation" en ES y EN
  (title y description de la home, hero, pie, schema `slogan` y
  `knowsAbout`, llms.txt). Chat de precualificación con Claude tras el
  formulario (inactivo hasta poner la clave). Cuatro comparativas:
  `n8n-vs-make-vs-zapier`, `gohighlevel-vs-hubspot`,
  `agencia-automatizacion-vs-freelance-vs-equipo-interno` y
  `vapi-vs-retell`; la sección "GoHighLevel vs HubSpot" de
  `que-es-gohighlevel` queda en resumen con enlace para no canibalizar.
  Revisar precios en diciembre (n8n 3.0 estable, oferta de HubSpot Starter)
  y confirmar el precio de Make en su web.
- 2026-11-18 · Modelo de venta (referencia HappyRobot,
  `docs/MODELO-DE-VENTA.md`): email en el hero y el cierre que llega ya
  escrito al paso 1 de `/diagnostico`, evento GA4 `email_cta`; banda de
  cuatro cifras de casos propios etiquetadas por objeción; tres FAQ de
  objeciones en la home (sustituir al equipo, datos y AI Act, cómo sé que
  compensa), también en el FAQPage.
- 2026-11-18 · Indexación pedida en Search Console (cola prioritaria) para
  los cuatro artículos cambiados en #63 y las dos URLs pendientes del 16-nov:
  `/en/soluciones/agencias-de-marketing` (aún no estaba en Google) y
  `/servicios/agente-ia-whatsapp`. IndexNow aceptó 6 URLs, incluida la
  redirigida. Las 4 páginas nuevas del 11-nov ya están indexadas.

- 2026-11-18 · Canibalización del pilar y de "a medida". "Automatización de
  procesos con IA" se la repartían tres artículos, todos en la posición
  80-90: el title de ejemplos pasa a "12 ejemplos de automatización de
  procesos en una pyme, con IA" y el de herramientas a "Herramientas de IA
  para automatizar procesos", y los dos enlazan al pilar con ese texto.
  `desarrollo-a-medida-con-ia-cuando-construir` (pos 42 para "proyectos de
  ia a medida", sin clics) se redirige con un 301 a
  `proyectos-de-ia-a-medida-ejemplos-plazos-precio` (pos 11,6), que recoge
  su sección sobre Lovable y la pregunta de si es lo que te diferencia.
  Licitaciones: title "Generador de propuestas para licitaciones con IA"
  (la búsqueda está en la posición 16,7). La home no compite por la
  consulta de automatización (16 impresiones en 28 días, casi todas de
  marca): revisión del title cerrada.

- 2026-11-16 · Indexación pedida en Search Console (cola prioritaria) para
  9 URLs: `/soluciones/agencias-de-marketing` y `/blog/ai-act-chatbot-decir-que-es-ia`
  (las dos aún no estaban en Google), `/blog/propuestas-licitaciones-con-ia`,
  `/blog/como-cualificar-leads-automaticamente`, `/servicios/formacion-ia-empresas`,
  `/en/diagnostico`, `/casos-de-exito`, `/soluciones` y
  `/blog/cobrar-la-ia-por-resultado`. Cupo diario agotado antes de las dos
  últimas (ver "Código").

- 2026-11-16 · Mejoras de web del radar del 16-nov. Página nueva
  `/soluciones/agencias-de-marketing` (ES y EN), primera del listado de
  sectores, con los casos de Tribeca Media y Growth4U; la home enlaza ahí
  desde la tarjeta de agencias (antes iba a la landing y, en inglés, al caso
  de Tribeca). Title y meta de /soluciones con agencias. `/en/diagnostico`:
  title "Free process automation assessment (30 min)" para la búsqueda en
  posición 5,7 con 0 clics. Formación en IA: pregunta frecuente sobre la
  bonificación de FUNDAE (datos de la FAQ oficial de fundae.es: crédito
  mínimo de 420 € para 1-5 personas, porcentajes por tamaño, cofinanciación,
  comunicar el inicio hasta dos días antes y la finalización), y mención en
  la meta y en el precio.

- 2026-11-16 · Radar del 16-nov. Propuestas para licitaciones: sección
  nueva "¿Hay una herramienta que redacte la oferta técnica de una
  licitación?" (la búsqueda está en la posición 8,7), con el segundo agente
  que revisa la oferta contra el pliego, y su pregunta frecuente. Cualificar
  leads: title y description nuevos (fuera el 80% sin fuente), respuesta
  corta, sección de señales, agente que investiga la cuenta y aprobación
  humana (Rox, 100 M$, Fortune) y cuatro preguntas frecuentes.

- 2026-11-11 · Casos y mantenimiento (radar del 11-nov). Hospital Capilar
  sale siempre como proyecto "con Growth4U": tarjeta de /casos-de-exito,
  title, meta y H1 de su caso, /soluciones y la pregunta del Booking SDR. La
  meta de /casos-de-exito ya no abre con su −32%: abre con Eventos Barcelona
  y Tribeca. En "Cómo cualificar leads" se quitan el 40% y el 60% (no estaban
  confirmados) y queda el −32% de coste por paciente, con Growth4U. Growth4U
  sigue como caso propio (cliente de Rianex, confirmado el 11-nov). Bloque
  fijo "Mantenimiento mensual" (`src/lib/mantenimiento.ts`) en agente de
  WhatsApp, automatización de procesos e implantación de CRM, y sección
  "Cómo controlamos lo que hace la IA" en /casos-de-exito, con datos de
  Tribeca. Sin nombrar competidores ni bajar precios.

- 2026-11-11 · Radar del 11-nov. Artículo nuevo "Tu chatbot tiene que decir
  que es una IA: qué exige el AI Act" (`/blog/ai-act-chatbot-decir-que-es-ia`),
  con cifras y citas comprobadas en el DOUE (vía BOE), el Ómnibus 2026/1744 y
  las directrices de la Comisión sobre el art. 50; enlazado desde RGPD,
  recepción de clínicas y la ficha del agente de WhatsApp. Actualizados:
  cobrar por resultado (Zendesk y "cobrar solo lo que pasa un control"),
  recepción de clínica (lo que el agente nunca confirma sin mirar el sistema;
  el caso de r/n8n del veterinario no se pudo comprobar y no se cita) y
  agentes con aprobación humana (Bay, 50 M$).

- 2026-11-11 · Indexación pedida en Search Console (cola prioritaria) para
  las cuatro URLs nuevas que Google aún no conocía:
  `/blog/cobrar-la-ia-por-resultado`, `/servicios/asesoramiento-ia`,
  `/servicios/formacion-ia-empresas` y `/servicios/kit-ia`. IndexNow enviado
  para esas cuatro y para los dos artículos editados en el #56 (6 URLs).
  Bing revisado: 22 URLs indexadas.

- 2026-11-11 · Posicionamiento aclarado por Ramiro: Rianex es una agencia
  de automatización con IA, y un MVP o un pequeño software puede ser el
  resultado de automatizar un proceso. Se corrige donde la web decía "no
  desarrollamos aplicaciones": la sección "No es empezar por una aplicación"
  y la FAQ "¿Hacéis aplicaciones a medida?" de proyectos de IA a medida, y el
  cierre de "Desarrollo a medida con IA o automatización", con la app de
  propuestas de Eventos Barcelona como ejemplo. La base del bot de GHL
  (`rianex-chatbot-kb.md`, fuera del repo) se actualiza igual y hay que
  pegarla en el bot.

- 2026-11-09 · Las tarjetas de sector de la home (ES) llevan a su landing
  `/l/<nicho>`; en EN siguen a páginas en inglés porque las landings solo
  están en castellano. El logo de las landings vuelve a la home.

- 2026-11-09 · Landings por nicho en `/l/<nicho>`, a petición de Ramiro
  (las por servicio eran un malentendido; se quedan para Google Ads de
  búsqueda): agencias de marketing (casos Tribeca y Growth4U), empresas de
  eventos (Eventos Barcelona), clínicas (Hospital Capilar con Growth4U, con
  el bloque de datos de salud), inmobiliarias y negocios con cita previa (sin
  caso propio: la banda de prueba lo dice sin inventar cifras). Clínicas y
  eventos reutilizan el texto de /soluciones y llevan canonical a esa página.
  Piezas comunes en `src/components/landing/Partes.tsx`.

- 2026-12-28 · Landings de los cinco servicios que faltaban: `/l/outbound-linkedin`,
  `/l/email-marketing`, `/l/creacion-de-webs`, `/l/desarrollo-software-a-medida`
  y `/l/cold-calling`. Ya hay una por servicio (18), con el mismo formulario,
  la etiqueta `landing-<servicio>` en GoHighLevel y `noindex`.

- 2026-11-09 · Landings de conversión por servicio en `/l/<servicio>` (11,
  solo en castellano), para campañas: sin menú ni chat, titular de resultado,
  vídeo o ejemplo paso a paso, prueba, "es para ti si", qué incluye, cómo
  empezamos, casos, el formulario de la consultoría dentro de la página y
  FAQ. Con `noindex, follow` y canonical a la ficha de `/servicios`, fuera
  del sitemap. Origen del lead (landing + UTM) en el payload, en etiquetas de
  GoHighLevel y en el evento `generate_lead` de GA4 (`src/lib/origen.ts`).

- 2026-11-09 · "Para quién trabajamos": talleres mecánicos sale de las
  tarjetas principales y pasa a "Y también", a petición de Ramiro. Quedan
  cinco: agencias de marketing y eventos (más anchas, con casos), y clínicas
  y hospitales, inmobiliarias y negocios con cita previa. Fuera también de la
  entradilla y de la FAQ.

- 2026-11-09 · "Para quién trabajamos": inmobiliarias y negocios con cita
  previa pasan por delante de talleres mecánicos, a petición de Ramiro. Orden:
  agencias de marketing, eventos, clínicas y hospitales, inmobiliarias,
  negocios con cita previa y talleres (también en la entradilla y la FAQ).

- 2026-11-09 · Artículo "Cobrar la IA por resultado: qué puede copiar una
  pyme de Sierra" (`/blog/cobrar-la-ia-por-resultado`, cluster agentes-ia),
  idea del radar del 9-nov. Cifras comprobadas en la fuente primaria: Sierra
  (su blog, 30-oct), Fin (página de precios y ayuda de Intercom), Revolut
  (The Register, 3-nov; cifras de la empresa sin auditar) y Vapi (su
  calculadora). El ejemplo de coste por cita usa supuestos redondos marcados
  como tales; no se dan tarifas de Meta por mensaje porque las fuentes no
  coinciden. Enlazado desde la ficha del agente de WhatsApp.

- 2026-11-09 · "Para quién trabajamos": agencias de marketing y empresas de
  eventos pasan a ser las dos primeras tarjetas (con los casos de Tribeca
  Media, Growth4U y Eventos Barcelona), a petición de Ramiro. Seis sectores
  en dos filas de tres; salen de la línea "Y también".

- 2026-11-09 · "Para quién trabajamos" con cuatro sectores destacados, a
  petición de Ramiro: clínicas y hospitales (con el caso de Growth4U),
  talleres mecánicos, negocios con cita previa e inmobiliarias. Cada tarjeta
  dice qué duele, qué automatizamos y a qué servicio lleva. Se añaden a la
  entradilla, a la FAQ "¿Para qué empresas trabajáis?" y al "para quién" del
  agente de WhatsApp (la meta description de esa ficha no se toca, que está
  en medición hasta el 26-nov).

- 2026-11-07 · Web reorganizada para que se entienda en segundos. Home: Qué
  hacemos (tres pasos: consultoría gratuita, implantación, formación y
  acompañamiento) → Servicios (tarjetas por grupo, con los que tienen vídeo
  marcados) → Otros servicios (Kit IA, formación, asesoramiento) y
  complementarios → Para quién trabajamos (perfiles, encaje, sectores,
  empresas reales y llamada a la consultoría). Menú: Servicios, Para quién,
  Casos, Nosotros, Blog. Fichas de servicio con vídeo, "Qué consigues",
  ejemplo "Así funciona" en cuatro pasos y varios casos por servicio
  (Hospital Capilar siempre "Con Growth4U"; VideoObject en las que tienen
  vídeo). Tres páginas nuevas: /servicios/kit-ia,
  /servicios/formacion-ia-empresas y /servicios/asesoramiento-ia, con FAQ y
  Service en JSON-LD. Vídeos de servicio re-renderizados con "consultoría
  gratuita" en el cierre y los títulos actuales de CRM y leads de Meta; los
  de los casos, también.

- 2026-11-07 · Pendientes de Search Console: indexación pedida (cola prioritaria) para los tres artículos del 3-nov, que estaban "Descubierta: actualmente sin indexar" (`agente-de-voz-whatsapp-agenda-citas`, `gohighlevel-levelup-day-2026-agentes-ia`, `gtm-engineering-no-es-mandar-emails-con-clay`), y para la home, para que Google recoja antes el title nuevo. Avisos de datos de vídeo a 0. El informe de indexación de vídeos marca 2 vídeos como "El vídeo no está en una página de visualización": es lo esperado, porque el vídeo acompaña al artículo o al caso y no es el contenido principal; no se corrige.

- 2026-11-04 · Medición de la visibilidad en asistentes de IA: opción
  "ChatGPT u otra IA" en "¿Cómo me conociste?" (etiqueta `#via-ia`), visitas
  desde ChatGPT, Perplexity, Gemini, Copilot y Claude en el panel de
  analítica (también las que solo traen `utm_source=chatgpt.com`), evento
  `ai_referral` en GA4 y `npm run visibilidad-ia`, que pregunta cada mes a
  los asistentes y deja el informe en `docs/visibilidad-ia/`.

- 2026-11-03 · Title de la home definitivo a petición de Ramiro: "AI Automation Agency | Rianex" en ES y EN (sustituye a "Agencia IA - Rianex"). En ES el title va en inglés; la description sigue en español con "automatización con IA".

- 2026-11-03 · Aviso de Search Console sobre los datos estructurados de vídeo: `uploadDate` sin zona horaria y con valor no válido. El VideoObject del blog y el de los casos de éxito usaban solo la fecha (`2026-10-08`); ahora llevan fecha, hora y zona horaria (ISO 8601). Resuelto: el 6 de noviembre Google volvió a leer los datos y los dos problemas quedan a 0, sin necesidad de validar.

- 2026-11-03 · Title de la home a petición de Ramiro: "Agencia IA - Rianex" (EN "AI Agency - Rianex"); antes "Agencia de automatización con IA para empresas | Rianex". Pierde la keyword "automatización" en el title; vigilar impresiones de la home en GSC.

- 2026-11-03 · Tres artículos del radar del 2-nov: `gohighlevel-levelup-day-2026-agentes-ia` (novedades del 27-oct con el estado de cada función), `gtm-engineering-no-es-mandar-emails-con-clay` (arquitectura del sistema comercial en seis capas, caso Tribeca) y `agente-de-voz-whatsapp-agenda-citas` (el primer artículo con vídeo propio). El blog admite ahora `video`, `videoPoster` y `videoDuration` en el frontmatter: el vídeo abre el artículo y sale un VideoObject en el JSON-LD.

- 2026-11-03 · Home con 6 resultados (más ventas con los mismos leads, clientes nuevos, agenda llena, clientes atendidos, cobrar antes, horas devueltas) y "medimos el punto de partida" en la oferta. Falta ficha de servicio propia para cobros/facturas y para el asistente interno; hoy enlazan a automatización de procesos.

- 2026-11-03 · Home enfocada al resultado y no al servicio: H1 "Más clientes, sin más horas", sección "Resultados que entregamos" (agenda llena, más ventas, horas devueltas, ningún cliente perdido), menú "Resultados". El title de la home no cambia (keyword); la description sí. Las URLs no cambian. Las fichas de servicio siguen con el enfoque anterior.

- 2026-11-01 · Rediseño "agencia de automatización con IA": nuevo title/description de la home ("Agencia de automatización con IA para empresas"), H1 nuevo ("Si se repite, se automatiza"), "diagnóstico gratuito" pasa a "consultoría gratuita" en toda la web salvo el blog, JSON-LD con "Consultoría de IA" y "Adopción de IA". Las URLs no cambian. Vigilar en GSC las impresiones de la home las próximas 4 semanas.

- 2026-10-29 · Servicios reenfocados a petición de Ramiro, en español e inglés:
  "Outbound B2B" pasa a ser prospección autónoma en la nube y Go to Market
  (SABI, Clay, Databricks, Instantly o Lemlist, Valley, HubSpot), sin cambiar
  la URL; agentes para WhatsApp, Telegram y voz con Vapi; captación de leads de
  Meta Ads en GoHighLevel; implantación de CRM en GoHighLevel o HubSpot;
  propuestas en una aplicación en Vercel con su pipeline. Actualizados la lista
  "Qué hacemos" de la portada, llms.txt, knowsAbout y el stack de /sobre-mi.
- 2026-10-29 · Fuera el párrafo bajo el titular de la portada ("Para empresas
  que quieren automatizar con IA…") en español e inglés, a petición de Ramiro.
  La meta description no cambia.
- 2026-10-29 · Scoring del diagnóstico alineado con el cliente ideal: el
  sector ya no puntúa, el volumen de leads baja de 20 a 10 puntos y entra el
  objetivo (15 puntos si quiere automatizar procesos, integrar herramientas,
  el seguimiento o las propuestas). Opción nueva de sector: industria,
  logística y distribución.

- 2026-10-29 · Cliente ideal de la web: empresas que quieren automatizar
  procesos con IA. Fuera los "dos frentes" (automatización y go-to-market):
  lo comercial pasa a ser un proceso más que se automatiza. Cambian el H1 y
  el hero, el title y la description de la home y de /servicios, el "para
  quién" de cada servicio (sin sectores ni "más de 10 leads al mes"), la
  FAQ (pregunta nueva "¿Para qué empresas trabajáis?"), el JSON-LD (con
  `audience`) y llms.txt. No cambia ninguna URL.

- 2026-10-28 · Cuarto artículo de la serie de agentes: "Qué revisar en un
  sistema de agentes de IA antes de escalarlo"
  (`/blog/revisar-sistema-de-agentes-ia-antes-de-escalar`), a partir del
  diagnóstico de Tribeca y de los bloques de observabilidad (S3) y escalado
  (S4), sin detalles de seguridad. Enlazado desde los otros tres de la
  serie y como guía del caso Tribeca.

- 2026-10-28 · Blog de go-to-market: "Prospección B2B con IA: cómo montar
  outbound en España" (`prospección b2b outbound`, `prospección b2b con ia`)
  y "Clay, Treg o ColdIQ: cómo enriquecer datos para prospección B2B"
  (`clay.com qué es`, `clay pricing`). Cluster nuevo "Go-to-market y
  outbound B2B" con GTM Engineering; fuera el cluster de desarrollo a
  medida. "Desarrollo a medida con IA o automatización" reorientado (misma
  URL): automatizar antes que construir, Lovable para validar una app y
  Rianex no hace apps. En "Proyectos de IA a medida" (reforzado en el #30)
  se añaden Lovable, los enlaces de outbound y la FAQ "¿Hacéis aplicaciones
  a medida?". Enlazados desde /servicios/outbound-b2b y GTM Engineering.

- 2026-10-28 · Serie de agentes con el caso Tribeca, tres artículos del
  clúster `agentes-ia`: "Agentes de IA con aprobación humana"
  (`/blog/agentes-de-ia-con-aprobacion-humana`), "Agente de IA para Meta
  Ads y Google Ads" (`/blog/agente-ia-meta-ads-google-ads`) y "Coste de un
  agente de IA en producción" (`/blog/coste-agente-de-ia-en-produccion`).
  Enlazados entre sí, desde "cuándo compensan los agentes", desde la
  sección Tribeca de "Qué es GTM Engineering" y como guías del caso Tribeca
  (`src/lib/casos.ts`). Sin precios, clientes de Tribeca ni detalles de
  seguridad.

- 2026-10-28 · Artículo "Proyectos de IA a medida" reforzado: era la
  consulta más cerca de la primera página ("proyectos de ia a medida",
  posición 10,8 en 28 días; 33 impresiones entre todas las páginas). Title
  con "para empresas", tabla de catálogo/configurado/a medida, tabla de
  fases, tabla de costes (puntuales y recurrentes), sección de por qué los
  proyectos se quedan en piloto (consulta "proyectos de ia en produccion"),
  casos reales de Eventos Barcelona y Tribeca, 8 preguntas frecuentes y
  `updated`. Fuera el ejemplo de "panel o portal a medida" (desarrollo de
  software, fuera del posicionamiento desde el PR #29); en su lugar,
  prospección y outbound con IA. Enlazado desde los servicios de
  automatización y de agente de WhatsApp.

- 2026-10-27 · Enfoque en dos frentes: automatización de procesos (Claude,
  n8n, Make, Zapier, crons) y go-to-market (GoHighLevel, HubSpot, Clay,
  Instantly, Valley). Fuera el servicio de desarrollo a medida (308 de
  `/servicios/desarrollo-ia-a-medida` a automatización) y servicio nuevo
  `/servicios/outbound-b2b`. Home, /servicios, títulos, JSON-LD, llms.txt,
  sobre mí, FAQ de herramientas y carrusel de integraciones alineados. Los
  artículos de desarrollo a medida del blog siguen publicados (ver Código).

- 2026-10-26 · Meta description de la home recortada a 140 caracteres (la
  del PR #24 tenía 188 y Bing la marcaba como error "Meta Description too
  long"); la inglesa a 130.

- 2026-10-26 · Dos artículos nuevos: "n8n 3.0: qué se rompe y cómo
  prepararte" (`/blog/n8n-3-que-se-rompe-y-como-prepararte`, checklist con
  los cambios oficiales y CTA al diagnóstico de la instancia) y la página
  pilar "Qué es GTM Engineering" (`/blog/que-es-gtm-engineering`, con el
  caso Tribeca Media y Eventos Barcelona). n8n enlazado desde
  /servicios/automatizacion-procesos-ia y desde "qué herramientas usar";
  GTM desde /servicios/embudo-de-captacion, el caso Tribeca y la sección
  "Guías" de la home (ahora 2×2).

- 2026-10-26 · Caso Tribeca Media (/casos-de-exito/tribeca-media): agentes
  de performance y contenido de KEYWORKERS, con vídeo y `VideoObject`.
  Vídeo también en el caso de Eventos Barcelona. Casos ordenados con los
  propios primero. Servicio de agentes reconvertido en "Agente de IA para
  WhatsApp" (`/servicios/agente-ia-whatsapp`, 308 desde `agentes-ia-vps`)
  con FAQ de precio, API oficial y agenda. Artículo nuevo "Cómo implementar
  IA en tu empresa" (`implementar ia en mi empresa`). /servicios agrupado en
  tres frentes. "Auditoría" pasa a "diagnóstico" en toda la web. El
  testimonio de Hospital Capilar deja de publicarse (filtro en
  `src/lib/testimonios.ts`; sigue aprobado en la base de datos).

- 2026-10-26 · Pilar "por dónde empezar" ampliado para la intención de
  "automatización de procesos con ia" (441 impresiones en 28 días, 0
  clics, posición 70-78): title "qué es y por dónde empezar", sección
  "Qué procesos se pueden automatizar con IA" y precio junto a los plazos.
  FAQ con las cuatro preguntas que Google muestra en "Más preguntas"
  (qué procesos, cómo, cuál es la mejor IA, cuánto cuesta). Indexación
  pedida en GSC.

- 2026-10-26 · Posicionamiento: la home deja de vender "ahorra 10 horas" y
  GoHighLevel como mensaje principal y pasa a "automatización con IA y
  software a medida para vender más" (mismo eje que el LinkedIn: AI
  automation + software + go-to-market). Title y description de la home,
  JSON-LD y llms.txt alineados. La prueba junto al CTA es ahora Eventos
  Barcelona (8 min) y el logo de Hospital Capilar sale de "Clientes con
  sistema activo"; donde se cita, va como "con Growth4U". Revisar en
  noviembre el CTR de la home en Search Console con el title nuevo.

- 2026-10-21 · PR #21 · Tres artículos nuevos para consultas que ya
  asomaban en Search Console: "Proyectos de IA a medida: ejemplos, plazos y
  precio" (`desarrollo software ia a medida`, `proyectos de ia a medida`),
  "Cross-selling por WhatsApp" (`cross selling whatsapp`) e "IA para
  automatizar procesos: qué herramientas usar" (`ia para automatizar
  procesos`). "Por dónde empezar" reforzado para "automatización de procesos
  con IA": title con la consulta, respuesta corta, FAQ y enlaces a los
  nuevos. Código: campo `updated` en el frontmatter (va a `dateModified` y
  al lastmod del sitemap) y `FAQPage` automático desde la sección
  "Preguntas frecuentes" de cada artículo. Enlazados desde las páginas de
  servicio y desde los artículos vecinos.

- 2026-10-12 · GA4 vinculado con Search Console (lo hizo Ramiro). Los
  informes de búsqueda orgánica de GA4 tardan uno o dos días en llenarse.

- 2026-10-12 · PR #18 · Artículo "Automatización de procesos con IA: 12
  ejemplos para una pyme" (`/blog/ejemplos-automatizacion-procesos-con-ia`),
  la intención vecina del de "por dónde empezar" (92 impresiones), enlazados
  entre sí y desde `/servicios/automatizacion-procesos-ia`. GA4: el
  formulario de diagnóstico manda `generate_lead` y el botón del calendario
  `diagnostico_agendar`. Indexación pedida en Search Console para las 3
  páginas descubiertas sin indexar y para el artículo nuevo. IndexNow
  enviado (3 URLs).

- 2026-10-02 · PR #9 · El blog se sirve desde los `.mdx`: 12 artículos
  publicados (antes 4 en 404), sitemap, RSS y llms.txt correctos, imagen
  social por artículo, 301 de los slugs antiguos. IndexNow enviado (22 URLs).
- 2026-10-05 · PR #17 · Calculadora de fuga de leads
  (`/herramientas/calculadora-fuga-de-leads`, castellano e inglés): cálculo
  en el navegador, fórmula y supuestos a la vista, FAQ y schema
  `WebApplication`. Eventos de GA4 `calculadora_fuga_uso` y
  `calculadora_fuga_resultado`. Enlazada desde el pie, el artículo de
  "cuánto cuesta automatizar", el sitemap y llms.txt.
- 2026-10-03 · PR #16 · Una página por caso de éxito
  (`/casos-de-exito/hospital-capilar`, `/eventos-barcelona`, `/growth4u`, en
  castellano e inglés) con contexto, qué se montó, resultado, cita del
  cliente, servicios y schema `Article`; enlazadas desde el listado y desde
  las páginas de servicio y sector. Hero: "−32% en 8 semanas" (confirmado).
  Testimonios en la base: "GoHighLevel" en el de Xavi, Philippe como Growth
  Manager de Growth4U y traducciones al inglés corregidas.
- 2026-10-03 · Site Scan de Bing: 0 errores, 0 avisos, 0 notas.
- 2026-10-23 · PR #23 · Cuatro artículos nuevos enlazados entre sí y con
  el pilar "por dónde empezar": medir un proceso antes de automatizarlo,
  propuestas para licitaciones con IA, automatizar la recepción de una
  clínica y qué es GoHighLevel (elegidos por consultas reales de GSC sin
  página propia). El pilar suma una tabla para puntuar procesos y el caso
  real de Eventos Barcelona, y se enlaza desde una sección "Guías" nueva en
  la home. El renderizador del blog ahora pinta tablas y listas numeradas
  (antes salían como texto). Enlaces desde los artículos que no enlazaban a
  nada (cualificar leads, propuestas comerciales) y desde el de clínicas.
- 2026-10-21 · PR #22 · Botón "Sigue a Rianex en LinkedIn" en el pie de
  todas las páginas (castellano e inglés), enlazado a
  linkedin.com/company/rianex, y la página en el `sameAs` del schema
  `ProfessionalService` de la home.
- 2026-10-03 · PR #14 · Cifras de "Qué hacemos" en la home sustituidas
  por datos con respaldo: resultados de los casos publicados (Eventos
  Barcelona, Hospital Capilar) y plazos y método reales. La etiqueta pasa de
  "Resultados" a "En cifras". Academias deja de citar a Growth4U (es una
  agencia; el proyecto de formación no tiene nombre público).
- 2026-10-02 · PR #13 · Una página por sector (`/soluciones/clinicas`,
  `/eventos`, `/academias`, en castellano e inglés) con respuesta directa,
  dónde se pierde el dinero, qué automatizar, qué medir, caso, FAQ y schema.
  Enlaces a las páginas de servicio desde cada pestaña de "Qué hacemos" en la
  home y en el pie de todas las páginas. Sitemap y llms.txt al día.
- 2026-10-02 · PR #12 · Foto y enlace a LinkedIn en `/sobre-mi`; `sameAs`
  (LinkedIn) e `image` en el schema `Person` de `/sobre-mi` y de la home.
- 2026-10-02 · PR #11 · Una página por servicio (`/servicios/<slug>`, 8 en
  castellano y 8 en inglés) con respuesta directa, cuándo encaja y cuándo no,
  método, plazo, inversión, caso real, FAQ, guías relacionadas y schema
  `Service`, `FAQPage` y `BreadcrumbList`. La web se presenta como Ramiro
  Pérez Rodero: `/sobre-mi` en primera persona, schema `ProfilePage` y
  `Person`, autor de los artículos y `founder` con el nombre completo.
  `Organization` con dirección (Ávila), logo y `areaServed` España y
  Latinoamérica.
- 2026-10-02 · URL Submission en Bing (home, servicios, casos y 3 artículos).
- 2026-10-02 · Alta en Google Search Console (propiedad de dominio, sitemap
  enviado) y en Bing Webmaster Tools. IndexNow ya estaba activo con la clave
  `2e18428a…` publicada en la raíz; no hace falta la que sugiere Bing.
- 2026-10-02 · `ramsgit-code/rianex` pasado a privado.
- 2026-10-02 · IndexNow tras el despliegue del PR #10 (22 URLs).
- 2026-10-02 · PR #10 · `lang="en"` en el HTML de las páginas inglesas;
  title con palabras clave y tarjeta social propia en cada página y en su
  idioma; H1 fijo en la home; "GoHighLevel" bien escrito en toda la web.
