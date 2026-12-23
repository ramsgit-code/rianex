import { Plus } from "lucide-react";

// Piezas para acortar las páginas largas sin quitar nada del HTML: todo va en
// <details>, así que rastreadores y agentes lo leen igual (23-dic).

// Fila plegada del bloque «Más detalle». Grupo con nombre para que el «+» no
// gire por un <details> de dentro.
export function Plegado({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group/pleg border-t border-border [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-foreground transition-colors hover:text-accent-text sm:py-5">
        <h2 className="text-base font-semibold sm:text-lg">{title}</h2>
        <Plus size={22} aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open/pleg:rotate-45" />
      </summary>
      <div className="pb-8 pt-1">{children}</div>
    </details>
  );
}

// El bloque entero: una etiqueta pequeña y las filas plegadas debajo.
export function MasDetalle({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <p className="eyebrow">{label}</p>
      <div className="mt-4 border-b border-border">{children}</div>
    </section>
  );
}

// Lista numerada que enseña solo los títulos; la explicación de cada uno se
// abre al pulsar. Dos columnas en escritorio: cada celda lleva su línea arriba
// y la rejilla cierra abajo, así no se descuadra cuando una se abre.
export function ListaDetalle({ items }: { items: readonly { title: string; desc: string }[] }) {
  return (
    <ol className="grid items-start border-b border-border sm:grid-cols-2 sm:gap-x-10">
      {items.map((it, i) => (
        <li key={it.title}>
          <details className="group/it border-t border-border [&_summary::-webkit-details-marker]:hidden">
            <summary className="flex cursor-pointer list-none items-start gap-4 py-4 text-foreground transition-colors hover:text-accent-text">
              <span className="w-6 shrink-0 pt-[3px] font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="flex-1 font-semibold leading-snug">{it.title}</h3>
              <Plus size={18} aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open/it:rotate-45" />
            </summary>
            <p className="pb-5 pl-10 pr-6 text-sm leading-relaxed text-foreground-muted">{it.desc}</p>
          </details>
        </li>
      ))}
    </ol>
  );
}
