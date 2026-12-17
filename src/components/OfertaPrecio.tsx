import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Lang } from "@/lib/i18n";
import { precioTexto, type Oferta } from "@/lib/ofertas";

// Bloque de precio para fichas de sector y de servicio: la oferta cerrada
// equivalente, con precio y plazo de la fuente única (ofertas.ts), enlazada
// a su ancla en /ofertas. Si no hay oferta equivalente, precio de partida
// general ya publicado (implementacion de 5.000 a 25.000 €) y enlace a /ofertas.
// Sin cifras nuevas: todo sale de lo que la web ya publica.

const T = {
  es: {
    title: "¿Cuánto cuesta? Precio publicado",
    compact: ["Oferta con precio cerrado", "Ofertas con precio cerrado"],
    timeline: "Plazo",
    general:
      "No hay una oferta cerrada para este caso concreto, así que el precio se cierra por escrito tras la consultoría gratuita. Como referencia publicada: la implementación completa va de 5.000 € a 25.000 € + IVA según el alcance.",
    generalLink: "Ver las once ofertas con precio publicado",
    note: "Precios sin IVA. El precio exacto se confirma por escrito antes de empezar, tras la consultoría gratuita de 30 minutos.",
  },
  en: {
    title: "What does it cost? Published price",
    compact: ["Fixed-price offer", "Fixed-price offers"],
    timeline: "Timeline",
    general:
      "There is no fixed-price offer for this exact case, so the price is agreed in writing after the free consultation. Published reference: a full implementation runs from €5,000 to €25,000 + VAT depending on scope.",
    generalLink: "See the eleven offers with published prices",
    note: "Prices exclude VAT. The exact price is confirmed in writing before starting, after the free 30-minute consultation.",
  },
} as const;

export function OfertaPrecio({ ofertas, lang, compact = false }: { ofertas: Oferta[]; lang: Lang; compact?: boolean }) {
  const t = T[lang];
  const href = (p: string) => localizePath(p, lang);

  // Dentro del bloque «¿Cuánto cuesta?» de una ficha de servicio: sin titular
  // propio (era un segundo «¿Cuánto cuesta?» seguido) y en una línea por oferta.
  if (compact) {
    if (ofertas.length === 0) return null;
    return (
      <div className="mt-5 border-t border-border pt-4">
        <h3 className="eyebrow">{t.compact[ofertas.length > 1 ? 1 : 0]}</h3>
        <ul className="mt-1 flex flex-col divide-y divide-border">
          {ofertas.map((o) => (
            <li key={o.slug}>
              <Link href={`${href("/ofertas")}#${o.slug}`} className="group flex items-start justify-between gap-4 py-3">
                <span>
                  <span className="block font-semibold text-foreground group-hover:text-accent-text">{o[lang].name}</span>
                  <span className="mt-0.5 block text-sm text-foreground-muted">
                    {precioTexto(o, lang)} · {t.timeline.toLowerCase()} {o[lang].timeline.toLowerCase()}
                  </span>
                </span>
                <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <section>
      <h2 className="h-section text-foreground">
        {t.title}
      </h2>
      {ofertas.length > 0 ? (
        <ul className="mt-6 grid gap-x-10 border-t border-border md:grid-cols-2">
          {ofertas.map((o) => (
            <li key={o.slug} className="border-b border-border">
              <Link href={`${href("/ofertas")}#${o.slug}`} className="group flex h-full items-start justify-between gap-4 py-4">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-accent-text">{o[lang].name}</h3>
                  <p className="mt-1 font-semibold text-foreground">{precioTexto(o, lang)}</p>
                  <p className="mt-0.5 text-sm text-foreground-muted">
                    {t.timeline}: {o[lang].timeline}
                  </p>
                </div>
                <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-6">
          <p className="text-sm leading-relaxed text-foreground-muted">{t.general}</p>
          <Link
            href={href("/ofertas")}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
          >
            {t.generalLink}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      )}
      <p className="mt-3 text-xs text-foreground-muted">{t.note}</p>
    </section>
  );
}

/** Respuesta de FAQ de coste coherente con el bloque anterior. */
export function faqCoste(ofertas: Oferta[], lang: Lang): { q: string; a: string } {
  const t = T[lang];
  if (ofertas.length === 0) {
    return {
      q: lang === "es" ? "¿Cuánto cuesta?" : "What does it cost?",
      a: t.general,
    };
  }
  const detalle = ofertas
    .map((o) => `${o[lang].name}: ${precioTexto(o, lang)}, ${o[lang].timeline.toLowerCase()}`)
    .join("; ");
  return {
    q: lang === "es" ? "¿Cuánto cuesta?" : "What does it cost?",
    a:
      lang === "es"
        ? `Hay precio publicado: ${detalle}. Precios sin IVA; el exacto se confirma por escrito tras la consultoría gratuita de 30 minutos.`
        : `There is a published price: ${detalle}. Prices exclude VAT; the exact price is confirmed in writing after the free 30-minute consultation.`,
  };
}
