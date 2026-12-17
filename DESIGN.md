# Design: Rianex sobria

Sistema visual de rianex.es desde el 17 de diciembre de 2026. Toda la web pública va en el registro de la portada: una sola superficie grafito, titulares en minúscula y a ancho normal, líneas finas y el amarillo solo para lo que importa. Sustituye a «Planta Lean» (noviembre de 2026: fondo claro, titulares condensados en mayúsculas y cinta amarilla de 6 px), que Ramiro pidió dejar atrás: «veo mucha información», con una web de referencia que le gusta «porque es simple e impacta».

## Principios

- **Una superficie.** Fondo grafito de arriba abajo. Sin degradados, sin sombras, sin cristal. Esquinas rectas.
- **La línea fina estructura.** Las secciones se separan con una línea de 1 px (`border-border`), no con cajas ni cintas. Las tarjetas no llevan relleno: solo línea.
- **El amarillo es escaso.** Botón principal, numeración, subrayado de enlaces y, como mucho, un bloque entero por página (la llamada del pie; en la portada, la fila del trabajo 04 y el cierre). Si todo es amarillo, nada lo es.
- **Titulares tranquilos.** Minúscula, ancho normal, tamaño contenido. Las mayúsculas condensadas quedan para rótulos pequeños y cifras.
- **El estado es una marca.** Rojo/ámbar/verde siempre acompañado de texto o de una línea; nunca color solo.
- **Una idea por bloque.** Lo nuevo va a su página y se enlaza; no se añaden bloques para «completar».

## Color (`tailwind.config.ts` y variables en `globals.css`)

Hay dos clases de color.

**Fijos**, que no cambian nunca:

| Token | Valor | Uso |
|---|---|---|
| `ink` | `#16181B` | Grafito. Texto y botón dentro de un bloque amarillo |
| `paper` | `#ECEDEA` | Hormigón claro. Texto sobre grafito cuando hace falta un fijo (pie, portada) |
| `accent` | `#FFC20E` | Cinta amarilla |
| `go` / `stop` | `#1E9E5A` / `#D7392B` | Andon: hecho / manual |

**Semánticos**, que salen de variables CSS (`--c-*`) y dependen del tema:

| Token | Web (grafito) | Admin (`data-theme="light"`) |
|---|---|---|
| `background` | `#16181B` | `#ECEDEA` |
| `surface` / `surface-2` | `#1D2024` / `#272A2F` (panel un punto por encima) | `#E3E4E0` / `#D8DAD4` |
| `card` | igual que el fondo | blanco |
| `border` | `#383A3D` | `#C9CBC4` |
| `foreground` | `#ECEDEA` | `#16181B` |
| `foreground-muted` | `#BCBEBB` (9:1) | `#3E4147` |
| `muted` | `#969897` (6:1) | `#5F6267` |
| `accent-text` | amarillo | ámbar `#7A5600` |
| `go-text` / `stop-text` | `#57C98C` / `#F07064` | `#16733F` / `#B02A1E` |

Tres contextos cambian las variables: `[data-theme="light"]` (el panel `/admin` y la hoja del presupuesto imprimible), `.on-tape` (va junto a `bg-accent`: dentro, los semánticos se leen en grafito y `.btn-primary` pasa a grafito) y `@media print` (cualquier página se imprime en claro).

Regla práctica: en una vista se usan los semánticos (`text-foreground`, `border-border`). Los fijos solo donde el fondo es fijo: `text-ink` sobre amarillo, `text-paper` en el pie.

## Tipografía

Una familia, **Archivo** (eje `wdth`, servida desde `src/fonts`), cargada en `RootDocument.tsx` como `--font-archivo`.

| Clase | Uso |
|---|---|
| `.h-page` | H1 de página: `clamp(2.25rem, 5.2vw, 4.25rem)`, extrabold, tracking −0.035em |
| `.h-section` | H2 de sección: `clamp(1.75rem, 3.4vw, 2.75rem)`, bold |
| `.h-sub` | Subtítulo, H2 de artículo, nombre de un caso |
| `.h-card` / `.h-item` | Título de tarjeta (20 px) y de elemento de lista (18 px) |
| `.eyebrow` | Rótulo pequeño: condensada, 13 px, mayúsculas, tracking 0.14em, gris |

- La portada usa su propia escala, algo mayor (`H2` y `SectionLabel` en `src/components/sections/SectionLabel.tsx`).
- `.font-display` (Archivo al 72 % de anchura) solo para cifras y rótulos.
- Texto: 16–20 px, medida máxima 65ch (`.measure`). El cuerpo de los artículos va a 17 px con interlineado 1,75 (`src/lib/markdown.tsx`).
- `JetBrains Mono` solo para datos y fórmulas (`.data-tag`).
- Cifras: una cifra sola va en amarillo; en un panel de varias, en claro con un guion amarillo encima.

## Componentes (`globals.css`)

- `.btn-primary`: amarillo, hover claro. Dentro de `.on-tape` y en el admin, grafito. `.btn-tape`: amarillo siempre. `.btn-ink`: grafito siempre (dentro de un bloque amarillo). `.btn-secondary`: línea al 30 %, hover amarillo.
- `.card`: sin relleno, línea de 1 px, recta; hover con la línea más clara. Las tarjetas que son enlace pasan a línea amarilla.
- `.field`: campo de formulario. Línea al 40 % (3:1 sobre el fondo), foco amarillo, 16 px en móvil para que iOS no haga zoom.
- `.tag`: chip de línea con texto gris en mayúsculas.
- `.tape`: separador de 1 px (antes, cinta amarilla de 6 px).
- `Answer` (`src/components/ui/Answer.tsx`): la respuesta directa «En resumen» de cada ficha, con línea amarilla a la izquierda y texto grande.
- Focus: contorno claro de 3 px (grafito dentro de un bloque amarillo); selección amarilla.

## Cabecera y pie

- Cabecera grafito con la marca en claro, sin cinta: una línea fina aparece al hacer scroll. La barra de progreso amarilla de arriba es el único color.
- Pie grafito. Encima lleva la llamada a la consultoría en un bloque amarillo en todas las páginas salvo la portada y `/diagnostico`; las fichas no la repiten.

## Home (`src/app/(es)/page.tsx`)

Orden: Hero (H1, una frase, dos botones y un panel con cuatro cifras de casos y los logos) → 01 Qué automatizamos (lista de los cuatro trabajos con enlaces a sus piezas; el 04, responsable de IA externo, es la única fila amarilla) → 02 Cómo trabajamos (tres pasos en una fila; debajo, herramientas y guías en pequeño) → 03 Clientes (dos testimonios fijos, sin carrusel) → 04 Quién está detrás (con el enlace a la consultoría de Ávila, solo ES) → 05 Preguntas (cinco visibles) → Cierre amarillo. Fuera de la portada: ofertas, «Para quién», el carrusel de herramientas, las tarjetas de casos y la franja de Ávila. No añadir bloques ni párrafos: lo nuevo va a su página y la portada lo enlaza. Textos en `src/lib/portada.ts`; los trabajos y las preguntas salen de `content.ts`.

## Páginas interiores

- Cabecera común en `PageShell`: H1 con `.h-page`, entradilla y, en fichas y listados, el botón de la consultoría.
- Listados (`/servicios`, `/casos-de-exito`, `/soluciones`): bloques separados por línea fina. En `/servicios` cada trabajo lleva su número y rótulo («01 | Atender y agendar»), el resultado como titular y su cifra a la derecha. En `/casos-de-exito` la cifra de cada caso va en un panel de línea.
- Fichas: «En resumen» con `Answer`; vídeo (si lo hay, `src/lib/servicio-media.ts`) junto a «Qué consigues»; «Así funciona» en cuatro tarjetas con una línea andon arriba (rojo lo que llega, ámbar lo que hace el sistema, verde lo hecho) y la etiqueta «Ejemplo ilustrativo»; casos reales en filas separadas por línea; viñetas de «incluye» en verde andon.
- Herramientas (calculadoras y plantilla): campos con `.field`, resultado en un panel `bg-surface`. El presupuesto que se imprime es una hoja clara (`data-theme="light"`).
- Blog: artículo en una columna de 46rem, título grande, firma y fechas sobre una línea, cuerpo a 17 px.
- `Reveal` anima a estado final en 0 s con `prefers-reduced-motion`: el contenido nunca se queda oculto.

Lo que se repite o alarga va plegado (17-dic), con el mismo criterio que la
portada: las preguntas frecuentes en acordeón (`ui/Preguntas.tsx`), las guías
relacionadas en lista de títulos con el resto tras «Ver todas las guías»
(`ListaPlegada`), y en las fichas de servicio lo que incluye la operación
gestionada y los servicios que no son del mismo trabajo. Todo va en `<details>`,
así que sigue en el HTML. Listas de pasos, dolores, ofertas y servicios: filas
con línea fina, no tarjetas. Los casos se citan en resumen (cifra, una frase y
enlace); el reto y la solución completos viven en la página del caso. El precio
de una ficha va en un solo bloque «¿Cuánto cuesta?», con la oferta cerrada
dentro. No volver a abrirlo todo ni a tarjetas con descripción.

## Landings de campaña (`/l/<nicho>` y `/l/<servicio>`)

- Sin menú, pie ni chat (`PublicLayout` las detecta por la ruta): cabecera con la marca y un solo botón, pie legal mínimo.
- Todos los botones van a `#formulario`, que lleva el `DiagnosticForm` con `landing=<slug>`.
- Mismo sistema visual que la web, sin `Reveal`: todo visible desde el primer render.
- Por nicho (`src/lib/nichos.ts`, vista `NichoView`): titular, problemas en tarjetas con línea roja, qué automatizamos con línea verde (en las de control con cámaras, "Qué medimos"), servicios que lo componen y casos del sector. Las de cámaras (`/l/camaras-ia-<sector>`) llevan el bloque de privacidad y, la de restaurantes, el vídeo de simulación y la captura del panel del gerente (`panel`). Por servicio (`src/lib/landings.ts`, `LandingView`): titular propio y el resto de la ficha del servicio. Piezas comunes en `src/components/landing/Partes.tsx`.
