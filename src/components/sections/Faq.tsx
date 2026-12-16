"use client";

import { Plus } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";

// «05 | Preguntas»: la portada enseña las cinco primeras, que son las que
// responden a lo que se busca sobre automatización con IA (qué es, qué se
// puede automatizar, qué hace una agencia, cuánto cuesta, cuánto tarda). El
// resto queda plegado en un <details>: sigue en el HTML, así que coincide con
// el FAQPage del JSON-LD. El orden se decide en content.ts (faq.items).
const VISIBLES = 5;

export function Faq() {
  const { c, lang } = useLang();
  const f = c.faq;
  const k = portada[lang].faq;

  const pregunta = (item: { q: string; a: string }) => (
    <details key={item.q} className="group border-t border-background/20 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-base font-semibold transition-colors hover:text-accent sm:text-lg">
        {item.q}
        <Plus
          size={22}
          aria-hidden
          className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45"
        />
      </summary>
      <p className="measure pb-6 text-[16px] leading-relaxed text-background/75">{item.a}</p>
    </details>
  );

  return (
    <section className="border-t border-background/15">
      <div className={`${WRAP} grid grid-cols-1 gap-10 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <SectionLabel n="05">{k.label}</SectionLabel>
          <h2 className="mt-6 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.03em]">{k.title}</h2>
        </div>

        <div className="lg:col-span-8">
          <div className="border-b border-background/20">{f.items.slice(0, VISIBLES).map(pregunta)}</div>
          {f.items.length > VISIBLES && (
            <details className="[&>summary::-webkit-details-marker]:hidden">
              <summary className="mt-5 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                {k.more}
              </summary>
              <div className="mt-5 border-b border-background/20">{f.items.slice(VISIBLES).map(pregunta)}</div>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
