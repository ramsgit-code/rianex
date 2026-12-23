import { Plus } from "lucide-react";

// Preguntas frecuentes plegadas. Componente de servidor: cada respuesta va en
// un <details>, así que sigue en el HTML que leen los rastreadores y coincide
// con el FAQPage del JSON-LD, pero la página no enseña todas las respuestas a
// la vez. Mismo patrón que la portada (sections/Faq.tsx) con los colores de
// las páginas interiores.
function Pregunta({ f }: { f: { q: string; a: string } }) {
  return (
    <details className="group border-t border-border [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-foreground transition-colors hover:text-accent-text sm:py-5">
        <h3 className="text-base font-semibold sm:text-lg">{f.q}</h3>
        <Plus size={22} aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <p className="measure pb-6 text-[15px] leading-relaxed text-foreground-muted">{f.a}</p>
    </details>
  );
}

// `visibles` deja a la vista las primeras preguntas y pliega el resto bajo
// `more` (23-dic: fichas y ofertas más cortas). Todas siguen en el HTML.
export function Preguntas({
  items,
  visibles,
  more = "Ver las demás preguntas",
}: {
  items: readonly { q: string; a: string }[];
  visibles?: number;
  more?: string;
}) {
  const primeras = visibles ? items.slice(0, visibles) : items;
  const resto = visibles ? items.slice(visibles) : [];
  return (
    <>
      <div className="border-b border-border">
        {primeras.map((f) => (
          <Pregunta key={f.q} f={f} />
        ))}
      </div>
      {resto.length > 0 && (
        <details className="[&>summary::-webkit-details-marker]:hidden [&[open]>summary]:hidden">
          <summary className="mt-4 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
            {more}
          </summary>
          <div className="border-b border-border">
            {resto.map((f) => (
              <Pregunta key={f.q} f={f} />
            ))}
          </div>
        </details>
      )}
    </>
  );
}

// Lista corta de enlaces con el resto plegado. Todos los enlaces siguen en el
// HTML (los plegados van dentro de un <details>), así que el enlazado interno
// no cambia; solo deja de ocupar media página.
export function ListaPlegada<T>({
  items,
  visibles,
  more,
  render,
  className = "",
}: {
  items: readonly T[];
  visibles: number;
  more: string;
  render: (item: T) => React.ReactNode;
  className?: string;
}) {
  const resto = items.slice(visibles);
  return (
    <div className={className}>
      <ul className="flex flex-col divide-y divide-border border-y border-border">{items.slice(0, visibles).map(render)}</ul>
      {resto.length > 0 && (
        <details className="[&>summary::-webkit-details-marker]:hidden">
          <summary className="mt-4 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
            {more}
          </summary>
          <ul className="mt-4 flex flex-col divide-y divide-border border-y border-border">{resto.map(render)}</ul>
        </details>
      )}
    </div>
  );
}
