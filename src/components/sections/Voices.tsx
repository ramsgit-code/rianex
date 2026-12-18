"use client";

import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";
import { RESENAS, SORTLIST, notaMedia } from "@/lib/resenas";

// «03 | Clientes»: las tres reseñas de Sortlist, fijas en src/lib/resenas.ts.
// Cada una con el proyecto que hicimos, para que la frase tenga contexto.
export function Voices() {
  const { lang } = useLang();
  const k = portada[lang].voices;

  return (
    <section id="casos" className="scroll-mt-20 border-t border-paper/15">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel n="03">{k.label}</SectionLabel>
            <h2 className={`${H2} mt-6`}>{k.title}</h2>
          </div>
          <a
            href={SORTLIST}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 self-start font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent sm:self-auto"
          >
            {k.cta.replace("{nota}", notaMedia(lang)).replace("{n}", String(RESENAS.length))}
            <ArrowUpRight size={15} aria-hidden />
          </a>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-3 lg:gap-12">
          {RESENAS.map((r) => {
            const t = r[lang];
            return (
              <li key={r.id}>
                <figure className="flex h-full flex-col border-l-2 border-accent pl-6">
                  <p className="text-sm text-paper/60">{t.proyecto}</p>
                  <blockquote className="mt-4 flex-1 text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
                    «{t.cita}»
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-paper/70">
                    <span className="font-semibold text-paper">{r.nombre}</span>
                    <span> · {t.cargo}, {r.empresa}</span>
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
