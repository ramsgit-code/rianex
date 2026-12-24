import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { home } from "@/lib/home";
import { NUEVE_PROVINCIAS, CYL_PATH, SERVICIOS_CYL } from "@/lib/provincias";
import { content } from "@/lib/content";
import { ServiciosPantalla } from "@/components/ui/ServiciosPantalla";
import { SITE_URL } from "@/lib/seo";

// Consultoría de IA en Ávila: solo en español (keyword local, 13-dic-2026).
// Hasta el 16-dic vivía como sección larga de la home; la home se aligeró y
// el bloque pasó aquí entero, con su FAQPage. La home deja una franja que
// enlaza a esta página.

export const CONSULTORIA_AVILA_PATH = "/consultoria-ia-avila";

export function ConsultoriaAvilaView() {
  const lc = home.es.localConsulting!;
  const serviciosCyl = SERVICIOS_CYL.map((slug) => content.es.servicios.items.find((i) => i.slug === slug)).filter((s) => s !== undefined);
  const url = `${SITE_URL}${CONSULTORIA_AVILA_PATH}`;
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    inLanguage: "es-ES",
    mainEntity: lc.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <JsonLd data={faq} />
      <PageShell tag={lc.kicker} title={lc.title} wide cta={{ href: "/diagnostico", label: lc.cta.button }}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
              {lc.lead.map((p) => (
                <p key={p.slice(0, 32)} className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <h3 className="mt-10 h-item text-foreground sm:mt-12">
              {lc.processTitle}
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lc.steps.map((step) => (
                <li key={step.name} className="border-t border-border pt-5">
                  <span className="block text-base font-bold leading-snug text-foreground">
                    {step.name}
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-foreground-muted">{step.desc}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 h-item text-foreground sm:mt-12">Lo que solemos montar después</h3>
            <ServiciosPantalla servicios={serviciosCyl} lang="es" />
            <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-10">
              <div>
                <h3 className="h-item text-foreground">
                  {lc.includesTitle}
                </h3>
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-foreground-muted">
                  {lc.includes.map((item) => (
                    <li key={item} className="border-t border-border pt-2">{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="h-item text-foreground">
                  {lc.excludesTitle}
                </h3>
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-foreground-muted">
                  {lc.excludes.map((item) => (
                    <li key={item} className="border-t border-border pt-2">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h3 className="h-item text-foreground">
                  {lc.priceTitle}
                </h3>
                <p className="measure mt-4 text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
                  {lc.priceText}
                </p>
                <Link href={"/diagnostico"} className="btn-tape mt-6">
                  {lc.cta.button}
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <p className="mt-3 text-sm text-foreground-muted">{lc.cta.note}</p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {lc.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                      >
                        {link.label}
                        <ArrowRight size={15} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-b border-border lg:col-span-5">
                {lc.faq.map((item) => (
                  <details key={item.q} className="group border-t border-border [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-base font-semibold text-foreground transition-colors hover:text-accent-text sm:py-5 sm:text-lg">
                      {item.q}
                      <Plus size={22} aria-hidden className="mt-0.5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="measure pb-6 text-[16px] leading-relaxed text-foreground-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
            {/* Las demás provincias (21-dic-2026): mismo pie que en las páginas locales. */}
            <nav aria-label="Otras provincias" className="mt-12 border-t border-border pt-8">
              <p className="eyebrow">Automatización con IA en Castilla y León</p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {NUEVE_PROVINCIAS.filter((o) => o.href !== CONSULTORIA_AVILA_PATH).map((o) => (
                  <li key={o.href}>
                    <Link href={o.href} className="text-foreground-muted underline decoration-border underline-offset-4 hover:text-foreground">
                      {o.nombre}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={CYL_PATH} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                    Toda Castilla y León
                  </Link>
                </li>
              </ul>
            </nav>
      </PageShell>
    </>
  );
}
