"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";

// "Servicios por resultados" en la home desde el 16-dic-2026 (service as
// software), justo debajo del hero: no es un catálogo, son los cuatro
// trabajos que hacemos por el cliente, titulados por su RESULTADO, con la
// cifra de un caso propio publicado (nunca cifras sin caso), qué medimos cada
// mes y con qué piezas (las fichas de /servicios) lo hacemos; el precio se
// cierra en la consultoría. Los grupos
// vienen de content.ts (servicios.groups); el grupo `extra` (cámaras,
// formación y Kit IA) no sale aquí, solo en /servicios y en el pie.

export function Services() {
  const { lang, c, localize } = useLang();
  const k = home[lang].services;
  const s = c.servicios;
  const jobs = s.groups.filter((g) => !g.extra);
  const title = (slug: string) => s.items.find((i) => i.slug === slug)?.title;

  return (
    <section id="servicios" className="relative scroll-mt-20 bg-white">
      <div className="tape" />
      <div className="section-wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="section-title lg:col-span-5">{k.title}</h2>
          <p className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg lg:col-span-7 lg:self-end sm:leading-relaxed">
            {k.lead}
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-5 sm:mt-14 lg:grid-cols-2">
          {jobs.map((job, n) => (
            <li key={job.id} className="flex flex-col border-2 border-ink bg-background">
              <div className="p-5 sm:p-8">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                  {s.job} {String(n + 1).padStart(2, "0")} · {job.title}
                </p>
                {/* El resultado es el titular: lo que el cliente compra. */}
                <h3 className="mt-3 text-balance font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-4xl">
                  {job.result}
                </h3>
                <p className="mt-4 text-pretty text-[15px] leading-relaxed text-foreground-muted">{job.desc}</p>
              </div>

              {job.proof && (
                <Link
                  href={localize(job.proof.href)}
                  className="group grid grid-cols-[auto_1fr] items-center gap-4 bg-ink px-5 py-4 text-background sm:gap-6 sm:px-8 sm:py-5"
                >
                  <span className="font-display text-4xl font-extrabold leading-none text-accent sm:text-5xl">
                    {job.proof.metric}
                  </span>
                  <span className="text-sm leading-snug">
                    {job.proof.label}
                    <span className="mt-1 flex items-center gap-1 font-semibold text-background/80 group-hover:text-accent">
                      {s.proofLabel}: {job.proof.client}
                      <ArrowUpRight size={13} aria-hidden />
                    </span>
                  </span>
                </Link>
              )}

              <div className="flex flex-1 flex-col p-5 sm:p-8">
                <p className="border-l-4 border-accent pl-3 text-pretty text-[15px] leading-relaxed text-foreground">
                  {job.outcome}
                </p>

                <p className="mt-6 font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                  {s.pieces}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {job.slugs.map((slug) => (
                    <li key={slug}>
                      <Link
                        href={localize(`/servicios/${slug}`)}
                        className="inline-flex items-center gap-1 border border-ink/30 bg-white px-2.5 py-1 text-sm font-medium text-foreground transition-colors hover:border-ink hover:bg-accent"
                      >
                        {title(slug)}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <p className="text-sm font-semibold text-foreground">{s.workPrice}</p>
                  <Link
                    href={`${localize("/servicios")}#${job.id}`}
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-[3px] underline-offset-4"
                  >
                    {k.see}
                    <ArrowUpRight
                      size={15}
                      aria-hidden
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Puertas de entrada: el mapa gratis y las revisiones pequeñas. */}
        <div className="mt-10 sm:mt-16">
          <div className="grid grid-cols-1 gap-3 border-b-2 border-ink pb-5 lg:grid-cols-12 lg:gap-10">
            <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground lg:col-span-5">
              {s.complementary.title}
            </h3>
            <p className="measure text-pretty text-[15px] leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
              {s.complementary.desc}
            </p>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {s.complementary.items.map((it) => (
              <li key={it.title} className="border-b border-border py-3.5 sm:py-5 sm:pr-8">
                <p className="font-semibold text-foreground">{it.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{it.desc}</p>
                {"href" in it && it.href && (
                  <Link
                    href={localize(it.href)}
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                  >
                    {"cta" in it && it.cta ? it.cta : s.complementary.more}
                    <ArrowUpRight size={14} aria-hidden />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <Link href={localize("/servicios")} className="btn-secondary mt-10 sm:mt-12">
          {k.all}
          <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
