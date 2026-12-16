"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";

// Casos propios en producción. Hospital Capilar es de Growth4U: fuera.
// Desde el 16-dic-2026 cada tarjeta abre con la cifra del caso; el relato de
// lo que se construyó vive en la ficha del caso, no en la portada.
export function Cases() {
  const { lang, c, localize } = useLang();
  const k = home[lang].cases;
  const items = c.cases.items.filter((i) => i.slug !== "hospital-capilar");

  return (
    <section id="casos" className="relative bg-ink text-background">
      <div className="section-wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-balance font-display text-4xl font-extrabold uppercase leading-[0.95] md:text-6xl">
              {k.title}
            </h2>
            <p className="mt-4 text-lg text-background/75">{k.lead}</p>
          </div>
          <Link href={localize("/casos-de-exito")} className="btn-tape shrink-0 self-start whitespace-nowrap sm:self-auto">
            {k.cta}
            <ArrowRight size={17} aria-hidden />
          </Link>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-px bg-background/15 sm:mt-12 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug} className="bg-ink">
              <Link
                href={localize(`/casos-de-exito/${item.slug}`)}
                className="group flex h-full flex-col p-6 transition-colors hover:bg-[#1F2226] sm:p-8"
              >
                <p className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-background/60">
                  {item.sector}
                </p>
                <p className="mt-6 whitespace-nowrap font-display text-7xl font-extrabold leading-[0.85] tabular-nums text-accent sm:text-8xl">
                  {item.metric}
                </p>
                <p className="mt-4 max-w-[30ch] text-[15px] leading-snug text-background/80">{item.metricLabel}</p>
                <div className="mt-auto flex items-end justify-between gap-4 pt-8">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold uppercase leading-none sm:text-3xl">{item.client}</h3>
                    <p className="mt-1.5 text-sm font-medium text-background/70">{item.tag}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border-2 border-background/40 transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight size={20} aria-hidden />
                    <span className="sr-only">{k.read}</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
