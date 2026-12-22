"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Label } from "@/components/ui/Label";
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
            {/* Cabecera del trabajo: el resultado manda; el detalle, en las fichas. */}
            <div className="grid grid-cols-1 gap-6 border-t border-border pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-10">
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
                <p className="measure mt-5 text-pretty text-lg leading-relaxed text-foreground-muted">
                  {group.desc}
                </p>
              </div>
              {!group.extra && (
                <div className="flex flex-col justify-end gap-5 lg:col-span-5">
                  {group.proof && (
                    <Link href={localize(group.proof.href)} className="group flex items-baseline gap-4 border-t border-border pt-5">
                      <span className="whitespace-nowrap font-display text-4xl font-extrabold leading-none tabular-nums text-accent sm:text-5xl">
                        {group.proof.metric}
                      </span>
                      <span className="text-sm leading-snug text-foreground-muted">
                        {group.proof.label}
                        <span className="mt-1 flex items-center gap-1 font-semibold text-foreground group-hover:text-accent">
                          {s.proofLabel}: {group.proof.client}
                          <ArrowUpRight size={13} aria-hidden />
                        </span>
                      </span>
                    </Link>
                  )}
                  <p className="border-l-2 border-accent pl-4 text-sm leading-relaxed text-foreground-muted">{group.outcome}</p>
                  <p className="text-sm font-semibold text-foreground">{s.workPrice}</p>
                </div>
              )}
            </div>

            {!group.extra && (
              <p className="eyebrow mt-10">{s.pieces}</p>
            )}
            <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${group.extra ? "mt-6" : "mt-3"}`}>
              {group.slugs
                .map((slug) => s.items.find((item) => item.slug === slug))
                .filter((item) => item !== undefined)
                .map((item) => (
                  <li key={item.slug} id={item.slug} className="scroll-mt-24">
                    <Link
                      href={localize(`/servicios/${item.slug}`)}
                      className="group flex h-full flex-col border border-border transition-colors hover:border-accent"
                    >
                      {/* Fotograma del video de la ficha, como en /agentes-ia. */}
                      {SERVICIO_VIDEO[item.slug] && (
                        <span className="relative block aspect-video w-full overflow-hidden border-b border-border">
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
                      )}
                      <span className="flex flex-1 flex-col p-5 sm:p-6">
                        <span className="flex items-start justify-between gap-3">
                          <span className="h-item text-foreground group-hover:text-accent">
                            {item.title}
                          </span>
                          <ArrowUpRight size={18} aria-hidden className="mt-0.5 shrink-0 text-muted group-hover:text-accent" />
                        </span>
                        <span className="mt-2 text-[15px] leading-snug text-foreground-muted">
                          {item.tagline}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>

            {sectoresDe(group).length > 0 && (
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <Label>{sectoresRotulo(group) ?? s.bySector}</Label>
                <ul className="flex flex-wrap gap-2">
                  {sectoresDe(group).map((x) => (
                    <li key={x.label}>
                      {x.href ? (
                        <Link
                          href={x.href}
                          className="inline-flex items-center gap-1 border border-foreground/25 px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                        >
                          {x.label}
                          <ArrowUpRight size={14} aria-hidden />
                        </Link>
                      ) : (
                        <span className="inline-flex border border-border px-3 py-1.5 text-sm font-medium text-foreground-muted">
                          {x.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        ))}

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
