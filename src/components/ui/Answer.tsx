// Respuesta directa al principio de una ficha: lo primero que extrae un
// buscador o un asistente. Línea amarilla a la izquierda y texto grande, sin
// caja: el único bloque amarillo de la página es la llamada del pie.
//
// Desde el 23-dic (Ramiro: «necesito menos texto») solo se ve la primera
// frase; el resto queda plegado en un <details>, así que sigue en el HTML que
// leen buscadores y asistentes.
const CORTE = /(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/;

function partir(texto: string): [string, string] {
  const frases = texto.split(CORTE);
  // Una primera frase muy corta no dice nada sola: se le suma la segunda.
  const n = frases[0].length < 70 ? 2 : 1;
  // Si con eso ya se ve todo, no hay nada que plegar.
  if (n >= frases.length) return [texto, ""];
  return [frases.slice(0, n).join(" "), frases.slice(n).join(" ")];
}

export function Answer({
  label,
  children,
  more = "Leer más",
}: {
  label: string;
  children: React.ReactNode;
  more?: string;
}) {
  const [visible, resto] = typeof children === "string" ? partir(children) : [children, ""];
  return (
    <section className="border-l-2 border-accent pl-5 sm:pl-7">
      <p className="eyebrow">{label}</p>
      <p className="mt-3 max-w-[46rem] text-pretty text-lg leading-relaxed text-foreground sm:text-xl sm:leading-relaxed">
        {visible}
      </p>
      {resto && (
        <details className="mt-3 [&>summary::-webkit-details-marker]:hidden [&[open]>summary]:hidden">
          <summary className="inline-flex cursor-pointer list-none text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
            {more}
          </summary>
          <p className="max-w-[46rem] text-pretty leading-relaxed text-foreground-muted">{resto}</p>
        </details>
      )}
    </section>
  );
}
