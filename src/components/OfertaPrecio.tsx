import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Lang } from "@/lib/i18n";
import { precioTexto, type Oferta } from "@/lib/ofertas";

// Bloque de precio para fichas de sector y de servicio: la oferta cerrada
// equivalente, con precio y plazo de la fuente única (ofertas.ts), enlazada
// a su ancla en /ofertas. Si no hay oferta equivalente, precio de partida
// general ya publicado (discovery desde 1.500 €) y enlace a /ofertas.
// Sin cifras nuevas: todo sale de lo que la web ya publica.

const T = {
  es: {
    title: "¿Cuánto cuesta? Precio publicado",
    timeline: "Plazo",
    see: "Ver la oferta completa",
    general:
      "No hay una oferta cerrada para este caso concreto, así que el precio se cierra por escrito tras la consultoría gratuita. Como referencia publicada: el discovery arranca en 1.500 € + IVA y la implementación completa va de 5.000 € a 25.000 € + IVA según el alcance.",
    generalLink: "Ver las once ofertas con precio publicado",
    note: "Precios sin IVA. El precio exacto se confirma por escrito antes de empezar, tras la consultoría gratuita de 30 minutos.",
  },
  en: {
    title: "What does it cost? Published price",
    timeline: "Timeline",
    see: "See the full offer",
    general:
      "There is no fixed-price offer for this exact case, so the price is agreed in writing after the free consultation. Published reference: discovery starts at €1,500 + VAT and a full implementation runs from €5,000 to €25,000 + VAT depending on scope.",
    generalLink: "See the eleven offers with published prices",
    note: "Prices exclude VAT. The exact price is confirmed in writing before starting, after the free 30-minute consultation.",
  },
} as const;

export function OfertaPrecio({ ofertas, lang }: { ofertas: Oferta[]; lang: Lang }) {
  const t = T[lang];
  const href = (p: string) => localizePath(p, lang);

  return (
    <section>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">
        {t.title}
      </h2>
      {ofertas.length > 0 ? (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {ofertas.map((o) => (
            <li key={o.slug}>
              <Link href={`${href("/ofertas")}#${o.slug}`} className="card group block h-full">
                <h3 className="font-semibold text-foreground group-hover:text-accent-text">
                  {o[lang].name}
                </h3>
                <p className="mt-2 text-lg font-semibold text-foreground">{precioTexto(o, lang)}</p>
                <p className="mt-1 text-sm text-foreground-muted">
                  {t.timeline}: {o[lang].timeline}. {o[lang].forWho}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 group-hover:text-accent-text">
                  {t.see}
                  <ArrowRight size={15} aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="card mt-6">
          <p className="text-sm leading-relaxed text-foreground-muted">{t.general}</p>
          <Link
            href={href("/ofertas")}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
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
