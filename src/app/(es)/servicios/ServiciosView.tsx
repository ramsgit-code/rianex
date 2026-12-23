"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { sectoresDe, sectoresRotulo } from "@/lib/content";

export function ServiciosView() {
  const { c, localize } = useLang();
  const s = c.servicios;

  return (
    <PageShell tag={s.tag} title={s.title} description={s.description} wide cta={{ href: localize("/diagnostico"), label: c.pageCta.button }}>
      <div className="flex flex-col gap-16 sm:gap-24">
        {s.groups.map((group, n) => (
          <section key={group.title} id={group.id} className="scroll-mt-24">
            {/* Cabecera del trabajo: resultado y una cifra. Desde el 23-dic sin
                parrafos a la vista: el detalle queda plegado y en las fichas. */}
            <div className="grid grid-cols-1 gap-6 border-t border-border pt-10 sm:pt-12 lg:grid-cols-12 lg:items-end lg:gap-10">
              <div className="lg:col-span-7">
                {!group.extra && (
                  <p className="eyebrow flex items-center gap-3">
                    <span className="tabular-nums text-accent">{String(n + 1).padStart(2, "0")}</span>
                    <span aria-hidden className="h-4 w-px bg-foreground/30" />
                    {group.title}
                  </p>
                )}
                <h2 className={`h-section text-foreground ${group.extra ? "" : "mt-5"}`}>
                  {group.extra ? group.title : group.result}
                </h2>
              </div>
              {!group.extra && group.proof && (
                <Link href={localize(group.proof.href)} className="group flex items-baseline gap-4 lg:col-span-5">
                  <span className="whitespace-nowrap font-display text-5xl font-extrabold leading-none tabular-nums text-accent sm:text-6xl">
                    {group.proof.metric}
                  </span>
                  <span className="text-sm leading-snug text-foreground-muted">
                    {group.proof.label}
                    <span className="mt-1 flex items-center gap-1 font-semibold text-foreground group-hover:text-accent">
                      {group.proof.client}
                      <ArrowUpRight size={13} aria-hidden />
                    </span>
                  </span>
                </Link>
              )}
            </div>

            {(() => {
              const items = group.slugs
                .map((slug) => s.items.find((item) => item.slug === slug))
                .filter((item) => item !== undefined);
              const conVideo = items.filter((item) => SERVICIO_VIDEO[item.slug]);
              const sinVideo = items.filter((item) => !SERVICIO_VIDEO[item.slug]);
              return (
                <>
                  {/* Con video: el fotograma manda, sin marco ni caja. */}
                  {conVideo.length > 0 && (
                    <ul className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                      {conVideo.map((item) => (
                        <li key={item.slug} id={item.slug} className="scroll-mt-24">
                          <Link href={localize(`/servicios/${item.slug}`)} className="group block">
                            <span className="media aspect-video w-full">
                              <Image
                                src={SERVICIO_VIDEO[item.slug].poster}
                                alt=""
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                loading="lazy"
                                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                              />
                              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                                <Play size={10} aria-hidden className="fill-current" />
                                {s.video}
                              </span>
                            </span>
                            <span className="mt-4 flex items-start justify-between gap-3">
                              <span className="h-item text-foreground group-hover:text-accent">{item.title}</span>
                              <ArrowUpRight size={18} aria-hidden className="mt-0.5 shrink-0 text-muted group-hover:text-accent" />
                            </span>
                            <span className="mt-1.5 block text-[15px] leading-snug text-foreground-muted">{item.tagline}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {/* Sin video: una fila por servicio. */}
                  {sinVideo.length > 0 && (
                    <ul className={`border-t border-border ${conVideo.length > 0 ? "mt-10" : "mt-8"}`}>
                      {sinVideo.map((item) => (
                        <li key={item.slug} id={item.slug} className="scroll-mt-24 border-b border-border">
                          <Link
                            href={localize(`/servicios/${item.slug}`)}
                            className="group flex items-center justify-between gap-4 py-4"
                          >
                            <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                              <span className="font-semibold text-foreground group-hover:text-accent">{item.title}</span>
                              <span className="text-[15px] leading-snug text-foreground-muted">{item.tagline}</span>
                            </span>
                            <ArrowUpRight size={18} aria-hidden className="shrink-0 text-muted group-hover:text-accent" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              );
            })()}

            {/* El parrafo largo y lo que se informa cada mes, plegados: siguen
                en el HTML para buscadores y agentes. */}
            {!group.extra && (
              <details className="mt-6 [&>summary::-webkit-details-marker]:hidden">
                <summary className="inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  {s.howItWorks}
                </summary>
                <p className="measure mt-4 text-pretty leading-relaxed text-foreground-muted">{group.desc}</p>
                <p className="measure mt-3 text-pretty leading-relaxed text-foreground-muted">{group.outcome}</p>
              </details>
            )}
            {group.extra && (
              <p className="measure mt-6 text-pretty leading-relaxed text-foreground-muted">{group.desc}</p>
            )}

            {sectoresDe(group).length > 0 && (
              <p className="mt-6 text-sm leading-relaxed text-foreground-muted">
                <span className="font-semibold text-foreground">{sectoresRotulo(group) ?? s.bySector}: </span>
                {sectoresDe(group).map((x, k) => (
                  <span key={x.label}>
                    {k > 0 && " · "}
                    {x.href ? (
                      <Link
                        href={x.href}
                        className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                      >
                        {x.label}
                      </Link>
                    ) : (
                      x.label
                    )}
                  </span>
                ))}
              </p>
            )}
          </section>
        ))}

        <p className="text-sm font-semibold text-foreground">{s.workPrice}</p>

        <section id="complementarios" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-4 border-t border-border pb-8 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-10">
            <h2 className="h-section text-foreground lg:col-span-5">
              {s.complementary.title}
            </h2>
            <p className="measure text-pretty text-lg leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
              {s.complementary.desc}
            </p>
          </div>
          <ul className="grid grid-cols-1 border-t border-border md:grid-cols-2">
            {s.complementary.items.map((it) => (
              <li key={it.title} className="border-b border-border py-5 sm:py-7 md:odd:pr-10 md:even:pl-10">
                <h3 className="h-card text-foreground">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{it.desc}</p>
                {"href" in it && it.href && (
                  <Link
                    href={localize(it.href)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                  >
                    {"cta" in it && it.cta ? it.cta : s.complementary.more}
                    <ArrowUpRight size={14} aria-hidden />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </PageShell>
  );
}
