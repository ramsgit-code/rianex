"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";

// "Cómo trabajamos": tres pasos con el número en grande y una frase cada uno.
// Hasta el 16-dic-2026 cada paso llevaba un párrafo y tres puntos, y en el
// móvil iban en un carrusel que cortaba las tarjetas; ahora van apilados. El
// primero, el gratuito, va en grafito con el botón: es la acción principal de
// toda la web. El detalle de cada paso vive en /servicios y en las preguntas.
export function WhatWeDo() {
  const { lang, localize } = useLang();
  const o = home[lang].whatWeDo;

  return (
    <section id="que-hacemos" className="relative scroll-mt-20">
      <div className="section-wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="font-display font-extrabold uppercase lg:col-span-7">
            <span className="block text-[13px] tracking-[0.08em] text-foreground-muted sm:text-sm">{o.kicker}</span>{" "}
            <span className="mt-3 block text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.86]">{o.title}</span>
          </h2>
          <p className="measure text-pretty text-lg leading-relaxed text-foreground-muted lg:col-span-5">{o.lead}</p>
        </div>

        <ol className="mt-10 grid grid-cols-1 border-2 border-ink sm:mt-14 lg:grid-cols-3">
          {o.steps.map((step, i) => {
            const free = i === 0;
            return (
              <li
                key={step.name}
                className={`flex flex-col p-6 sm:p-9 ${i > 0 ? "border-t-2 border-ink lg:border-l-2 lg:border-t-0" : ""} ${
                  free ? "bg-ink text-background" : "bg-white"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden
                    className={`font-display text-[clamp(5rem,10vw,9rem)] font-extrabold leading-[0.78] tabular-nums ${free ? "text-accent" : ""}`}
                  >
                    {i + 1}
                  </span>
                  <span
                    className={`font-display text-[13px] font-bold uppercase tracking-[0.08em] ${
                      free ? "bg-accent px-2 py-1 text-ink" : "border-2 border-ink px-2 py-0.5"
                    }`}
                  >
                    {step.chip}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl">
                  {step.name}
                </h3>
                <p className={`mt-4 text-pretty leading-relaxed ${free ? "text-background/80" : "text-foreground-muted"}`}>
                  {step.desc}
                </p>
                {step.cta && (
                  <Link href={localize("/diagnostico")} className="btn-tape mt-8 self-start">
                    {step.cta}
                    <ArrowRight size={17} aria-hidden />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        <p className="mt-8 flex flex-col gap-x-8 gap-y-3 text-[15px] sm:flex-row sm:flex-wrap sm:items-baseline">
          <span className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-foreground-muted">
            {o.linksLabel}
          </span>
          {o.links.map((l) => (
            <Link
              key={l.href}
              href={localize(l.href)}
              className="inline-flex items-center gap-1 font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
            >
              {l.label}
              <ArrowRight size={14} aria-hidden className="shrink-0" />
            </Link>
          ))}
        </p>
      </div>
    </section>
  );
}
