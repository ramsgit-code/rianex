"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";
import { RAIL, RAIL_ITEM } from "@/components/rail";

// "Qué hacemos": la oferta en tres pasos. El primero (gratis) va sobre cinta
// amarilla: es la acción principal de toda la web.
export function WhatWeDo() {
  const { lang, localize } = useLang();
  const o = home[lang].whatWeDo;

  return (
    <section id="que-hacemos" className="relative scroll-mt-20">
      <div className="tape" />
      <div className="section-wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="section-title lg:col-span-5">{o.title}</h2>
          <p className="measure text-pretty text-lg leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
            {o.lead}
          </p>
        </div>

        <ol className={`mt-10 sm:mt-12 ${RAIL} sm:grid-cols-1 sm:gap-0 lg:grid-cols-3`}>
          {o.steps.map((step, i) => {
            const free = i === 0;
            return (
              <li
                key={step.name}
                className={`${RAIL_ITEM} flex flex-col p-6 sm:p-9 ${
                  free
                    ? "bg-accent text-ink"
                    : "border-2 border-ink bg-white sm:border-t-0 lg:border-l-0 lg:border-t-2"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 font-display text-[13px] font-bold uppercase tracking-[0.08em]">
                  <span>{step.kicker}</span>
                  <span className={free ? "bg-ink px-2 py-1 text-accent" : "border-2 border-ink px-2 py-0.5"}>
                    {step.chip}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-3xl sm:mt-8 sm:text-4xl sm:leading-[0.95] font-extrabold uppercase leading-[0.95]">
                  {step.name}
                </h3>
                <p className={`mt-5 text-pretty leading-relaxed ${free ? "text-ink/85" : "text-foreground-muted"}`}>
                  {step.desc}
                </p>
                <ul className="mt-7 flex flex-col gap-3 border-t-2 border-ink pt-6">
                  {step.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] font-medium">
                      <Check size={18} className="mt-0.5 shrink-0" aria-hidden />
                      {pt}
                    </li>
                  ))}
                </ul>
                {step.cta && (
                  <Link href={localize("/diagnostico")} className="btn-primary mt-9 self-start">
                    {step.cta}
                    <ArrowRight size={17} aria-hidden />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>

        <ul className="mt-10 hidden flex-wrap gap-x-8 gap-y-3 border-t-2 border-ink pt-6 sm:flex">
          {o.links.map((l) => (
            <li key={l.href}>
              <Link
                href={localize(l.href)}
                className="inline-flex items-center gap-1 text-[15px] font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
              >
                {l.label}
                <ArrowRight size={14} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
