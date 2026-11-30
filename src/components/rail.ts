// En src/components y no en src/lib: Tailwind solo genera las clases de los
// ficheros que lee (tailwind.config.ts, content).

// Carril horizontal solo en móvil (por debajo de sm). En vez de apilar las
// tarjetas una debajo de otra, se deslizan de lado con scroll snap y asoma la
// siguiente para que se vea que hay más. Desde sm vuelve a ser rejilla: cada
// lista añade sus propias columnas con sm:/lg:grid-cols-*. Todo el contenido
// sigue en el HTML, solo cambia la disposición.
//
// -mx-5/px-5 deshacen el padding de .section-wide para que el carril llegue
// al borde de la pantalla y la primera tarjeta siga alineada con el texto.
export const RAIL =
  "no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0";

export const RAIL_ITEM = "w-[84%] shrink-0 snap-start sm:w-auto sm:shrink";
