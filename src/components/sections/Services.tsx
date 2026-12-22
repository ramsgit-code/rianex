"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { H2, SectionLabel, WRAP } from "@/components/sections/SectionLabel";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";

// El video que mejor enseña cada trabajo, como en /agentes-ia. El fotograma
// enlaza a la ficha del servicio, que es donde se reproduce.
const JOB_VIDEO: Record<string, string> = {
  atender: "agente-ia-whatsapp",
  seguimiento: "outbound-b2b",
  operaciones: "automatizacion-procesos-ia",
  responsable: "ia-selectiva",
};

// «01 | Qué automatizamos»: los cuatro trabajos en una lista numerada. Cada
// fila es el nombre, su resultado en una frase y las tareas concretas que se
// automatizan, cada una enlazada a su ficha de /servicios. Hasta el 18-dic
// eran chips con el nombre del servicio («Embudo de captación», «Outbound
// B2B»): quien no conoce la jerga no sabia que se automatiza. El detalle, las
// cifras y el precio viven dentro.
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
    <section id="servicios" className="scroll-mt-20 border-t border-paper/15">
      <div className={WRAP}>
        <SectionLabel n="01">{k.label}</SectionLabel>
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className={`${H2} lg:col-span-7`}>{k.title}</h2>
          <p className="max-w-[34rem] text-pretty text-lg leading-relaxed text-paper/70 lg:col-span-5">{k.lead}</p>
        </div>

        <ol className="mt-12 sm:mt-16">
          {jobs.map((job, n) => {
            const num = String(n + 1).padStart(2, "0");
            const top = job.id === "responsable";
            const pieces = k.pieces[job.id] ?? [];
            const videoSlug = JOB_VIDEO[job.id];
            const video = videoSlug ? SERVICIO_VIDEO[videoSlug] : undefined;
            return (
              <li
                key={job.id}
                id={`r-${job.id}`}
                className={`scroll-mt-20 ${
                  top ? "-mx-5 bg-accent px-5 text-ink sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10" : "border-t border-paper/15"
                }`}
              >
                <div className={`grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-12 lg:gap-10 ${top ? "py-8 sm:py-11" : "py-7 sm:py-10"}`}>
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
                    {video && (
                      <Link
                        href={localize(`/servicios/${videoSlug}`)}
                        className={`group relative mt-6 block aspect-video w-full max-w-sm overflow-hidden border ${top ? "border-ink/25" : "border-paper/15"}`}
                      >
                        <Image
                          src={video.poster}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, 384px"
                          loading="lazy"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                          <Play size={10} aria-hidden className="fill-current" />
                          {c.servicios.video}
                        </span>
                      </Link>
                    )}
                  </div>
                  <div className="lg:col-span-7">
                    <p className={`max-w-[38rem] text-pretty text-lg leading-relaxed ${top ? "font-semibold" : "text-paper/75"}`}>
                      {job.result}
                    </p>
                    {top && <p className="mt-3 hidden max-w-[38rem] text-pretty leading-relaxed text-ink/80 sm:block">{k.featured.note}</p>}
                    {/* En el móvil la lista de tareas se queda en /servicios: aquí, un enlace. */}
                    <Link
                      href={`${localize("/servicios")}#${job.id}`}
                      className={`mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold underline decoration-2 underline-offset-4 sm:hidden ${top ? "decoration-ink" : "decoration-accent"}`}
                    >
                      {lang === "en" ? "See what it includes" : "Ver qué incluye"}
                      <ArrowRight size={15} aria-hidden />
                    </Link>
                    <ul className="mt-6 hidden max-w-[38rem] sm:block">
                      {(top ? [...pieces, k.featured.link] : pieces).map((p) => (
                        <li key={p.href} className={`border-t ${top ? "border-ink/25" : "border-paper/15"}`}>
                          <Link
                            href={localize(p.href)}
                            className={`flex min-h-[3rem] items-center justify-between gap-4 py-3 font-semibold leading-snug transition-colors ${
                              top ? "hover:underline" : "text-paper/90 hover:text-accent"
                            }`}
                          >
                            {p.task ?? p.label}
                            <ArrowRight size={15} aria-hidden className={`shrink-0 ${top ? "" : "text-accent"}`} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {top && (
                      <Link href={localize("/diagnostico")} className="btn-ink mt-7">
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
          {/* La otra línea: los agentes por producto. */}
          <Link
            href={localize("/agentes-ia")}
            className="inline-flex items-center gap-1.5 self-start font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
          >
            {lang === "es" ? "Agentes de IA: qué trabajo hace cada uno" : "AI agents: the work each one does"}
            <ArrowRight size={15} aria-hidden />
          </Link>
          <p className="text-sm text-paper/60">{c.servicios.workPrice}</p>
        </div>
      </div>
    </section>
  );
}
