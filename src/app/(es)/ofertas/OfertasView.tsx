import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { localizePath, type Lang } from "@/lib/i18n";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";
import { LASTMOD } from "@/lib/lastmod";
import { PageSources } from "@/components/PageSources";
import {
  LINEAS,
  OFERTAS,
  ofertasDeLinea,
  precioCuota,
  precioProyecto,
  precioTexto,
  rotuloPrecio,
  type Oferta,
  type ProofKind,
} from "@/lib/ofertas";

// Pagina de ofertas cerradas. Componente de servidor a proposito: precios,
// plazos y pruebas tienen que estar en el HTML que leen los rastreadores y
// los asistentes de IA. Cada oferta lleva su ancla (#slug) para enlazarla
// desde otras paginas.

const LABELS = {
  es: {
    home: "Inicio",
    tag: "Ofertas",
    title: "Ofertas cerradas",
    description:
      "Un ejemplo de cada uno de los cuatro trabajos que hacemos por ti, con lo que entregamos, cuánto tarda y desde cuánto cuesta, y la prueba que lo respalda.",
    answer: "En resumen",
    answerText:
      "Once ofertas con alcance, plazo y precio de partida publicados, agrupadas en los cuatro trabajos que hacemos por ti: atender y agendar, seguimiento comercial, operaciones y papeleo, y responsable de IA externo. De cada trabajo enseñamos una oferta entera y el resto quedan plegadas debajo. Casi todas tienen dos partes: una implantación a precio cerrado y una cuota mensual con la que operamos el sistema, lo vigilamos y lo mejoramos, para que tu equipo no tenga que hacerlo. Las auditorías son trabajos cerrados, sin cuota. Todos los precios son sin IVA. El precio exacto lo cerramos por escrito tras la consultoría gratuita de 30 minutos, antes de empezar.",
    index: "Ir a un trabajo",
    more: "Otras ofertas de este trabajo",
    open: "Ver la oferta",
    forWho: "Para quién",
    problem: "El problema",
    deliverables: "Qué entregamos",
    timeline: "Plazo",
    price: "Precio",
    monthly: "Operación mensual",
    proof: { caso: "Caso real", propio: "Lo usamos nosotros", fundador: "Quién lo hace" } as Record<ProofKind, string>,
    cta: "Pedir esta oferta",
    closingTitle: "Si tu caso no encaja en ninguna",
    closingText:
      "Estas once tienen alcance y precio publicados; un trabajo completo, con varias piezas, lo presupuestamos según el volumen. En la consultoría gratuita dibujamos contigo el proceso y te decimos qué haríamos, en cuánto tiempo y por cuánto. Te quedas el mapa.",
    closingCta: "Pide el mapa de tu proceso",
    services: "Ver todos los servicios",
    catalog: "Ofertas cerradas de Rianex",
    faqTitle: "¿Cuánto cuesta y cuánto tarda cada oferta?",
    faqQ: "{name}: ¿cuánto cuesta y cuánto tarda?",
    faqPlazo: "Plazo",
    faqFor: "Pensado para",
    tableTitle: "Las once ofertas en una tabla",
    tableOffer: "Oferta",
    tableFor: "Para quién",
    tablePrice: "Precio de partida",
    tableMonthly: "Operación",
    tableTimeline: "Plazo",
    tableNote: "Precios sin IVA, actualizados el 16 de diciembre de 2026. El precio exacto se confirma por escrito tras la consultoría gratuita.",
    roiLink: "Calculadora de ROI y ahorro de automatización",
    roiText: "Estima horas liberadas, neto el primer año y meses de payback antes de pedir presupuesto.",
    ausenciasLink: "Calculadora de coste de ausencias en tu clínica",
    ausenciasText: "Cuánto ingreso se pierde en huecos vacíos y cuánto recuperarían recordatorios con confirmación y lista de espera.",
  },
  en: {
    home: "Home",
    tag: "Offers",
    title: "Fixed-price offers",
    description:
      "One example of each of the four jobs we do for you, with what we deliver, how long it takes and the starting price, and the proof behind it.",
    answer: "In short",
    answerText:
      "Eleven offers with published scope, timeline and starting price, grouped under the four jobs we do for you: answering and booking, sales follow-up, operations and paperwork, and outsourced head of AI. For each job we show one offer in full and the rest are folded underneath. Most have two parts: a fixed-price implementation and a monthly fee for us to run the system, monitor it and improve it, so your team doesn't have to. Audits are one-off pieces of work with no fee. All prices exclude VAT. We confirm the exact price in writing after the free 30-minute consultation, before any work starts.",
    index: "Jump to a job",
    more: "Other offers for this job",
    open: "See the offer",
    forWho: "Who it is for",
    problem: "The problem",
    deliverables: "What we deliver",
    timeline: "Timeline",
    price: "Price",
    monthly: "Monthly operation",
    proof: { caso: "Real case", propio: "We use it ourselves", fundador: "Who builds it" } as Record<ProofKind, string>,
    cta: "Ask for this offer",
    closingTitle: "If your case fits none of them",
    closingText:
      "These eleven have published scope and prices; a whole job, with several pieces, we quote according to volume. In the free consultation we map the process with you and tell you what we would do, how long it would take and what it would cost. You keep the map.",
    closingCta: "Get your process map",
    services: "See all services",
    catalog: "Rianex fixed-price offers",
    faqTitle: "How much does each offer cost and how long does it take?",
    faqQ: "{name}: how much does it cost and how long does it take?",
    faqPlazo: "Timeline",
    faqFor: "Built for",
    tableTitle: "The eleven offers in one table",
    tableOffer: "Offer",
    tableFor: "Who it is for",
    tablePrice: "Starting price",
    tableMonthly: "Operation",
    tableTimeline: "Timeline",
    tableNote: "Prices exclude VAT, updated 16 December 2026. The exact price is confirmed in writing after the free consultation.",
    roiLink: "AI automation ROI and savings calculator",
    roiText: "Estimate hours freed, first-year net and payback months before asking for a quote.",
    ausenciasLink: "Clinic no-show cost calculator",
    ausenciasText: "How much revenue empty slots lose and how much reminders with confirmation and a waitlist would recover.",
  },
} as const;

function precioSchema(o: Oferta) {
  const specs: Record<string, unknown>[] = [
    {
      "@type": "PriceSpecification",
      ...(o.price.from ? { minPrice: o.price.amount } : { price: o.price.amount }),
      priceCurrency: "EUR",
      valueAddedTaxIncluded: false,
    },
  ];
  if (o.monthly) {
    specs.push({
      "@type": "UnitPriceSpecification",
      ...(o.monthly.from ? { minPrice: o.monthly.amount } : { price: o.monthly.amount }),
      priceCurrency: "EUR",
      unitCode: "MON",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
      valueAddedTaxIncluded: false,
    });
  }
  return specs;
}

function buildJsonLd(lang: Lang) {
  const t = LABELS[lang];
  const pre = `${SITE_URL}${lang === "en" ? "/en" : ""}`;
  const url = `${pre}/ofertas`;
  const provider = { "@type": "ProfessionalService", "@id": ORGANIZATION_ID, name: "Rianex", url: SITE_URL };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.home, item: pre || SITE_URL },
      { "@type": "ListItem", position: 2, name: t.title, item: url },
    ],
  };

  const catalog = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${url}#catalogo`,
    name: t.catalog,
    url,
    inLanguage: lang === "en" ? "en" : "es-ES",
    itemListElement: LINEAS.map((linea) => ({
      "@type": "OfferCatalog",
      name: linea[lang].name,
      description: linea[lang].summary,
      itemListElement: ofertasDeLinea(linea.id).map((o) => {
        const copy = o[lang];
        return {
          "@type": "Offer",
          "@id": `${url}#${o.slug}`,
          url: `${url}#${o.slug}`,
          name: copy.name,
          description: copy.problem,
          priceCurrency: "EUR",
          ...(o.price.from ? {} : { price: o.price.amount }),
          priceSpecification: precioSchema(o),
          offeredBy: { "@id": ORGANIZATION_ID },
          itemOffered: {
            "@type": "Service",
            name: copy.name,
            description: copy.problem,
            audience: { "@type": "BusinessAudience", audienceType: copy.forWho },
            serviceType: linea[lang].name,
            areaServed: ["ES", "Latinoamérica"],
            provider,
          },
        };
      }),
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: preguntas(lang).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": url,
    url,
    name: t.title,
    inLanguage: lang === "en" ? "en" : "es-ES",
    dateModified: LASTMOD.ofertas,
    mainEntity: { "@id": `${url}#catalogo` },
  };

  return [page, breadcrumb, catalog, faq];
}

const capital = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
// Minuscula inicial salvo siglas ("B2B", "IA"): no si le sigue otra mayuscula o un numero.
const minuscula = (x: string) => (/^[A-ZÁÉÍÓÚ](?![A-Z0-9])/.test(x) ? x.charAt(0).toLowerCase() + x.slice(1) : x);

/**
 * Una pregunta por oferta con su precio, plazo y para quien: lo que se pregunta
 * a un asistente («cuanto cuesta un clasificador de correo con IA»). Sale de
 * los mismos datos que las tarjetas, sin texto nuevo.
 */
function preguntas(lang: Lang) {
  const t = LABELS[lang];
  return LINEAS.flatMap((linea) =>
    ofertasDeLinea(linea.id).map((o) => {
      const copy = o[lang];
      return {
        slug: o.slug,
        q: t.faqQ.replace("{name}", copy.name),
        a: `${capital(precioTexto(o, lang))}. ${t.faqPlazo}: ${minuscula(copy.timeline)}. ${t.faqFor} ${minuscula(copy.forWho)}`,
      };
    }),
  );
}

function SmallTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">{children}</h4>
  );
}

function OfertaCard({ o, lang, anchor = true }: { o: Oferta; lang: Lang; anchor?: boolean }) {
  const t = LABELS[lang];
  const copy = o[lang];
  const href = (path: string) => localizePath(path, lang);
  const cuota = precioCuota(o, lang);

  return (
    <article
      id={anchor ? o.slug : undefined}
      className="grid scroll-mt-28 border-2 border-ink bg-white md:grid-cols-[1.5fr_1fr]"
    >
      <div className="flex flex-col p-5 sm:p-8">
        {/* Plegada, el título ya está en el <summary>. */}
        {anchor && (
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase leading-[0.95] text-foreground sm:leading-[0.95]">
            <a href={`#${o.slug}`} className="hover:text-accent-text">
              {copy.name}
            </a>
          </h3>
        )}

        <div className={`${anchor ? "mt-5 sm:mt-6" : ""} grid gap-4 sm:grid-cols-2 sm:gap-5`}>
          <div>
            <SmallTitle>{t.forWho}</SmallTitle>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{copy.forWho}</p>
          </div>
          <div>
            <SmallTitle>{t.problem}</SmallTitle>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{copy.problem}</p>
          </div>
        </div>

        <div className="mt-5 sm:mt-6">
          <SmallTitle>{t.deliverables}</SmallTitle>
          <ul className="mt-3 flex flex-col gap-2.5">
            {copy.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground">
                <span className="mt-1 flex h-[18px] w-[18px] shrink-0 items-center justify-center bg-go text-white">
                  <Check size={10} aria-hidden />
                </span>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <aside className="flex flex-col border-t-2 border-ink bg-background p-5 sm:p-8 md:border-l-2 md:border-t-0">
        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-1 sm:gap-5">
          <div>
            <dt className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
              {t.timeline}
            </dt>
            <dd className="mt-1 text-lg font-semibold text-foreground">{copy.timeline}</dd>
          </div>
          {/* En móvil el precio va primero y a todo el ancho; plazo y cuota, debajo en dos columnas. */}
          <div className="order-first col-span-2 sm:order-none sm:col-span-1">
            <dt className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
              {o.monthly ? rotuloPrecio(o, lang) : t.price}
            </dt>
            <dd className="mt-1 font-display text-3xl font-extrabold leading-none text-foreground">
              {precioProyecto(o, lang)}
            </dd>
          </div>
          {cuota && (
            <div>
              <dt className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                {t.monthly}
              </dt>
              <dd className="mt-1 text-lg font-semibold text-foreground">{cuota}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 border-t-2 border-ink pt-5">
          <SmallTitle>{t.proof[o.proofKind]}</SmallTitle>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{copy.proof}</p>
          {copy.links.length > 0 && (
            <ul className="mt-3 flex flex-col gap-1.5">
              {copy.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={href(l.href)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 sm:mt-8 md:mt-auto md:pt-8">
          <Link href={href("/diagnostico")} className="btn-tape w-full">
            {t.cta}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </aside>
    </article>
  );
}

export function OfertasView({ lang }: { lang: Lang }) {
  const t = LABELS[lang];
  const href = (path: string) => localizePath(path, lang);

  return (
    <>
      {buildJsonLd(lang).map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={t.tag} title={t.title} description={t.description} wide>
        <div className="flex flex-col gap-12 sm:gap-16">
          {/* Respuesta directa: lo primero que extrae un buscador o un asistente. */}
          <section className="bg-accent p-6 text-ink sm:p-8">
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
              {t.answer}
            </p>
            <p className="measure mt-3 text-base leading-relaxed text-foreground sm:text-lg sm:leading-relaxed">{t.answerText}</p>
          </section>

          {/* Indice: las cuatro lineas con sus ofertas */}
          <nav aria-label={t.index}>
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">{t.index}</p>
            <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {LINEAS.map((linea) => (
                <div key={linea.id} className="border-t-[6px] border-accent pt-3">
                  <a
                    href={`#${linea.id}`}
                    className="font-display text-lg font-extrabold uppercase leading-none text-foreground hover:text-accent-text"
                  >
                    {linea[lang].name}
                  </a>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {ofertasDeLinea(linea.id).filter((o) => o.destacada).map((o) => (
                      <li key={o.slug}>
                        <a
                          href={`#${o.slug}`}
                          className="text-sm text-foreground-muted underline decoration-border decoration-2 underline-offset-4 hover:text-foreground hover:decoration-accent"
                        >
                          {o[lang].name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>

          {/* Tabla citable: lo que leen las comparativas y los asistentes. */}
          <section>
            <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground md:text-4xl">
              {t.tableTitle}
            </h2>
            <div className="mt-6 overflow-x-auto border-2 border-ink bg-white">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-ink">
                    <th scope="col" className="p-3 font-display text-[12px] font-bold uppercase tracking-[0.08em]">{t.tableOffer}</th>
                    <th scope="col" className="p-3 font-display text-[12px] font-bold uppercase tracking-[0.08em]">{t.tableFor}</th>
                    <th scope="col" className="p-3 font-display text-[12px] font-bold uppercase tracking-[0.08em]">{t.tablePrice}</th>
                    <th scope="col" className="p-3 font-display text-[12px] font-bold uppercase tracking-[0.08em]">{t.tableMonthly}</th>
                    <th scope="col" className="p-3 font-display text-[12px] font-bold uppercase tracking-[0.08em]">{t.tableTimeline}</th>
                  </tr>
                </thead>
                <tbody>
                  {OFERTAS.map((o) => (
                    <tr key={o.slug} className="border-b border-border last:border-b-0">
                      <th scope="row" className="p-3 font-semibold text-foreground">
                        <a href={`#${o.slug}`} className="underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text">
                          {o[lang].name}
                        </a>
                      </th>
                      <td className="p-3 text-foreground-muted">{o[lang].forWho}</td>
                      <td className="p-3 font-semibold text-foreground">{precioProyecto(o, lang)}</td>
                      <td className="p-3 text-foreground-muted">{precioCuota(o, lang) ?? "—"}</td>
                      <td className="p-3 text-foreground-muted">{o[lang].timeline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-foreground-muted">{t.tableNote}</p>
            <Link href={href("/herramientas/calculadora-roi-automatizacion")} className="card group mt-6 block">
              <span className="font-semibold text-foreground group-hover:text-accent-text">
                {t.roiLink} <ArrowRight size={15} className="inline" />
              </span>
              <span className="mt-1 block text-sm text-foreground-muted">{t.roiText}</span>
            </Link>
            <Link href={href("/herramientas/calculadora-ausencias-clinica")} className="card group mt-4 block">
              <span className="font-semibold text-foreground group-hover:text-accent-text">
                {t.ausenciasLink} <ArrowRight size={15} className="inline" />
              </span>
              <span className="mt-1 block text-sm text-foreground-muted">{t.ausenciasText}</span>
            </Link>
            {lang === "es" && (
              <Link href="/herramientas/plantilla-presupuesto-eventos" className="card group mt-4 block">
                <span className="font-semibold text-foreground group-hover:text-accent-text">
                  Plantilla de presupuesto para empresas de eventos <ArrowRight size={15} className="inline" />
                </span>
                <span className="mt-1 block text-sm text-foreground-muted">
                  Partidas a coste, margen sobre venta e IVA por partida, con el presupuesto del cliente listo para
                  copiar o imprimir. Gratis, sin registro.
                </span>
              </Link>
            )}
          </section>

          {LINEAS.map((linea) => (
            <section key={linea.id} id={linea.id} className="scroll-mt-28">
              <Reveal>
                <div className="tape" aria-hidden />
                <h2 className="mt-5 text-balance font-display text-3xl sm:mt-6 sm:text-4xl font-extrabold uppercase leading-[0.95] text-foreground md:text-5xl sm:leading-[0.95]">
                  {linea[lang].name}
                </h2>
                <p className="measure mt-3 text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">{linea[lang].summary}</p>
              </Reveal>
              <div className="mt-6 flex flex-col gap-6 sm:mt-8 sm:gap-8">
                {ofertasDeLinea(linea.id)
                  .filter((o) => o.destacada)
                  .map((o) => (
                    <OfertaCard key={o.slug} o={o} lang={lang} />
                  ))}
              </div>
              {ofertasDeLinea(linea.id).some((o) => !o.destacada) && (
                <div className="mt-6">
                  <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-foreground">
                    {t.more}
                  </p>
                  <div className="mt-3 flex flex-col border-t-2 border-ink">
                    {ofertasDeLinea(linea.id)
                      .filter((o) => !o.destacada)
                      .map((o) => (
                        <details key={o.slug} id={o.slug} className="group scroll-mt-28 border-b-2 border-ink">
                          <summary className="flex cursor-pointer list-none flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 [&::-webkit-details-marker]:hidden">
                            <h3 className="font-display text-lg font-extrabold uppercase leading-[0.95] text-foreground group-hover:text-accent-text sm:text-xl">
                              {o[lang].name}
                            </h3>
                            <span className="flex shrink-0 items-center gap-3 text-sm">
                              <span className="font-semibold text-foreground">{precioTexto(o, lang)}</span>
                              <span className="font-semibold underline decoration-accent decoration-2 underline-offset-4 group-open:hidden">
                                {t.open}
                              </span>
                            </span>
                          </summary>
                          <div className="pb-6">
                            <OfertaCard o={o} lang={lang} anchor={false} />
                          </div>
                        </details>
                      ))}
                  </div>
                </div>
              )}
            </section>
          ))}

          <section>
            <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground md:text-4xl">
              {t.faqTitle}
            </h2>
            <div className="mt-6 flex flex-col divide-y divide-ink border-y-2 border-ink">
              {preguntas(lang).map((f) => (
                <div key={f.slug} className="py-5">
                  <h3 className="text-lg font-semibold text-foreground">
                    <a href={`#${f.slug}`} className="hover:text-accent-text">
                      {f.q}
                    </a>
                  </h3>
                  <p className="measure mt-2 text-sm leading-relaxed text-foreground-muted">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-2 border-ink bg-white p-6 sm:p-10">
            <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground md:text-4xl">
              {t.closingTitle}
            </h2>
            <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">{t.closingText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={href("/diagnostico")} className="btn-tape">
                {t.closingCta}
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link href={href("/servicios")} className="btn-secondary">
                {t.services}
              </Link>
            </div>
          </section>

          <PageSources lang={lang} updated={LASTMOD.ofertas} />
          {/* Un enlace a /ofertas#slug de una oferta plegada la abre. */}
          <script
            dangerouslySetInnerHTML={{
              __html:
                "(function(){function o(){var h=decodeURIComponent(location.hash.slice(1));var d=h&&document.getElementById(h);if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView();}}o();addEventListener('hashchange',o);})();",
            }}
          />
        </div>
      </PageShell>
    </>
  );
}
