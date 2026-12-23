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
import { Preguntas } from "@/components/ui/Preguntas";

// Pagina de un servicio. Componente de servidor a proposito: todo el texto
// (respuesta directa, FAQ, metodo) tiene que estar en el HTML que leen los
// rastreadores y los asistentes de IA, no aparecer al hidratar.
//
// Orden desde el 23-dic (Ramiro: fichas mas cortas): en resumen (una frase) →
// video y que consigues → asi funciona (ejemplo) → que incluye, plazo y precio
// → casos reales → «Mas detalle» plegado (problema y para quien, encaje,
// metodo, operacion gestionada, donde se usa, guias) → FAQ (cuatro a la vista)
// → otros servicios. Lo plegado va en <details>: sigue en el HTML. La llamada
// a la consultoria la pone el pie de la pagina.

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
    moreDetail: "Más detalle",
    problemWho: "¿Qué problema resuelve y para quién es?",
    fitTitle: "¿Encaja con tu empresa?",
    moreFaqs: "Ver las demás preguntas",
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
    moreDetail: "More detail",
    problemWho: "What problem does it solve and who is it for?",
    fitTitle: "Is it a fit for your company?",
    moreFaqs: "See the other questions",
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

// Fila plegada del bloque «Más detalle». Grupo con nombre para que el «+» no
// gire por un <details> de dentro.
function Plegado({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group/pleg border-t border-border [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-foreground transition-colors hover:text-accent-text sm:py-5">
        <h2 className="text-base font-semibold sm:text-lg">{title}</h2>
        <Plus size={22} aria-hidden className="mt-0.5 shrink-0 text-accent transition-transform duration-300 group-open/pleg:rotate-45" />
      </summary>
      <div className="pb-8 pt-1">{children}</div>
    </details>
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
        className="inline-flex items-center gap-1.5 py-1 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent-text"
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
          {/* Volver y, en la misma línea, el trabajo del que este servicio es pieza. */}
          <div className="-mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Link
              href={href("/servicios")}
              className="inline-flex items-center gap-1.5 text-foreground-muted hover:text-foreground"
            >
              <ArrowLeft size={15} />
              {t.back}
            </Link>
            {job && (
              <Link
                href={`${href("/servicios")}#${job.id}`}
                className="inline-flex items-center gap-1 text-foreground-muted hover:text-foreground"
              >
                {c.servicios.partOf}:
                <span className="font-semibold text-foreground">{job.title}</span>
                <ArrowUpRight size={14} aria-hidden />
              </Link>
            )}
          </div>

          {/* Respuesta directa: lo primero que extrae un buscador o un asistente. */}
          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <Answer label={t.answer} more={lang === "en" ? "Read more" : "Leer más"}>{d.answer}</Answer>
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
                    className="mt-3 aspect-video w-full rounded-lg bg-ink"
                  >
                    <source src={video.src} type="video/mp4" />
                  </video>
                  {(video.note || video.demo || t.videoNote) && (
                    <p className="mt-2 text-xs text-muted">
                      {video.note ? video.note[lang] : video.demo ? t.videoDemo : t.videoNote}
                    </p>
                  )}
                </div>
                <div>
                  <SmallTitle>{t.outcomes}</SmallTitle>
                  <div className="mt-5">{outcomesList}</div>
                </div>
              </section>
            ) : (
              <section className="border-t border-border pt-6">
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
                  <li key={f.label} className="relative flex flex-col">
                    <span aria-hidden className={`block h-0.5 w-full ${FLOW_BAR[i] ?? "bg-accent"}`} />
                    <div className="flex flex-1 flex-col pb-2 pr-5 pt-4">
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
                        className="absolute -right-[3px] top-4 z-10 hidden text-muted lg:block"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          {/* Qué incluye, plazo y precio: lo que se decide con esta ficha. */}
          <Reveal>
            <section className="grid gap-10 md:grid-cols-2">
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
              <div className="flex flex-col gap-7">
                <div>
                  <SmallTitle>{t.timeline}</SmallTitle>
                  <p className="mt-2 leading-relaxed text-foreground-muted">{d.timeline}</p>
                </div>
                <div>
                  <SmallTitle>{t.price}</SmallTitle>
                  {tiers.length > 0 ? (
                    <>
                      <dl className={`mt-3 grid gap-3 ${tiers.length > 1 ? "sm:grid-cols-2" : ""}`}>
                        {tiers.map((tier) => (
                          <div key={tier.name}>
                            <dt className="text-sm text-foreground-muted">{tier.name}</dt>
                            <dd className="mt-1 font-semibold text-foreground">{tier.range}</dd>
                          </div>
                        ))}
                      </dl>
                      <p className="mt-4 text-xs text-muted">{d.priceNote ?? t.priceNote}</p>
                    </>
                  ) : (
                    <p className="mt-2 leading-relaxed text-foreground-muted">{d.priceNote}</p>
                  )}
                  {ofertas.length > 0 && <OfertaPrecio ofertas={ofertas} lang={lang} compact />}
                  <Link href={href("/diagnostico")} className="btn-primary mt-6">
                    {c.pageCta.button}
                    <ArrowRight size={16} aria-hidden />
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Casos reales, en una fila cada uno. Hospital Capilar lleva "Con Growth4U" en su etiqueta. */}
          {casos.length > 0 && (
            <Reveal>
              <section>
                <h2 className="h-section text-foreground">{t.cases}</h2>
                <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
                  {casos.map(({ ficha, slug: cs, hasVideo }) => (
                    <li key={cs} className="py-6">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <p className="eyebrow">{ficha.sector}</p>
                          <h3 className="h-sub mt-2 text-foreground">{ficha.client}</h3>
                          <p className="mt-1 text-sm font-medium text-accent">{ficha.tag}</p>
                        </div>
                        <p className="sm:text-right">
                          <span className="block font-display text-4xl font-extrabold tabular-nums text-accent">{ficha.metric}</span>
                          <span className="block max-w-[26ch] text-sm text-foreground-muted">{ficha.metricLabel}</span>
                        </p>
                      </div>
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
                      {d.caseFocus?.[ficha.client as CaseClient] && (
                        <details className="mt-3 [&>summary::-webkit-details-marker]:hidden">
                          <summary className="inline-flex cursor-pointer list-none text-sm text-foreground-muted underline decoration-border decoration-2 underline-offset-4 hover:text-foreground">
                            {t.focus}
                          </summary>
                          <p className="measure mt-2 text-sm leading-relaxed text-foreground-muted">
                            {d.caseFocus[ficha.client as CaseClient]}
                          </p>
                        </details>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {/* Lo demás, plegado: sigue en el HTML, pero la ficha no lo enseña todo a la vez. */}
          <Reveal>
            <section>
              <p className="eyebrow">{t.moreDetail}</p>
              <div className="mt-4 border-b border-border">
                <Plegado title={t.problemWho}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="eyebrow">{t.problem}</h3>
                      <p className="mt-2 leading-relaxed text-foreground-muted">{base.problem}</p>
                    </div>
                    <div>
                      <h3 className="eyebrow">{t.forWho}</h3>
                      <p className="mt-2 leading-relaxed text-foreground-muted">{base.forWho}</p>
                    </div>
                  </div>
                </Plegado>

                <Plegado title={t.fitTitle}>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div>
                      <h3 className="h-card text-foreground">{t.fit}</h3>
                      <ul className="mt-4 flex flex-col gap-3">
                        {d.fit.map((x) => (
                          <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                            <Check size={16} className="mt-0.5 shrink-0 text-accent-text" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="h-card text-foreground">{t.notFit}</h3>
                      <ul className="mt-4 flex flex-col gap-3">
                        {d.notFit.map((x) => (
                          <li key={x} className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground-muted">
                            <Minus size={16} className="mt-0.5 shrink-0 text-muted" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Plegado>

                <Plegado title={t.method}>
                  <ol className="grid gap-x-10 border-t border-border sm:grid-cols-2">
                    {d.steps.map((step, i) => (
                      <li key={step.title} className="border-b border-border py-5">
                        <span className="font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">0{i + 1}</span>
                        <h3 className="h-card mt-2 text-foreground">{step.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{step.desc}</p>
                      </li>
                    ))}
                  </ol>
                </Plegado>

                {/* Mantenimiento mensual: lo que incluye la cuota, en las fichas de agentes y automatizaciones. */}
                {mant && (
                  <Plegado title={mant.title}>
                    <p className="measure leading-relaxed text-foreground-muted">{mant.lead}</p>
                    <ul className="mt-5 flex flex-col gap-4">
                      {mant.items.map((item) => (
                        <li key={item.title} className="flex items-start gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-go text-white">
                            <Check size={14} aria-hidden />
                          </span>
                          <div>
                            <h3 className="font-semibold leading-snug text-foreground">{item.title}</h3>
                            <p className="measure mt-1 text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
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
                  </Plegado>
                )}

                {/* Donde se usa, por tipo de negocio. Las landings de /l/ solo existen en castellano. */}
                {d.uses && d.uses.length > 0 && (
                  <Plegado title={t.uses}>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {d.uses.map((u) => (
                    <li key={u.title} className="flex flex-col">
                      <span aria-hidden className={`block h-0.5 w-full ${u.href ? "bg-go" : "bg-border"}`} />
                      <div className="flex flex-1 flex-col pb-2 pr-5 pt-4">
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
                  </Plegado>
                )}

                {posts.length > 0 && (
                  <Plegado title={t.guides}>
                    <ul className="flex flex-col divide-y divide-border border-y border-border">
                      {posts.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`}
                            className="group flex items-start justify-between gap-4 py-4 font-semibold text-foreground hover:text-accent-text"
                          >
                            <h3>{p.title}</h3>
                            <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Plegado>
                )}
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.faq}</SectionTitle>
              <div className="mt-6">
                <Preguntas items={d.faqs} visibles={4} more={t.moreFaqs} />
              </div>
            </section>
          </Reveal>

          <nav aria-label={t.others}>
            <h2 className="eyebrow">{job && hermanos.length > 0 ? `${t.siblings} ${job.title}` : t.others}</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">{otrosVisibles.map(chip)}</ul>
            {otrosPlegados.length > 0 && (
              <details className="[&>summary::-webkit-details-marker]:hidden">
                <summary className="mt-4 inline-flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  {t.allServices}
                </summary>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">{otrosPlegados.map(chip)}</ul>
              </details>
            )}
          </nav>

          <PageSources lang={lang} updated={LASTMOD.servicios} sources={fuentes} />
        </div>
      </PageShell>
    </>
  );
}
