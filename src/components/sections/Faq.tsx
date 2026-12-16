"use client";

import { Plus } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";

// La home enseña las primeras preguntas; el resto queda plegado en un
// <details> (sigue en el HTML, así que coincide con el FAQPage del JSON-LD).
const VISIBLES = 6;

export function Faq() {
  const { c, lang } = useLang();
  const f = c.faq;

  const pregunta = (item: { q: string; a: string }) => (
    <details key={item.q} className="group border-t-2 border-ink [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-base font-semibold sm:py-5 sm:text-lg text-foreground transition-colors hover:text-accent-text">
        {item.q}
        <Plus
          size={22}
          aria-hidden
          className="mt-0.5 shrink-0 transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <p className="measure pb-6 text-[16px] leading-relaxed text-foreground-muted">{item.a}</p>
    </details>
  );

  return (
    <section className="relative">
      <div className="tape" />
      <div className="section-wide grid grid-cols-1 gap-10 lg:grid-cols-12">
        <h2 className="section-title lg:col-span-4">{home[lang].faqTitle}</h2>

        <div className="lg:col-span-8">
          <div className="border-b-2 border-ink">{f.items.slice(0, VISIBLES).map(pregunta)}</div>
          {f.items.length > VISIBLES && (
            <details className="[&>summary::-webkit-details-marker]:hidden">
              <summary className="mt-5 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text">
                {home[lang].faqMore}
              </summary>
              <div className="mt-5 border-b-2 border-ink">{f.items.slice(VISIBLES).map(pregunta)}</div>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
