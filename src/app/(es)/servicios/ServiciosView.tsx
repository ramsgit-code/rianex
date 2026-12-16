"use client";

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
      <div className="flex flex-col gap-14 sm:gap-20">
        {s.groups.map((group, n) => (
          <section key={group.title} id={group.id} className="scroll-mt-24">
            {/* Cabecera del trabajo: el resultado manda; el detalle, en las fichas. */}
            <div className={`grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10 ${group.extra ? "border-b-[6px] border-accent pb-5" : "bg-ink p-5 text-background sm:p-8 lg:p-10"}`}>
              <div className="lg:col-span-7">
                {!group.extra && (
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
                    {s.job} {String(n + 1).padStart(2, "0")} · {group.title}
                  </p>
                )}
                <h2 className={`mt-2 text-balance font-display font-extrabold uppercase leading-[0.9] ${group.extra ? "text-3xl text-foreground sm:text-4xl" : "text-[clamp(2rem,4.4vw,3.5rem)]"}`}>
                  {group.extra ? group.title : group.result}
                </h2>
                <p className={`measure mt-4 text-pretty text-base leading-relaxed ${group.extra ? "text-foreground-muted" : "text-background/75"}`}>
                  {group.desc}
                </p>
              </div>
              {!group.extra && (
                <div className="flex flex-col justify-end gap-5 lg:col-span-5">
                  {group.proof && (
                    <Link href={localize(group.proof.href)} className="group flex items-baseline gap-4 border-t border-background/20 pt-5">
                      <span className="whitespace-nowrap font-display text-4xl font-extrabold leading-none tabular-nums text-accent sm:text-5xl">
                        {group.proof.metric}
                      </span>
                      <span className="text-sm leading-snug text-background/80">
                        {group.proof.label}
                        <span className="mt-1 flex items-center gap-1 font-semibold text-background group-hover:text-accent">
                          {s.proofLabel}: {group.proof.client}
                          <ArrowUpRight size={13} aria-hidden />
                        </span>
                      </span>
                    </Link>
                  )}
                  <p className="border-l-4 border-accent pl-3 text-sm leading-relaxed text-background/85">{group.outcome}</p>
                  <p className="text-sm font-semibold text-background">{s.workPrice}</p>
                </div>
              )}
            </div>

            {!group.extra && (
              <p className="mt-8 font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                {s.pieces}
              </p>
            )}
            <ul className={`grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 ${group.extra ? "mt-6" : "mt-3"}`}>
              {group.slugs
                .map((slug) => s.items.find((item) => item.slug === slug))
                .filter((item) => item !== undefined)
                .map((item) => (
                  <li key={item.slug} id={item.slug} className="scroll-mt-24">
                    <Link
                      href={localize(`/servicios/${item.slug}`)}
                      className="group flex h-full flex-col border-2 border-ink bg-white p-5 transition-colors hover:bg-accent"
                    >
                      <span className="flex items-start justify-between gap-3">
                        <span className="font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground">
                          {item.title}
                        </span>
                        <ArrowUpRight size={18} aria-hidden className="mt-0.5 shrink-0" />
                      </span>
                      <span className="mt-2 text-[15px] leading-snug text-foreground-muted group-hover:text-foreground">
                        {item.tagline}
                      </span>
                      {SERVICIO_VIDEO[item.slug] && (
                        <span className="mt-3 flex w-fit items-center gap-1 bg-ink px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-background">
                          <Play size={10} aria-hidden className="fill-current" />
                          {s.video}
                        </span>
                      )}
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
