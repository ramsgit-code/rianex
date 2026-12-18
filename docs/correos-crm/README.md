# Correos del CRM al entrar un lead por la web

Los dos correos que salen cuando alguien completa el formulario de la
consultoría (`/diagnostico` y las landings `/l/…`). No los manda la web: los
manda la automatización **«New lead»** de GoHighLevel, que se dispara al
crearse la oportunidad en el pipeline «CRM» (cualquier etapa). Su contenido no
se puede leer ni cambiar por la API pública. Esta carpeta es la copia de
referencia; si se cambia allí, se cambia aquí. Pegados en GHL el 18-dic-2026.

Dónde vive cada uno en GHL:

- **Confirmación**: la acción «Email» está enlazada a la plantilla «Bienvenida
  (ES)» del constructor de correos (tipo HTML, «Sync Edits to Template»
  activado; solo la usa esta automatización). El cuerpo se cambia en esa
  plantilla: en la acción, menú ⋮ de la vista previa, «Edit design», se
  sustituye todo el código y se guarda con el disquete. El asunto está en la
  acción.
- **Aviso interno**: acción «Internal Notification» (a todos los usuarios, que
  hoy es solo Ramiro). Su editor es de texto enriquecido: acepta las tablas,
  pero añade su tipografía a cada celda. Al final GHL añade una línea de baja
  en inglés.

Después de cambiar una acción hay que pulsar «Save action» y el «Save» azul de
arriba, que sube la versión de la automatización.

| Correo | A quién | Asunto | Fichero |
|---|---|---|---|
| Confirmación | Al lead | `{{contact.first_name}}, he recibido tu solicitud` | `confirmacion-consultoria.html` (texto: `confirmacion-consultoria.txt`) |
| Aviso interno | A Ramiro (su correo de usuario del CRM) | `Lead nuevo en la web: {{contact.name}} · {{contact.company_name}}` | `aviso-lead-nuevo.html` |
| Recordatorio (automatización «New incomplete-lead») | Al lead que se quedó en el primer paso | `{{contact.first_name}}, tu solicitud se quedó a medias` | `recordatorio-lead-incompleto.html` (texto: `recordatorio-lead-incompleto.txt`) |

Remitente de los dos: `Rianex <hola@rianex.es>`.

## Qué hay que saber

- **Corta y con la firma de Rianex.** Desde el 18-dic-2026 la confirmación es
  un correo de persona de cuatro párrafos, firmado por Ramiro, con la firma
  HTML de hola@rianex.es (logo, nombre, rianex.es y LinkedIn; imágenes en
  `rianex.es/firma/`, no borrarlas) y la línea de baja. El texto va en
  Helvetica, como la firma. No volver a la plantilla con cabecera, pasos
  numerados y botón.
- **Reserva prellenada.** El enlace al calendario lleva nombre, apellido y
  correo del contacto como parámetros, igual que el botón de la pantalla final
  del formulario (`buildCalendarUrl` en `DiagnosticForm.tsx`).

- **Campos.** `{{contact.…}}` sale del contacto y `{{opportunity.…}}` de la
  oportunidad, con las mismas claves que `OPP_FIELDS` en `src/lib/ghl.ts`. Los
  de la oportunidad funcionan porque la automatización se dispara con ella
  (comprobado el 17-dic-2026: crear una oportunidad sin tocar etiquetas manda
  los dos correos).
- **Valores tal cual.** El aviso enseña las claves del formulario (`b2b`,
  `6-20`, `1-3meses`, `3000-7000`), no sus textos largos.
- **Baja.** La confirmación lleva su propia línea de baja en castellano con
  `{{email.unsubscribe_link}}`. Sin ella, GoHighLevel añade al final una en
  inglés.
- **Textos.** La confirmación repite lo que dice la página de la consultoría
  (`content.ts`, bloque `diagnostico`): llamada de 30 minutos y el mapa por
  escrito. Si cambia la página, cambia el correo.
- **Un solo idioma.** Quien rellena el formulario en inglés recibe también
  este correo en castellano.

## Cómo probar un cambio

Enviar el formulario con el correo de pruebas y leer en el CRM el correo que
salió (`/conversations/messages/email/<id>`). Ver `docs/PENDIENTES-SEO.md`,
«Prueba real del formulario de la consultoría».

## El recordatorio del lead incompleto

Lo manda otra automatización, **«New incomplete-lead»**: se dispara cuando se
crea un contacto con la etiqueta `lead-incompleto` (el primer paso del
formulario), espera 10 minutos y, si el contacto no tiene `lead-completo`,
avisa a Ramiro y manda este correo. Uno solo, sin más insistencia. El correo
va escrito dentro de la acción «Email» (sin plantilla, editor tiptap), igual
que el aviso. El enlace «seguir aquí» abre `/diagnostico?email=…`, que deja el
correo puesto; el formulario no recuerda el resto de lo que escribió.
Pegado en GHL el 18-dic-2026 (versión 7); con la firma HTML de hola@, como
la bienvenida, en la versión 8. Como su editor es tiptap, cada `<p>` lleva su
estilo (margen, Helvetica 15 px) y el texto de la firma va en un `<p>` propio:
si no, el editor pone Verdana 16 px y quita los márgenes. Los enlaces salen
con el color por defecto del lector, porque tiptap quita el `style` de `<a>`. El aviso interno de esta
automatización («Nuevo lead incompleto - Rianex», nombre y correo) no se ha
tocado.

