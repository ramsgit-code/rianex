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
//
// El trabajo 04, responsable de IA externo, va destacado en un bloque grafito
// a todo el ancho (petición de Ramiro del 16-dic): es lo que Rianex hace en
// Tribeca Media y en Growth4U. Su titular promete tres cosas y debajo hay una
// cifra de caso por cada una (`home.services.featured`). El botón lleva a la
// consultoría gratuita, como el resto de la portada.

export function Services() {
  const { lang, c, localize } = useLang();
  const k = home[lang].services;
  const f = k.featured;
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
          {jobs.map((job, n) => {
            const num = String(n + 1).padStart(2, "0");

            if (job.id === "responsable") {
              return (
                <li key={job.id} id={`r-${job.id}`} className="scroll-mt-20 border-t-2 border-ink">
                  <div className="-mx-5 bg-ink px-5 py-9 text-background sm:mx-0 sm:px-9 sm:py-12 lg:px-12 lg:py-14">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
                      <div className="lg:col-span-8">
                        <p className="inline-flex items-center gap-2.5 bg-accent px-3 py-1.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-ink sm:text-base">
                          <span className="tabular-nums text-ink/60">{num}</span>
                          {job.title}
                        </p>
                        <h3 className="mt-4 text-balance font-display text-[clamp(2.25rem,5.4vw,4.75rem)] font-extrabold uppercase leading-[0.88]">
                          {job.result}
                        </h3>
                      </div>
                      <p className="text-pretty leading-relaxed text-background/80 lg:col-span-4">{f.audience}</p>
                    </div>

                    <ul className="mt-7 grid grid-cols-1 border-t border-background/25 sm:mt-12 lg:grid-cols-3">
                      {f.proofs.map((p, i) => (
                        <li
                          key={p.claim}
                          className={`border-background/25 ${i > 0 ? "border-t lg:border-l lg:border-t-0" : ""}`}
                        >
                          {/* En el móvil la cifra va a la izquierda y el texto a su lado,
                              para que las tres pruebas no ocupen tres pantallas. */}
                          <Link
                            href={localize(p.href)}
                            className={`group flex h-full gap-5 py-6 lg:flex-col lg:gap-0 lg:py-8 ${i > 0 ? "lg:pl-8" : ""} ${i < f.proofs.length - 1 ? "lg:pr-8" : ""}`}
                          >
                            <span className="w-[6.5rem] shrink-0 whitespace-nowrap font-display text-6xl font-extrabold leading-[0.85] tabular-nums text-accent lg:order-2 lg:mt-5 lg:w-auto lg:text-8xl">
                              {p.metric}
                            </span>
                            <span className="flex min-w-0 flex-col lg:contents">
                              <span className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-background/60 lg:order-1">
                                {p.claim}
                              </span>
                              <span className="mt-2 text-[15px] leading-snug text-background/80 lg:order-3 lg:mt-4">{p.label}</span>
                              <span className="mt-auto flex items-center gap-1 pt-4 font-display text-lg font-extrabold uppercase leading-none group-hover:text-accent lg:order-4 lg:pt-5">
                                {p.client}
                                <ArrowUpRight size={16} aria-hidden />
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col gap-5 border-t border-background/25 pt-7 sm:flex-row sm:items-center sm:gap-8 lg:mt-2 lg:pt-8">
                      <Link
                        href={localize("/diagnostico")}
                        className="btn-tape self-start hover:bg-background hover:text-ink sm:self-auto"
                      >
                        {f.cta}
                        <ArrowRight size={17} aria-hidden />
                      </Link>
                      <Link
                        href={`${localize("/servicios")}#${job.id}`}
                        className="inline-flex items-center gap-1.5 self-start font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent sm:self-auto"
                      >
                        {k.see}
                        <ArrowRight size={15} aria-hidden />
                      </Link>
                    </div>
                  </div>
                </li>
              );
            }

            return (
              <li key={job.id} id={`r-${job.id}`} className="scroll-mt-20 border-t-2 border-ink">
                <Link
                  href={`${localize("/servicios")}#${job.id}`}
                  className="group grid grid-cols-1 gap-5 py-8 sm:py-10 lg:grid-cols-12 lg:items-end lg:gap-10"
                >
                  <div className="lg:col-span-8">
                    <p className="inline-flex items-center gap-2.5 bg-ink px-3 py-1.5 font-display text-sm font-bold uppercase tracking-[0.06em] text-accent sm:text-base">
                      <span className="tabular-nums text-background/60">{num}</span>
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
            );
          })}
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
