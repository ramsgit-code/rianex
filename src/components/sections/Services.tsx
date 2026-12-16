"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";

// "Servicios por resultados" en la home (16-dic-2026, service as software),
// justo debajo del hero: franja amarilla con los cuatro trabajos titulados por
// su RESULTADO en letra grande y la cifra de un caso propio publicado (nunca
// cifras sin caso). Lo demás (qué medimos, piezas, precio, «Para empezar»)
// vive en /servicios: la home solo tiene que dejar claro qué compras.
// El grupo `extra` (cámaras, formación, Kit IA) no sale aquí.

export function Services() {
  const { lang, c, localize } = useLang();
  const k = home[lang].services;
  const s = c.servicios;
  const jobs = s.groups.filter((g) => !g.extra);

  return (
    <section id="servicios" className="relative scroll-mt-20 bg-accent text-ink">
      <div className="section-wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.86] lg:col-span-7">
            {k.title}
          </h2>
          <p className="measure text-pretty text-lg leading-relaxed text-ink/80 lg:col-span-5">{k.lead}</p>
        </div>

        <ol className="mt-10 border-b-2 border-ink sm:mt-16">
          {jobs.map((job, n) => (
            <li key={job.id} id={`r-${job.id}`} className="scroll-mt-20 border-t-2 border-ink">
              <Link
                href={`${localize("/servicios")}#${job.id}`}
                className="group grid grid-cols-1 gap-5 py-8 sm:py-10 lg:grid-cols-12 lg:items-end lg:gap-10"
              >
                <div className="lg:col-span-8">
                  <p className="inline-flex items-center gap-2.5 bg-ink px-3 py-1.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-accent sm:text-base">
                    <span className="tabular-nums text-background/60">{String(n + 1).padStart(2, "0")}</span>
                    {job.title}
                  </p>
                  <h3 className="mt-4 text-balance font-display text-[clamp(2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.9] transition-transform duration-300 group-hover:translate-x-1">
                    {job.result}
                  </h3>
                </div>
                <div className="flex items-end justify-between gap-6 lg:col-span-4">
                  {job.proof && (
                    <p className="flex flex-col gap-2">
                      <span className="whitespace-nowrap font-display text-5xl font-extrabold leading-none tabular-nums sm:text-6xl">
                        {job.proof.metric}
                      </span>
                      <span className="text-sm leading-snug text-ink/80">
                        {job.proof.label}
                        <span className="mt-1 block font-semibold text-ink">{job.proof.client}</span>
                      </span>
                    </p>
                  )}
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center border-2 border-ink transition-colors group-hover:bg-ink group-hover:text-accent">
                    <ArrowUpRight size={22} aria-hidden />
                    <span className="sr-only">{k.see}</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:gap-8">
          <Link href={localize("/servicios")} className="btn-primary">
            {k.all}
            <ArrowRight size={17} aria-hidden />
          </Link>
          <p className="text-sm font-semibold">{s.workPrice}</p>
        </div>
      </div>
    </section>
  );
}
