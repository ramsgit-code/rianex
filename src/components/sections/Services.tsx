"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";
import { sectoresDe, sectoresRotulo } from "@/lib/content";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { RAIL, RAIL_ITEM } from "@/components/rail";

// "Servicios": las fichas de content.ts agrupadas como en /servicios, en
// tarjetas kanban. El último grupo ("Auditoría y consultoría de IA": asesoramiento,
// IA selectiva, formación y kit) va en grafito para separarlo del resto. Un grupo
// de un solo servicio (control con cámaras, IA selectiva) lleva al lado sus
// sectores o usos, que en castellano pueden enlazar a /l/ o al blog. Debajo, los complementarios en
// lista. Cada tarjeta lleva a la página del servicio.
export function Services() {
  const { lang, c, localize } = useLang();
  const k = home[lang].services;
  const s = c.servicios;
  const bySlug = (slug: string) => s.items.find((i) => i.slug === slug);
  const last = s.groups.length - 1;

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

        <div className="mt-8 flex flex-col gap-10 sm:mt-14 sm:gap-16">
          {s.groups.map((group, gi) => {
            const dark = gi === last;
            const sectors = sectoresDe(group);
            return (
              <div key={group.title}>
                <div className="grid grid-cols-1 gap-3 border-b-[6px] border-accent pb-3 sm:pb-5 lg:grid-cols-12 lg:gap-10">
                  <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-3xl sm:leading-[0.95] lg:col-span-5">
                    {group.title}
                  </h3>
                  <p className="measure hidden text-pretty text-[15px] leading-relaxed text-foreground-muted sm:block lg:col-span-7 lg:self-end">
                    {group.desc}
                  </p>
                </div>
                <ul
                  className={`mt-4 sm:mt-6 ${RAIL} sm:grid-cols-2 sm:gap-4 ${
                    group.slugs.length === 3 || sectors.length > 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"
                  }`}
                >
                  {group.slugs.map((slug) => {
                    const item = bySlug(slug);
                    if (!item) return null;
                    const video = SERVICIO_VIDEO[slug];
                    return (
                      <li key={slug} className={RAIL_ITEM}>
                        <Link
                          href={localize(`/servicios/${slug}`)}
                          className={`group flex h-full flex-col border p-5 transition-colors sm:p-6 ${
                            dark
                              ? "border-ink bg-ink text-background hover:bg-[#1F2226]"
                              : "border-border bg-background hover:border-ink"
                          }`}
                        >
                          <span className="flex items-center justify-between gap-3">
                            <span
                              className={`font-display text-[12px] font-bold uppercase tracking-[0.08em] ${
                                dark ? "text-accent" : "text-accent-text"
                              }`}
                            >
                              {item.area}
                            </span>
                            {video && (
                              <span
                                className={`inline-flex items-center gap-1 px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] ${
                                  dark ? "bg-accent text-ink" : "bg-ink text-background"
                                }`}
                              >
                                <Play size={10} aria-hidden className="fill-current" />
                                {s.video}
                              </span>
                            )}
                          </span>
                          <span className="mt-4 block font-display text-xl sm:mt-5 sm:text-2xl font-extrabold uppercase leading-[0.95] sm:leading-[0.95]">
                            {item.title}
                          </span>
                          <span className={`mt-3 block text-[15px] leading-relaxed ${dark ? "text-background/75" : "text-foreground-muted"}`}>
                            {item.tagline}
                          </span>
                          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm sm:pt-6 font-semibold underline decoration-accent decoration-[3px] underline-offset-4">
                            {s.short}
                            <ArrowUpRight
                              size={15}
                              aria-hidden
                              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                  {sectors.length > 0 && (
                    // En móvil estiraba todo el carril y sus enlaces ya están en "Y también" (para quién).
                    <li className={`${RAIL_ITEM} hidden flex-col justify-center border border-dashed border-ink/40 p-6 sm:flex lg:col-span-2`}>
                      <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                        {sectoresRotulo(group) ?? s.bySector}
                      </span>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {sectors.map((x) => (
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
                    </li>
                  )}
                </ul>
              </div>
            );
          })}

          <div>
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
                  <p className="mt-1.5 hidden text-sm leading-relaxed text-foreground-muted sm:block">{it.desc}</p>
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
        </div>

        <Link href={localize("/servicios")} className="btn-secondary mt-10 sm:mt-12">
          {k.all}
          <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
