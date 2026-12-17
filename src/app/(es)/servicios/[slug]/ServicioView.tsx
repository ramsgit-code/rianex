import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus, Play, Plus } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { getServicio, type CaseClient } from "@/lib/servicios";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { CASOS, casoSlug } from "@/lib/casos";
import { MANTENIMIENTO } from "@/lib/mantenimiento";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";
import { OFERTAS_POR_SERVICIO, ofertasDe } from "@/lib/oferta-enlaces";
import { OfertaPrecio } from "@/components/OfertaPrecio";
import { LASTMOD } from "@/lib/lastmod";
import { fuentesServicio } from "@/lib/fuentes";
import { PageSources } from "@/components/PageSources";
import { Answer } from "@/components/ui/Answer";
import { ListaPlegada, Preguntas } from "@/components/ui/Preguntas";

// Pagina de un servicio. Componente de servidor a proposito: todo el texto
// (respuesta directa, FAQ, metodo) tiene que estar en el HTML que leen los
// rastreadores y los asistentes de IA, no aparecer al hidratar.
//
// Orden: en resumen → video y que consigues → asi funciona (ejemplo) → donde
// se usa (solo si la ficha trae `uses`, p. ej. control con camaras) → problema,
// para quien e incluye → encaja / no encaja → metodo → plazo e inversion →
// mantenimiento mensual (solo agentes y automatizaciones) → casos reales → FAQ
// → guias → otros servicios. La llamada a la consultoria
// la pone el pie de la pagina.
//
// 17-dic: la ficha media el doble que la portada en movil. Lo que se repite o
// alarga va plegado en <details> (respuestas de la FAQ, lo que incluye la
// operacion gestionada, las guias a partir de la cuarta y los servicios que no
// son del mismo trabajo): sigue en el HTML, pero no se ensena todo a la vez. El
// precio va en un solo bloque y los casos, en resumen con enlace a su pagina.

const LABELS = {
  es: {
    home: "Inicio",
    back: "Todos los servicios",
    answer: "En resumen",
    video: "Míralo en un minuto",
    videoDemo: "Demo con una llamada recreada en una clínica ficticia.",
    videoNote: "",
    outcomes: "¿Qué consigues?",
    flow: "Así funciona",
    flowNote: "Ejemplo ilustrativo",
    uses: "Dónde se usa",
    useLink: "Ver cómo funciona",
    problem: "¿Qué problema resuelve?",
    forWho: "¿Para quién es?",
    includes: "¿Qué incluye?",
    fit: "Encaja si…",
    notFit: "No encaja si…",
    method: "¿Cómo lo hacemos?",
    timeline: "¿Cuánto tarda?",
    price: "¿Cuánto cuesta?",
    priceNote: "El precio exacto se confirma en la consultoría gratuita, no antes.",
    cases: "Casos reales",
    focus: "Qué hicimos en este caso",
    readCase: "Leer el caso completo",
    caseVideo: "Con vídeo del caso",
    faq: "Preguntas frecuentes",
    guides: "Guías relacionadas",
    moreGuides: "Ver todas las guías",
    others: "Otros servicios",
    siblings: "Más piezas de",
    allServices: "Ver todos los servicios",
  },
  en: {
    home: "Home",
    back: "All services",
    answer: "In short",
    video: "Watch it in a minute",
    videoDemo: "Demo with a recreated call at a fictional clinic. Narrated in Spanish.",
    videoNote: "Narrated in Spanish.",
    outcomes: "What do you get?",
    flow: "How it works",
    flowNote: "Illustrative example",
    uses: "Where it is used",
    useLink: "See how it works",
    problem: "What problem does it solve?",
    forWho: "Who is it for?",
    includes: "What is included?",
    fit: "A good fit if…",
    notFit: "Not a fit if…",
    method: "How do we do it?",
    timeline: "How long does it take?",
    price: "How much does it cost?",
    priceNote: "The exact price is confirmed in the free consultation, not before.",
    cases: "Real cases",
    focus: "What we did in this case",
    readCase: "Read the full case study",
    caseVideo: "Case video available",
    faq: "Frequently asked questions",
    guides: "Related guides",
    moreGuides: "See all guides",
    others: "Other services",
    siblings: "More pieces of",
    allServices: "See all services",
  },
} as const;

// El primer paso del ejemplo es lo que llega (rojo: hoy a mano), los del
// medio lo que hace el sistema (ambar) y el ultimo lo que queda hecho (verde).
const FLOW_BAR = ["bg-stop", "bg-accent", "bg-accent", "bg-go"];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-section text-foreground">
      {children}
    </h2>
  );
}

function SmallTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="eyebrow">
      {children}
    </h2>
  );
}

export function ServicioView({ slug, lang }: { slug: string; lang: Lang }) {
  const c = content[lang];
  const t = LABELS[lang];
  const base = c.servicios.items.find((i) => i.slug === slug)!;
  // El trabajo del que este servicio es pieza (el grupo extra no tiene resultado).
  const job = c.servicios.groups.find((g) => !g.extra && g.slugs.includes(slug));
  const d = getServicio(slug, lang)!;
  const video = SERVICIO_VIDEO[slug];
  const href = (path: string) => localizePath(path, lang);
  const pageUrl = `${SITE_URL}${href(`/servicios/${slug}`)}`;

  const casos = d.cases
    .map((client) => {
      const ficha = c.cases.items.find((i) => i.client === client);
      const caseSlug = casoSlug(client);
      if (!ficha || !caseSlug) return null;
      return { ficha, slug: caseSlug, hasVideo: Boolean(CASOS[caseSlug]?.video) };
    })
    .filter((x) => x !== null);
  const posts = d.posts.map((s) => getPost(s, lang) ?? getPost(s)).filter((p) => p !== null);
  const otros = c.servicios.items.filter((i) => i.slug !== slug);
  // A la vista, las otras piezas del mismo trabajo (o del grupo extra); el resto, plegado.
  const grupo = c.servicios.groups.find((g) => g.slugs.includes(slug));
  const hermanos = grupo ? otros.filter((o) => grupo.slugs.includes(o.slug)) : [];
  const otrosVisibles = hermanos.length > 0 ? hermanos : otros;
  const otrosPlegados = hermanos.length > 0 ? otros.filter((o) => !grupo!.slugs.includes(o.slug)) : [];
  const chip = (o: (typeof otros)[number]) => (
    <li key={o.slug}>
      <Link
        href={href(`/servicios/${o.slug}`)}
        className="inline-flex items-center gap-1.5 border border-foreground/25 px-3.5 py-1.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
      >
        {o.title}
        {SERVICIO_VIDEO[o.slug] && <Play size={11} aria-hidden className="fill-current text-muted" />}
      </Link>
    </li>
  );
  const mant = d.maintenance ? MANTENIMIENTO[lang] : null;
  const tiers =
    d.price === "advisory"
      ? c.pricing.tiers.slice(1)
      : d.price === "tiers"
        ? c.pricing.tiers
        : [];

  const fuentes = fuentesServicio(slug, lang);
  const ofertas = ofertasDe(OFERTAS_POR_SERVICIO[slug]);
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": pageUrl,
      url: pageUrl,
      name: d.seoTitle,
      description: d.metaDescription,
      inLanguage: lang === "es" ? "es-ES" : "en",
      dateModified: LASTMOD.servicios,
      mainEntity: { "@id": `${pageUrl}#servicio` },
      ...(fuentes.length > 0 && {
        citation: fuentes.map((f) => ({ "@type": "CreativeWork", name: f.label, url: f.url })),
      }),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#servicio`,
      name: base.title,
      description: d.answer,
      url: pageUrl,
      serviceType: base.title,
      areaServed: ["ES", "Latinoamérica"],
      inLanguage: lang === "es" ? "es-ES" : "en",
      provider: {
        "@type": "ProfessionalService",
        "@id": ORGANIZATION_ID,
        name: "Rianex",
        url: SITE_URL,
        founder: { "@type": "Person", name: "Ramiro Pérez Rodero" },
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
      mainEntity: d.faqs.map((f) => ({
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
        { "@type": "ListItem", position: 2, name: c.servicios.tag, item: `${SITE_URL}${href("/servicios")}` },
        { "@type": "ListItem", position: 3, name: base.title, item: pageUrl },
      ],
    },
  ];
  if (video) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: base.title,
      description: d.answer,
      thumbnailUrl: `${SITE_URL}${video.poster}`,
      contentUrl: `${SITE_URL}${video.src}`,
      uploadDate: video.uploadDate,
      duration: video.duration,
      inLanguage: "es-ES",
    });
  }

  const outcomesList = (
    <ul className="flex flex-col gap-4">
      {d.outcomes.map((o) => (
        <li key={o} className="flex items-start gap-3 text-lg font-medium leading-snug text-foreground">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-go text-white">
            <Check size={14} aria-hidden />
          </span>
          {o}
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={c.servicios.tag} title={base.title} description={base.tagline}
        // Sin este botón la ficha no tenía ninguna llamada a la consultoría
        // hasta el pie, y en móvil el del menú va escondido.
        cta={{ href: href("/diagnostico"), label: c.pageCta.button }}
      >
        <div className="flex flex-col gap-14 sm:gap-20">
          <Link
            href={href("/servicios")}
            className="-mt-4 inline-flex items-center gap-1.5 self-start text-sm text-foreground-muted hover:text-foreground"
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>

          {/* El resultado del que este servicio es pieza (cuatro trabajos, 16-dic). */}
          {job && (
            <Link
              href={`${href("/servicios")}#${job.id}`}
              className="group -mt-6 block border border-border p-5 transition-colors hover:border-accent sm:p-6"
            >
              <span className="eyebrow">
                {c.servicios.partOf}: {job.title}
              </span>
              <span className="h-sub mt-2 flex items-start justify-between gap-4 text-foreground group-hover:text-accent">
                {job.result}
                <ArrowUpRight size={20} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent" />
              </span>
            </Link>
          )}

          {/* Respuesta directa: lo primero que extrae un buscador o un asistente. */}
          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <Answer label={t.answer}>{d.answer}</Answer>
          </Reveal>

          {/* Video (si lo hay) y lo que consigue el cliente */}
          <Reveal>
            {video ? (
              <section className="grid gap-8 md:grid-cols-[1.45fr_1fr] md:items-start">
                <div>
                  <SmallTitle>{t.video}</SmallTitle>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={video.poster}
                    className="mt-3 aspect-video w-full border border-border bg-ink"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                  {(video.note || video.demo || t.videoNote) && (
                    <p className="mt-2 text-xs text-muted">
                      {video.note ? video.note[lang] : video.demo ? t.videoDemo : t.videoNote}
                    </p>
                  )}
                </div>
                <div className="border border-border bg-card p-6 sm:p-7">
                  <SmallTitle>{t.outcomes}</SmallTitle>
                  <div className="mt-5">{outcomesList}</div>
                </div>
              </section>
            ) : (
              <section className="border border-border bg-card p-6 sm:p-8">
                <SmallTitle>{t.outcomes}</SmallTitle>
                <div className="mt-5">{outcomesList}</div>
              </section>
            )}
          </Reveal>

          {/* Ejemplo paso a paso: de lo que llega a lo que queda hecho */}
          <Reveal>
            <section>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <SectionTitle>{t.flow}</SectionTitle>
                <span className="data-tag">{t.flowNote}</span>
              </div>
              <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {d.flow.map((f, i) => (
                  <li key={f.label} className="relative flex flex-col border border-border bg-card">
                    <span aria-hidden className={`block h-0.5 w-full ${FLOW_BAR[i] ?? "bg-accent"}`} />
                    <div className="flex flex-1 flex-col p-5">
                      <p className="font-display text-[13px] font-bold uppercase tracking-[0.1em] text-foreground">
                        <span className="tabular-nums text-accent-text">0{i + 1}</span>{" "}
                        {f.label}
                      </p>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{f.text}</p>
                    </div>
                    {i < d.flow.length - 1 && (
                      <ArrowRight
                        size={18}
                        aria-hidden
                        className="absolute -right-[15px] top-1/2 z-10 hidden -translate-y-1/2 bg-background text-muted lg:block"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* Donde se usa, por tipo de negocio. Las landings de /l/ solo existen en castellano. */}
          {d.uses && d.uses.length > 0 && (
            <Reveal>
              <section>
                <SectionTitle>{t.uses}</SectionTitle>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {d.uses.map((u) => (
                    <li key={u.title} className="flex flex-col border border-border bg-card">
                      <span aria-hidden className={`block h-0.5 w-full ${u.href ? "bg-go" : "bg-border"}`} />
                      <div className="flex flex-1 flex-col p-5">
                        <p className="h-item text-foreground">
                          {u.title}
                        </p>
                        <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{u.desc}</p>
                        {u.href && lang === "es" && (
                          <Link
                            href={u.href}
                            className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                          >
                            {t.useLink}
                            <ArrowUpRight size={14} aria-hidden />
                          </Link>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-6">
                <div>
                  <SmallTitle>{t.problem}</SmallTitle>
                  <p className="mt-2 leading-relaxed text-foreground-muted">{base.problem}</p>
                </div>
                <div>
                  <SmallTitle>{t.forWho}</SmallTitle>
                  <p className="mt-2 leading-relaxed text-foreground-muted">{base.forWho}</p>
                </div>
              </div>
              <div>
                <SmallTitle>{t.includes}</SmallTitle>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {base.deliverables.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-foreground-muted">
                      <span className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center bg-go text-white">
                        <Check size={10} />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-5 md:grid-cols-2">
              <div className="card">
                <h2 className="h-card text-foreground">{t.fit}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {d.fit.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card">
                <h2 className="h-card text-foreground">{t.notFit}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {d.notFit.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                      <Minus size={16} className="mt-0.5 shrink-0 text-muted" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.method}</SectionTitle>
              <ol className="mt-6 grid gap-x-10 border-t border-border sm:grid-cols-2">
                {d.steps.map((step, i) => (
                  <li key={step.title} className="border-b border-border py-5">
                    <span className="font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">0{i + 1}</span>
                    <h3 className="h-card mt-2 text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{step.desc}</p>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-5 md:grid-cols-[1fr_1.6fr]">
              <div className="card">
                <h2 className="h-card text-foreground">{t.timeline}</h2>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{d.timeline}</p>
              </div>
              <div className="card">
                <h2 className="h-card text-foreground">{t.price}</h2>
                {tiers.length > 0 ? (
                  <>
                    <dl className={`mt-3 grid gap-3 ${tiers.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {tiers.map((tier) => (
                        <div key={tier.name}>
                          <dt className="eyebrow">{tier.name}</dt>
                          <dd className="mt-1 font-semibold text-foreground">{tier.range}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-4 text-xs text-muted">{d.priceNote ?? t.priceNote}</p>
                  </>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{d.priceNote}</p>
                )}
                {ofertas.length > 0 && <OfertaPrecio ofertas={ofertas} lang={lang} compact />}
                <Link href={href("/diagnostico")} className="btn-primary mt-6">
                  {c.pageCta.button}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </section>
          </Reveal>

          {/* Mantenimiento mensual: lo que incluye el retainer, en las fichas de agentes y automatizaciones. */}
          {mant && (
            <Reveal>
              <section className="border border-border bg-card p-6 sm:p-8">
                <span className="data-tag">{mant.tag}</span>
                <div className="mt-4">
                  <SectionTitle>{mant.title}</SectionTitle>
                </div>
                <p className="measure mt-4 leading-relaxed text-foreground-muted">{mant.lead}</p>
                <div className="mt-6 border-b border-border">
                  {mant.items.map((item) => (
                    <details key={item.title} className="group border-t border-border [&_summary::-webkit-details-marker]:hidden">
                      <summary className="flex cursor-pointer list-none items-start gap-3 py-3.5 text-foreground transition-colors hover:text-accent-text">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-go text-white">
                          <Check size={14} aria-hidden />
                        </span>
                        <h3 className="flex-1 font-semibold leading-snug">{item.title}</h3>
                        <Plus size={20} aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-45" />
                      </summary>
                      <p className="measure pb-4 pl-9 text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
                    </details>
                  ))}
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm leading-relaxed text-foreground">{mant.price}</p>
                  <Link
                    href={mant.link.href}
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                  >
                    {mant.link.label}
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              </section>
            </Reveal>
          )}

          {/* Casos reales. Hospital Capilar lleva "Con Growth4U" en su etiqueta. */}
          {casos.length > 0 && (
            <Reveal>
              <section>
                <h2 className="h-section text-foreground">{t.cases}</h2>
                <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
                  {casos.map(({ ficha, slug: cs, hasVideo }) => (
                    <li key={cs} className="py-6">
                      <p className="eyebrow">
                        {ficha.sector}
                      </p>
                      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <h3 className="h-sub text-foreground">{ficha.client}</h3>
                          <p className="mt-1 text-sm font-medium text-accent">{ficha.tag}</p>
                        </div>
                        <p className="sm:text-right">
                          <span className="block font-display text-4xl font-extrabold tabular-nums text-accent">{ficha.metric}</span>
                          <span className="block max-w-[26ch] text-sm text-foreground-muted">{ficha.metricLabel}</span>
                        </p>
                      </div>
                      {d.caseFocus?.[ficha.client as CaseClient] && (
                        <div className="mt-5">
                          <h4 className="eyebrow">{t.focus}</h4>
                          <p className="measure mt-1.5 text-sm leading-relaxed text-foreground-muted">
                            {d.caseFocus[ficha.client as CaseClient]}
                          </p>
                        </div>
                      )}
                      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                        <Link
                          href={href(`/casos-de-exito/${cs}`)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                        >
                          {t.readCase}
                          <ArrowRight size={15} />
                        </Link>
                        {hasVideo && (
                          <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] text-foreground-muted">
                            <Play size={11} aria-hidden className="fill-current" />
                            {t.caseVideo}
                          </span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section>
              <SectionTitle>{t.faq}</SectionTitle>
              <div className="mt-6">
                <Preguntas items={d.faqs} />
              </div>
            </section>
          </Reveal>

          {posts.length > 0 && (
            <Reveal>
              <section>
                <SectionTitle>{t.guides}</SectionTitle>
                <ListaPlegada
                  className="mt-6"
                  items={posts}
                  visibles={4}
                  more={t.moreGuides}
                  render={(p) => (
                    <li key={p.slug}>
                      <Link
                        href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`}
                        className="group flex items-start justify-between gap-4 py-4 font-semibold text-foreground hover:text-accent-text"
                      >
                        <h3>{p.title}</h3>
                        <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                      </Link>
                    </li>
                  )}
                />
              </section>
            </Reveal>
          )}

          <nav aria-label={t.others}>
            <h2 className="eyebrow">{job && hermanos.length > 0 ? `${t.siblings} ${job.title}` : t.others}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">{otrosVisibles.map(chip)}</ul>
            {otrosPlegados.length > 0 && (
              <details className="[&>summary::-webkit-details-marker]:hidden">
                <summary className="mt-4 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  {t.allServices}
                </summary>
                <ul className="mt-4 flex flex-wrap gap-2">{otrosPlegados.map(chip)}</ul>
              </details>
            )}
          </nav>

          <PageSources lang={lang} updated={LASTMOD.servicios} sources={fuentes} />
        </div>
      </PageShell>
    </>
  );
}
