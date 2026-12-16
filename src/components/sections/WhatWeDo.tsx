"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";

// «02 | Cómo trabajamos»: tres pasos en una fila, una frase cada uno. El
// primero, el gratuito, lleva la raya amarilla y el botón: es la acción
// principal de toda la web. Debajo, en pequeño, las herramientas y las guías
// (la de automatización de procesos es la que posiciona el término general).
export function WhatWeDo() {
  const { lang, localize } = useLang();
  const o = portada[lang].steps;

  return (
    <section id="que-hacemos" className="scroll-mt-20 border-t border-background/15">
      <div className={WRAP}>
        <SectionLabel n="02">{o.label}</SectionLabel>
        <h2 className={`${H2} mt-6 max-w-[22ch]`}>{o.title}</h2>

        <ol className="mt-12 grid grid-cols-1 gap-10 sm:mt-16 lg:grid-cols-3 lg:gap-12">
          {o.items.map((step, i) => (
            <li key={step.name} className={`border-t-2 pt-6 ${i === 0 ? "border-accent" : "border-background/25"}`}>
              <p className="flex items-center justify-between gap-4 font-display text-[13px] font-bold uppercase tracking-[0.14em]">
                <span className="tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-background/60">{step.chip}</span>
              </p>
              <h3 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">{step.name}</h3>
              <p className="mt-3 text-pretty leading-relaxed text-background/70">{step.desc}</p>
              {i === 0 && (
                <Link href={localize("/diagnostico")} className="btn-tape mt-7 hover:bg-background hover:text-ink">
                  {o.cta}
                  <ArrowRight size={17} aria-hidden />
                </Link>
              )}
            </li>
          ))}
        </ol>

        <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-background/15 pt-8 text-[15px] sm:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <dt className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-background/50">{o.toolsLabel}</dt>
            <dd className="mt-2 leading-relaxed text-background/75">{o.tools}</dd>
          </div>
          <div className="lg:col-span-7">
            <dt className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-background/50">{o.linksLabel}</dt>
            <dd className="mt-2 flex flex-col gap-x-7 gap-y-2 sm:flex-row sm:flex-wrap">
              {o.links.map((l) => (
                <Link
                  key={l.href}
                  href={localize(l.href)}
                  className="font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  {l.label}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
