"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";

// «01 | Qué automatizamos»: los cuatro trabajos en una lista numerada. Cada
// fila es el nombre, su resultado en una frase y los enlaces a sus piezas
// (fichas de /servicios). El detalle, las cifras y el precio viven dentro.
// El grupo `extra` (cámaras, formación, Kit IA) no sale aquí.
//
// El trabajo 04, responsable de IA externo, es la única fila en amarillo
// (petición de Ramiro del 16-dic: es lo que hace en Tribeca Media y en
// Growth4U y es el que más tiene que pesar). No devolverlo a una fila más.
export function Services() {
  const { lang, c, localize } = useLang();
  const k = portada[lang].jobs;
  const jobs = c.servicios.groups.filter((g) => !g.extra);

  return (
    <section id="servicios" className="scroll-mt-20 border-t border-background/15">
      <div className={WRAP}>
        <SectionLabel n="01">{k.label}</SectionLabel>
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className={`${H2} lg:col-span-7`}>{k.title}</h2>
          <p className="max-w-[34rem] text-pretty text-lg leading-relaxed text-background/70 lg:col-span-5">{k.lead}</p>
        </div>

        <ol className="mt-12 sm:mt-16">
          {jobs.map((job, n) => {
            const num = String(n + 1).padStart(2, "0");
            const top = job.id === "responsable";
            const pieces = k.pieces[job.id] ?? [];
            return (
              <li
                key={job.id}
                id={`r-${job.id}`}
                className={`scroll-mt-20 ${
                  top ? "-mx-5 bg-accent px-5 text-ink sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10" : "border-t border-background/15"
                }`}
              >
                <div className={`grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10 ${top ? "py-9 sm:py-11" : "py-8 sm:py-10"}`}>
                  <div className="lg:col-span-5">
                    <p className={`font-display text-[13px] font-bold tabular-nums tracking-[0.14em] ${top ? "text-ink/70" : "text-accent"}`}>
                      {num}
                      {top && <span className="ml-3 uppercase">{k.featured.badge}</span>}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.025em]">
                      <Link href={`${localize("/servicios")}#${job.id}`} className={top ? "hover:underline" : "hover:text-accent"}>
                        {job.title}
                      </Link>
                    </h3>
                  </div>
                  <div className="lg:col-span-7">
                    <p className={`max-w-[38rem] text-pretty text-lg leading-relaxed ${top ? "font-semibold" : "text-background/75"}`}>
                      {job.result}
                    </p>
                    {top && <p className="mt-3 max-w-[38rem] text-pretty leading-relaxed text-ink/80">{k.featured.note}</p>}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {(top ? [...pieces, k.featured.link] : pieces).map((p) => (
                        <li key={p.href}>
                          <Link
                            href={localize(p.href)}
                            className={`inline-flex min-h-[2.5rem] items-center gap-1.5 border px-3.5 py-2 text-sm font-semibold transition-colors ${
                              top
                                ? "border-ink/40 hover:border-ink hover:bg-ink hover:text-accent"
                                : "border-background/25 text-background/90 hover:border-accent hover:text-accent"
                            }`}
                          >
                            {p.label}
                            <ArrowRight size={14} aria-hidden className="shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {top && (
                      <Link href={localize("/diagnostico")} className="btn-primary mt-7 hover:bg-background hover:text-ink">
                        {k.featured.cta}
                        <ArrowRight size={17} aria-hidden />
                      </Link>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <Link
            href={localize("/servicios")}
            className="inline-flex items-center gap-1.5 self-start font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            {k.all}
            <ArrowRight size={15} aria-hidden />
          </Link>
          <p className="text-sm text-background/60">{c.servicios.workPrice}</p>
        </div>
      </div>
    </section>
  );
}
