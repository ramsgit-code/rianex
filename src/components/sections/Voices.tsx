"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";
import type { TestimonialItem } from "@/components/sections/Testimonials";

// «03 | Clientes»: dos testimonios publicados, tal cual están en la base de
// datos, sin carrusel. Las cifras de los casos van en el hero; aquí solo
// hablan los clientes. Sin testimonios (o sin base de datos) no se pinta.
export function Voices({ items }: { items: TestimonialItem[] }) {
  const { lang, localize } = useLang();
  const k = portada[lang].voices;
  const two = items.slice(0, 2);
  if (two.length === 0) return null;

  return (
    <section id="casos" className="scroll-mt-20 border-t border-background/15">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel n="03">{k.label}</SectionLabel>
            <h2 className={`${H2} mt-6`}>{k.title}</h2>
          </div>
          <Link
            href={localize("/casos-de-exito")}
            className="inline-flex items-center gap-1.5 self-start font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent sm:self-auto"
          >
            {k.cta}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-2 lg:gap-16">
          {two.map((t) => {
            const quote = lang === "en" && t.quoteEn ? t.quoteEn : t.quote;
            const role = lang === "en" && t.roleEn ? t.roleEn : t.role;
            return (
              <li key={t.id}>
                <figure className="border-l-2 border-accent pl-6 sm:pl-8">
                  <blockquote className="text-pretty text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
                    «{quote}»
                  </blockquote>
                  <figcaption className="mt-6 text-sm text-background/70">
                    <span className="font-semibold text-background">{t.name}</span>
                    {(role || t.company) && <span> · {[role, t.company].filter(Boolean).join(", ")}</span>}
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
