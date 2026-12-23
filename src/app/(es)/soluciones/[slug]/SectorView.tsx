import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { getSector } from "@/lib/sectores";
import { CASOS } from "@/lib/casos";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";
import { OFERTAS_POR_SECTOR, ofertasDe } from "@/lib/oferta-enlaces";
import { OfertaPrecio, faqCoste } from "@/components/OfertaPrecio";
import { Preguntas } from "@/components/ui/Preguntas";
import { ListaDetalle, MasDetalle, Plegado } from "@/components/ui/Plegado";
import { LASTMOD } from "@/lib/lastmod";
import { fuentesSector } from "@/lib/fuentes";
import { PageSources } from "@/components/PageSources";
import { Answer } from "@/components/ui/Answer";
import { FotogramaCaso, PantallaServicio, RotuloCaso } from "@/components/ui/Fotograma";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";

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
    readCase: "Leer el caso completo",
    moreDetail: "Más detalle",
    faq: "Preguntas frecuentes",
    moreFaqs: "Ver las demás preguntas",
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
    readCase: "Read the full case study",
    moreDetail: "More detail",
    faq: "Frequently asked questions",
    moreFaqs: "See the other questions",
    services: "Which services solve it?",
    guides: "Related guides",
  },
} as const;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-section text-foreground">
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
  const casoVideo = caso ? CASOS[caso.slug]?.video : undefined;
  const servicios = d.services
    .map((s) => c.servicios.items.find((i) => i.slug === s))
    .filter((s) => s !== undefined);
  const serviciosConPantalla = servicios.filter((s) => SERVICIO_VIDEO[s.slug]);
  const serviciosSinPantalla = servicios.filter((s) => !SERVICIO_VIDEO[s.slug]);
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
        <div className="flex flex-col gap-14 sm:gap-20">
          <Link
            href={href("/soluciones")}
            className="-mt-4 inline-flex items-center gap-1.5 self-start text-sm text-foreground-muted hover:text-foreground"
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>

          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <Answer label={t.answer} more={lang === "en" ? "Read more" : "Leer más"}>{d.answer}</Answer>
          </Reveal>

          {/* Cifras de casos ya publicadas, cada una enlazada a su ficha: el
              mismo panel de línea fina que las cifras del héroe de la portada. */}
          {d.proofs && (
            <Reveal>
              <section>
                <h2 className="h-section text-foreground">
                  {d.proofs.title}
                </h2>
                <ul className="mt-8 grid grid-cols-1 gap-y-8 border-t border-border pt-8 lg:grid-cols-3 lg:gap-x-10">
                  {d.proofs.items.map((p) => (
                    <li key={p.metric + p.client}>
                      <Link
                        href={href(p.href)}
                        className="group flex h-full gap-5 lg:flex-col lg:gap-0"
                      >
                        <span className="w-[6.5rem] shrink-0 whitespace-nowrap font-display text-5xl font-extrabold leading-[0.9] tabular-nums text-accent lg:w-auto lg:text-6xl">
                          {p.metric}
                        </span>
                        <span className="flex min-w-0 flex-col lg:contents">
                          <span className="text-[15px] leading-snug text-foreground-muted lg:mt-4">{p.label}</span>
                          <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-foreground group-hover:text-accent lg:pt-5">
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
                  <p className="eyebrow">{d.example.label}</p>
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
                  <div className="mt-5 border-l-2 border-accent pl-4">
                    <p className="eyebrow">{d.example.outcome.label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">{d.example.outcome.text}</p>
                  </div>
                  <p className="mt-4 text-xs text-foreground-muted">{d.example.note}</p>
                </div>
              </section>
            </Reveal>
          )}

          {/* Qué se automatiza: solo los títulos; cada explicación se abre al pulsar. */}
          <Reveal>
            <section>
              <SectionTitle>{d.automationsTitle}</SectionTitle>
              <div className="mt-6">
                <ListaDetalle items={d.automations} />
              </div>
            </section>
          </Reveal>

          {/* El caso real, con su cifra y el fotograma del vídeo. */}
          {caso && (
            <Reveal>
              <section className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div className={casoVideo ? "lg:col-span-5" : "lg:col-span-12"}>
                  <p>
                    <RotuloCaso lang={lang}>{caso.sector}</RotuloCaso>
                  </p>
                  <h2 className="h-sub mt-2 text-foreground">{caso.client}</h2>
                  <p className="mt-5 font-display text-6xl font-extrabold leading-none tabular-nums text-accent sm:text-7xl">
                    {caso.metric}
                  </p>
                  <p className="mt-3 max-w-[30ch] text-[15px] leading-snug text-foreground-muted">{caso.metricLabel}</p>
                  <Link
                    href={href(`/casos-de-exito/${caso.slug}`)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                  >
                    {t.readCase}
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
                {casoVideo && (
                  <Link
                    href={href(`/casos-de-exito/${caso.slug}`)}
                    className="group block w-full lg:col-span-7"
                  >
                    <FotogramaCaso src={casoVideo.poster} lang={lang} sizes="(max-width: 1024px) 100vw, 700px" />
                  </Link>
                )}
              </section>
            </Reveal>
          )}

          <Reveal>
            <OfertaPrecio ofertas={ofertas} lang={lang} />
          </Reveal>

          {/* Lo demás, plegado: sigue en el HTML, pero la página no lo enseña todo a la vez. */}
          <Reveal>
            <MasDetalle label={t.moreDetail}>
              <Plegado title={d.painsTitle}>
                <div className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                  {d.pains.map((p) => (
                    <div key={p.title}>
                      <h3 className="font-semibold text-foreground">{p.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </Plegado>

              {/* Como se empieza: pasos numerados con el plazo y el precio ya publicados. */}
              {d.ways && (
                <Plegado title={d.ways.title}>
                  {d.ways.lead && (
                    <p className="measure text-pretty leading-relaxed text-foreground-muted">{d.ways.lead}</p>
                  )}
                  <ol className="mt-4 flex flex-col divide-y divide-border">
                    {d.ways.items.map((w, i) => (
                      <li key={w.title} className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr] sm:gap-6">
                        <span className="font-display text-2xl font-extrabold leading-none tabular-nums text-foreground/35">
                          0{i + 1}
                        </span>
                        <div>
                          <h3 className="font-semibold text-foreground">{w.title}</h3>
                          <p className="mt-1 text-sm font-semibold text-accent">{w.meta}</p>
                          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{w.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </Plegado>
              )}

              {/* Para quien compra para sus clientes (agencias). */}
              {d.forClients && (
                <Plegado title={d.forClients.title}>
                  <p className="measure text-pretty leading-relaxed text-foreground">{d.forClients.text}</p>
                  <ul className="mt-4 flex flex-col gap-3">
                    {d.forClients.items.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}

              {/* De donde viene el metodo cuando no hay caso de cliente. La nota
                  que lo aclara va siempre debajo, no en letra pequena. */}
              {d.background && (
                <Plegado title={d.background.title}>
                  <div className="grid gap-x-10 gap-y-5 md:grid-cols-3">
                    {d.background.items.map((b) => (
                      <div key={b.title}>
                        <h3 className="font-semibold text-foreground">{b.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 border-l-2 border-accent pl-4 text-sm leading-relaxed text-foreground">
                    {d.background.note}
                  </p>
                </Plegado>
              )}

              {d.care && (
                <Plegado title={d.care.title}>
                  <ul className="flex flex-col gap-3">
                    {d.care.items.map((x) => (
                      <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}

              <Plegado title={d.metricsTitle}>
                <ul className="flex flex-col gap-2.5">
                  {d.metrics.map((m) => (
                    <li key={m} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                      {m}
                    </li>
                  ))}
                </ul>
              </Plegado>

              <Plegado title={t.timeline}>
                <p className="measure text-sm leading-relaxed text-foreground-muted">{d.timeline}</p>
              </Plegado>

              <Plegado title={t.after}>
                <p className="measure text-sm leading-relaxed text-foreground-muted">{t.afterText}</p>
              </Plegado>

              {posts.length > 0 && (
                <Plegado title={t.guides}>
                  <ul className="flex flex-col divide-y divide-border">
                    {posts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`}
                          className="group flex items-start justify-between gap-4 py-3 font-semibold text-foreground hover:text-accent-text"
                        >
                          <h3>{p.title}</h3>
                          <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}
            </MasDetalle>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.faq}</SectionTitle>
              <div className="mt-6">
                <Preguntas items={faqs} visibles={4} more={t.moreFaqs} />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.services}</SectionTitle>
              {/* Con vídeo: la pantalla del producto, como en /servicios (23-dic). */}
              {serviciosConPantalla.length > 0 && (
                <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {serviciosConPantalla.map((s) => (
                    <li key={s.slug}>
                      <Link href={href(`/servicios/${s.slug}`)} className="group block">
                        <PantallaServicio
                          src={SERVICIO_VIDEO[s.slug].ui}
                          lang={lang}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                        />
                        <span className="mt-4 flex items-start justify-between gap-3">
                          <h3 className="font-semibold text-foreground group-hover:text-accent-text">{s.title}</h3>
                          <ArrowUpRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-foreground-muted">{s.tagline}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {/* Sin vídeo: una fila por servicio. */}
              {serviciosSinPantalla.length > 0 && (
                <ul className={`border-t border-border ${serviciosConPantalla.length > 0 ? "mt-10" : "mt-6"}`}>
                  {serviciosSinPantalla.map((s) => (
                    <li key={s.slug} className="border-b border-border">
                      <Link href={href(`/servicios/${s.slug}`)} className="group flex h-full items-start justify-between gap-4 py-4">
                        <div>
                          <h3 className="font-semibold text-foreground group-hover:text-accent-text">{s.title}</h3>
                          <p className="mt-0.5 text-sm leading-relaxed text-foreground-muted">{s.tagline}</p>
                        </div>
                        <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </Reveal>

          <PageSources lang={lang} updated={LASTMOD.soluciones} sources={fuentes} />
        </div>
      </PageShell>
    </>
  );
}
