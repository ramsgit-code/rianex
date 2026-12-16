"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Play } from "lucide-react";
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
      <div className="flex flex-col gap-14 sm:gap-20">
        {s.groups.map((group, n) => (
          <section key={group.title} id={group.id} className="scroll-mt-24">
            <div className="grid grid-cols-1 gap-3 border-b-[6px] border-accent pb-5 sm:gap-4 sm:pb-6 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                {!group.extra && (
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                    {s.job} {String(n + 1).padStart(2, "0")}
                  </p>
                )}
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold uppercase leading-[0.95] text-foreground sm:leading-[0.95]">
                  {group.title}
                </h2>
                {group.result && (
                  <p className="mt-3 text-balance text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                    {group.result}
                  </p>
                )}
                {group.proof && (
                  <Link
                    href={localize(group.proof.href)}
                    className="group mt-4 flex items-center gap-4 bg-ink px-4 py-3 text-background"
                  >
                    <span className="font-display text-3xl font-extrabold leading-none text-accent">{group.proof.metric}</span>
                    <span className="text-sm leading-snug">
                      {group.proof.label}
                      <span className="block font-semibold text-background/80 group-hover:text-accent">
                        {s.proofLabel}: {group.proof.client}
                      </span>
                    </span>
                  </Link>
                )}
              </div>
              <div className="lg:col-span-7 lg:self-end">
                <p className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
                  {group.desc}
                </p>
                {!group.extra && (
                  <>
                    <p className="measure mt-3 text-pretty text-[15px] leading-relaxed text-foreground">
                      {group.outcome}
                    </p>
                    <p className="mt-2 text-[15px] font-semibold text-foreground">{s.workPrice}</p>
                  </>
                )}
              </div>
            </div>
            {!group.extra && (
              <p className="mt-6 font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                {s.pieces}
              </p>
            )}

            <div>
              {group.slugs
                .map((slug) => s.items.find((item) => item.slug === slug))
                .filter((item) => item !== undefined)
                .map((item) => (
                  <article
                    key={item.slug}
                    id={item.slug}
                    className="grid grid-cols-1 gap-5 border-b-2 border-ink py-8 sm:gap-8 sm:py-10 lg:grid-cols-12 lg:gap-10"
                  >
                    <div className="lg:col-span-5">
                      <h3 className="font-display text-2xl font-extrabold sm:text-3xl uppercase leading-[0.95] text-foreground sm:leading-[0.95]">
                        <Link href={localize(`/servicios/${item.slug}`)} className="hover:text-accent-text">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-base leading-snug text-foreground-muted sm:mt-3 sm:text-lg sm:leading-snug">{item.tagline}</p>
                      {SERVICIO_VIDEO[item.slug] && (
                        <p className="mt-3 flex w-fit items-center gap-1 bg-ink px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-background">
                          <Play size={10} aria-hidden className="fill-current" />
                          {s.video}
                        </p>
                      )}
                      <Link href={localize(`/servicios/${item.slug}`)} className="btn-secondary mt-5 min-h-[2.75rem] sm:mt-6 px-4 py-2 text-sm">
                        {s.more}
                        <ArrowRight size={16} aria-hidden />
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
                      <div>
                        <Label>{s.problemLabel.replace(":", "")}</Label>
                        <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{item.problem}</p>
                        {/* En móvil, solo el problema: para quién y qué incluye están en
                            la página del servicio, a un toque. */}
                        <Label className="mt-5 hidden sm:block">{s.forWhoLabel.replace(":", "")}</Label>
                        <p className="mt-2 hidden text-[15px] leading-relaxed text-foreground-muted sm:block">{item.forWho}</p>
                      </div>
                      <ul className="hidden flex-col gap-2.5 border-t-2 border-ink pt-4 sm:flex sm:border-l-2 sm:border-t-0 sm:pl-6 sm:pt-0">
                        {item.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5 text-[15px] text-foreground">
                            <Check size={17} aria-hidden className="mt-0.5 shrink-0 text-go-text" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              {sectoresDe(group).length > 0 && (
                <div className="flex flex-col gap-3 border-b-2 border-ink py-6 sm:flex-row sm:items-center sm:gap-6">
                  <Label>{sectoresRotulo(group) ?? s.bySector}</Label>
                  <ul className="flex flex-wrap gap-2">
                    {sectoresDe(group).map((x) => (
                      <li key={x.label}>
                        {x.href ? (
                          <Link
                            href={x.href}
                            className="inline-flex items-center gap-1 border-2 border-ink bg-white px-3 py-1.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
                          >
                            {x.label}
                            <ArrowUpRight size={14} aria-hidden />
                          </Link>
                        ) : (
                          <span className="inline-flex border border-border bg-white px-3 py-1.5 text-sm font-medium text-foreground">
                            {x.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}

        <section id="complementarios" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-4 border-b-[6px] border-accent pb-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-4xl lg:col-span-5 sm:leading-[0.95]">
              {s.complementary.title}
            </h2>
            <p className="measure text-pretty text-lg leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
              {s.complementary.desc}
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2">
            {s.complementary.items.map((it) => (
              <li key={it.title} className="border-b-2 border-ink py-5 sm:py-7 md:odd:pr-10 md:even:pl-10">
                <h3 className="font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-2xl sm:leading-[0.95]">{it.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{it.desc}</p>
                {"href" in it && it.href && (
                  <Link
                    href={localize(it.href)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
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
