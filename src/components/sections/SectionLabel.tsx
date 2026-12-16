// Rótulo numerado de cada sección de la portada: «01 | Qué automatizamos».
// Es lo único en mayúsculas de la página, junto con las cifras.
export function SectionLabel({ n, children, tone = "dark" }: { n: string; children: React.ReactNode; tone?: "dark" | "tape" }) {
  const dark = tone === "dark";
  return (
    <p
      className={`flex items-center gap-3 font-display text-[13px] font-bold uppercase tracking-[0.14em] ${
        dark ? "text-background/60" : "text-ink/70"
      }`}
    >
      <span className={`tabular-nums ${dark ? "text-accent" : "text-ink"}`}>{n}</span>
      <span aria-hidden className={`h-4 w-px ${dark ? "bg-background/30" : "bg-ink/40"}`} />
      {children}
    </p>
  );
}

/** Titular de sección: minúscula, ancho normal y tamaño contenido. */
export const H2 = "text-balance text-[clamp(1.9rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em]";

/** Caja de sección: mismo ancho que el resto de la web, más aire vertical. */
export const WRAP = "mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28";
