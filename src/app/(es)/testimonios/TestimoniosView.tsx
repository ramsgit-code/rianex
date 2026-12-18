"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { localizePath } from "@/lib/i18n";
import { formatDate } from "@/lib/lastmod";
import { RESENAS, SORTLIST } from "@/lib/resenas";

// Las reseñas de Sortlist, fijas en src/lib/resenas.ts. Sin formulario: desde
// el 18-dic-2026 la web no recoge testimonios (no hay panel que los apruebe).
export function TestimoniosView() {
  const { c, lang } = useLang();
  const t = c.testimonials;

  return (
    <PageShell tag={t.tag} title={t.pageTitle} description={t.pageDesc} wide>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {RESENAS.map((r, i) => {
          const x = r[lang];
          return (
            <Reveal as="li" key={r.id} delay={i * 0.05}>
              <figure className="card flex h-full flex-col">
                <div className="flex items-center gap-0.5 text-accent-text" aria-label={t.stars.replace("{n}", String(r.nota))}>
                  {Array.from({ length: r.nota }, (_, k) => (
                    <Star key={k} size={15} fill="currentColor" aria-hidden />
                  ))}
                </div>
                <p className="mt-4 text-sm text-foreground-muted">
                  <span className="font-medium text-foreground">{t.project}</span> {x.proyecto}
                </p>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-foreground">
                  «{x.cita}»
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4">
                  <span className="block font-display text-sm font-semibold text-foreground">{r.nombre}</span>
                  <span className="block text-xs text-foreground-muted">
                    {x.cargo} · {r.empresa} · {formatDate(r.fecha, lang)}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </ul>

      <section className="mt-14 max-w-3xl">
        <h2 className="h-card text-foreground">{t.moreTitle}</h2>
        <p className="mt-3 text-[15px] leading-relaxed text-foreground-muted">{t.moreDesc}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={SORTLIST} target="_blank" rel="noopener" className="btn-secondary">
            {t.moreSortlist}
            <ArrowUpRight size={14} aria-hidden />
          </a>
          <Link href={localizePath("/casos-de-exito", lang)} className="btn-secondary">
            {t.moreCases}
            <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
