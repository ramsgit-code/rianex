import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, AlertTriangle } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { getSector } from "@/lib/sectores";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";
import { OFERTAS_POR_SECTOR, ofertasDe } from "@/lib/oferta-enlaces";
import { OfertaPrecio, faqCoste } from "@/components/OfertaPrecio";
import { LASTMOD } from "@/lib/lastmod";
import { fuentesSector } from "@/lib/fuentes";
import { PageSources } from "@/components/PageSources";

// Pagina de un sector. Componente de servidor por lo mismo que la de cada
// servicio: el texto tiene que estar en el HTML que leen los rastreadores.

const LABELS = {
  es: {
    home: "Inicio",
    back: "Todos los sectores",
    answer: "En resumen",
    timeline: "¿Cuánto tarda?",
    after: "Y después, lo operamos nosotros",
    afterText:
      "Por una cuota mensual revisamos lo que hacen los agentes, corregimos los fallos, controlamos lo que cuesta la IA y cada mes te contamos el resultado contra lo que medimos al empezar. Tu equipo no tiene que aprender ni vigilar ninguna herramienta. Si un día lo dejas, te llevas el sistema documentado.",
    caseLabel: "Caso real",
    challenge: "Reto",
    solution: "Solución",
    readCase: "Leer el caso completo",
    faq: "Preguntas frecuentes",
    services: "¿Qué servicios lo resuelven?",
    guides: "Guías relacionadas",
  },
  en: {
    home: "Home",
    back: "All sectors",
    answer: "In short",
    timeline: "How long does it take?",
    after: "After that, we run it",
    afterText:
      "For a monthly fee we review what the agents do, fix failures, keep the AI bill under control and report every month on the result against what we measured at the start. Your team does not have to learn or watch over any tool. If you ever leave, you take the documented system with you.",
    caseLabel: "Real case",
    challenge: "Challenge",
    solution: "Solution",
    readCase: "Read the full case study",
    faq: "Frequently asked questions",
    services: "Which services solve it?",
    guides: "Related guides",
  },
} as const;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">
      {children}
    </h2>
  );
}

export function SectorView({ slug, lang }: { slug: string; lang: Lang }) {
  const c = content[lang];
  const t = LABELS[lang];
  const d = getSector(slug, lang)!;
  const base = c.soluciones.items[d.index];
  const href = (path: string) => localizePath(path, lang);
  const pageUrl = `${SITE_URL}${href(`/soluciones/${slug}`)}`;

  const caso = d.caseClient
    ? c.cases.items.find((i) => i.client === d.caseClient)
    : undefined;
  const servicios = d.services
    .map((s) => c.servicios.items.find((i) => i.slug === s))
    .filter((s) => s !== undefined);
  const posts = d.posts.map((s) => getPost(s, lang) ?? getPost(s)).filter((p) => p !== null);

  const fuentes = fuentesSector(slug, lang);
  const ofertas = ofertasDe(OFERTAS_POR_SECTOR[slug]);
  // FAQ de coste solo si el sector no la trae ya: el precio tiene que estar
  // en la pagina del sector, no solo en /ofertas.
  const tieneFaqCoste = d.faqs.some((f) => /cuesta|coste|precio|cost|price/i.test(f.q));
  const faqs = tieneFaqCoste ? d.faqs : [...d.faqs, faqCoste(ofertas, lang)];
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: d.seoTitle,
      description: d.metaDescription,
      inLanguage: lang === "es" ? "es-ES" : "en",
      dateModified: LASTMOD.soluciones,
      mainEntity: { "@id": `${pageUrl}#servicio` },
      ...(fuentes.length > 0 && {
        citation: fuentes.map((f) => ({ "@type": "CreativeWork", name: f.label, url: f.url })),
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#servicio`,
      name: d.h1,
      description: d.answer,
      url: pageUrl,
      audience: { "@type": "BusinessAudience", audienceType: base.title },
      areaServed: ["ES", "Latinoamérica"],
      inLanguage: lang === "es" ? "es-ES" : "en",
      provider: {
        "@type": "ProfessionalService",
        "@id": ORGANIZATION_ID,
        name: "Rianex",
        url: SITE_URL,
        founder: { "@type": "Person", name: RAMIRO.name, sameAs: [RAMIRO.linkedin] },
      },
      ...(ofertas.length > 0 && {
        offers: ofertas.map((o) => ({
          "@type": "Offer",
          name: o[lang].name,
          url: `${SITE_URL}${href("/ofertas")}#${o.slug}`,
          priceCurrency: "EUR",
          priceSpecification: {
            "@type": "PriceSpecification",
            ...(o.price.from ? { minPrice: o.price.amount } : { price: o.price.amount }),
            priceCurrency: "EUR",
            valueAddedTaxIncluded: false,
          },
        })),
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${href("/")}` },
        { "@type": "ListItem", position: 2, name: c.soluciones.tag, item: `${SITE_URL}${href("/soluciones")}` },
        { "@type": "ListItem", position: 3, name: base.title, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={base.sector} title={d.h1} description={base.pain}
        // Sin este botón la ficha no tenía ninguna llamada a la consultoría
        // hasta el pie, y en móvil el del menú va escondido.
        cta={{ href: href("/diagnostico"), label: c.pageCta.button }}
      >
        <div className="flex flex-col gap-14">
          <Link
            href={href("/soluciones")}
            className="-mt-4 inline-flex items-center gap-1.5 self-start text-sm text-foreground-muted hover:text-foreground"
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>

          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <section className="bg-accent p-6 text-ink sm:p-8">
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                {t.answer}
              </p>
              <p className="mt-3 text-lg leading-relaxed text-foreground">{d.answer}</p>
            </section>
          </Reveal>

          {/* Cifras de casos ya publicadas, cada una enlazada a su ficha. Misma
              pieza que el trabajo 04 de la portada: fondo tinta y cifra en
              amarillo. En movil va a sangre, como alli. */}
          {d.proofs && (
            <Reveal>
              <section className="-mx-5 bg-ink px-5 py-9 text-background sm:mx-0 sm:px-8 sm:py-10">
                <h2 className="text-balance font-display text-3xl font-extrabold uppercase leading-[0.95] sm:text-4xl">
                  {d.proofs.title}
                </h2>
                <ul className="mt-6 grid grid-cols-1 border-t border-background/25 lg:grid-cols-3">
                  {d.proofs.items.map((p, i) => (
                    <li
                      key={p.metric + p.client}
                      className={`border-background/25 ${i > 0 ? "border-t lg:border-l lg:border-t-0" : ""}`}
                    >
                      <Link
                        href={href(p.href)}
                        className={`group flex h-full gap-5 py-6 lg:flex-col lg:gap-0 lg:py-7 ${i > 0 ? "lg:pl-6" : ""} ${i < d.proofs!.items.length - 1 ? "lg:pr-6" : ""}`}
                      >
                        <span className="w-[6.5rem] shrink-0 whitespace-nowrap font-display text-6xl font-extrabold leading-[0.85] tabular-nums text-accent lg:w-auto lg:text-7xl">
                          {p.metric}
                        </span>
                        <span className="flex min-w-0 flex-col lg:contents">
                          <span className="text-[15px] leading-snug text-background/80 lg:mt-4">{p.label}</span>
                          <span className="mt-auto flex items-center gap-1 pt-4 font-display text-lg font-extrabold uppercase leading-none group-hover:text-accent lg:pt-5">
                            {p.client}
                            <ArrowUpRight size={16} aria-hidden />
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {d.example && (
            <Reveal>
              <section>
                <SectionTitle>{d.example.title}</SectionTitle>
                <div className="card mt-6">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-foreground-muted">{d.example.label}</p>
                  {d.example.head && d.example.rows && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-foreground/20">
                            {d.example.head.map((h) => (
                              <th key={h} scope="col" className="py-2 pr-4 font-semibold text-foreground">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {d.example.rows.map((r) => (
                            <tr key={r[0]} className="border-b border-foreground/10">
                              {r.map((x, i) => (
                                <td key={i} className={i === 0 ? "py-2 pr-4 text-foreground" : "py-2 pr-4 font-mono text-foreground-muted"}>{x}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {d.example.steps && (
                    <ol className="mt-4 flex flex-col gap-3">
                      {d.example.steps.map((st) => (
                        <li key={st.when + st.text} className="flex gap-4 text-sm leading-relaxed">
                          <span className="w-28 shrink-0 font-mono text-xs text-accent-text">{st.when}</span>
                          <span className="text-foreground-muted">{st.text}</span>
                        </li>
                      ))}
                    </ol>
                  )}
                  <div className="mt-5 border-l-4 border-accent pl-4">
                    <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">{d.example.outcome.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">{d.example.outcome.text}</p>
                  </div>
                  <p className="mt-4 text-xs text-foreground-muted">{d.example.note}</p>
                </div>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section>
              <SectionTitle>{d.painsTitle}</SectionTitle>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {d.pains.map((p) => (
                  <div key={p.title} className="card">
                    <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{d.automationsTitle}</SectionTitle>
              <ol className="mt-6 flex flex-col gap-4">
                {d.automations.map((a, i) => (
                  <li key={a.title} className="card flex gap-4">
                    <span className="font-mono text-xs text-accent-text">0{i + 1}</span>
                    <div>
                      <h3 className="font-semibold text-foreground">{a.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{a.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* Como se empieza: pasos numerados con el plazo y el precio ya
              publicados en una etiqueta de cinta. */}
          {d.ways && (
            <Reveal>
              <section>
                <SectionTitle>{d.ways.title}</SectionTitle>
                {d.ways.lead && (
                  <p className="measure mt-4 text-pretty leading-relaxed text-foreground-muted">{d.ways.lead}</p>
                )}
                <ol className="mt-6 flex flex-col divide-y divide-ink border-y-2 border-ink">
                  {d.ways.items.map((w, i) => (
                    <li key={w.title} className="grid gap-3 py-6 sm:grid-cols-[4.5rem_1fr] sm:gap-6">
                      <span className="font-display text-5xl font-extrabold leading-[0.85] tabular-nums text-foreground sm:text-6xl">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
                          {w.title}
                        </h3>
                        <p className="mt-2.5 inline-block bg-accent px-2.5 py-1 font-display text-[13px] font-bold uppercase tracking-[0.06em] text-ink">
                          {w.meta}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{w.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          )}

          {/* De donde viene el metodo cuando no hay caso de cliente. La nota
              que lo aclara va siempre debajo, no en letra pequena. */}
          {d.background && (
            <Reveal>
              <section>
                <SectionTitle>{d.background.title}</SectionTitle>
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {d.background.items.map((b) => (
                    <div key={b.title} className="card">
                      <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">{b.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{b.desc}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-l-4 border-accent pl-4 text-sm leading-relaxed text-foreground">
                  {d.background.note}
                </p>
              </section>
            </Reveal>
          )}

          {d.care && (
            <Reveal>
              <section className="card">
                <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold uppercase leading-none text-foreground">
                  <AlertTriangle size={18} className="text-accent-text" />
                  {d.care.title}
                </h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {d.care.items.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                      {x}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="grid gap-5 md:grid-cols-[1.4fr_1fr]">
              <div className="card">
                <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">{d.metricsTitle}</h2>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {d.metrics.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">{t.timeline}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{d.timeline}</p>
                <h2 className="mt-6 font-display text-2xl font-extrabold uppercase leading-none text-foreground">{t.after}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{t.afterText}</p>
              </div>
            </section>
          </Reveal>

          {caso && (
            <Reveal>
              <section className="card">
                <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                  {t.caseLabel} · {caso.sector}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
                  {caso.client}: <span className="text-accent-text">{caso.metric}</span>{" "}
                  {caso.metricLabel}
                </h2>
                <div className="mt-5 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">{t.challenge}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{caso.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">{t.solution}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{caso.solution}</p>
                  </div>
                </div>
                <Link
                  href={href(`/casos-de-exito/${caso.slug}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
                >
                  {t.readCase}
                  <ArrowRight size={15} />
                </Link>
              </section>
            </Reveal>
          )}

          <Reveal>
            <OfertaPrecio ofertas={ofertas} lang={lang} />
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.faq}</SectionTitle>
              <div className="mt-6 flex flex-col divide-y divide-ink border-y-2 border-ink">
                {faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.services}</SectionTitle>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {servicios.map((s) => (
                  <li key={s.slug}>
                    <Link href={href(`/servicios/${s.slug}`)} className="card group block h-full">
                      <h3 className="font-semibold text-foreground group-hover:text-accent-text">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{s.tagline}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          {posts.length > 0 && (
            <Reveal>
              <section>
                <SectionTitle>{t.guides}</SectionTitle>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`} className="card group block h-full">
                        <h3 className="font-semibold text-foreground group-hover:text-accent-text">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{p.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <PageSources lang={lang} updated={LASTMOD.soluciones} sources={fuentes} />
        </div>
      </PageShell>
    </>
  );
}
