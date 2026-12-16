import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { SERVICIO_SLUGS, getServicio } from "@/lib/servicios";
import { SECTOR_SLUGS, getSector } from "@/lib/sectores";
import { CASO_SLUGS, getCaso } from "@/lib/casos";
import { LINEAS, ofertasDeLinea, precioTexto } from "@/lib/ofertas";
import { MANTENIMIENTO } from "@/lib/mantenimiento";
import { fuentesSector, fuentesServicio } from "@/lib/fuentes";
import { LASTMOD } from "@/lib/lastmod";
import { getPost } from "@/lib/blog";
import { PAGES, SITE_URL } from "@/lib/seo";

// Version Markdown de las fichas comerciales (servicios, sectores, casos y
// /ofertas), para asistentes y agentes de IA. Es la misma idea que la de los
// articulos (src/app/md/[lang]/[slug]): se publica añadiendo .md a la URL
// (rewrite en next.config.mjs), la pagina la anuncia con
// <link rel="alternate" type="text/markdown"> y la canonica sigue siendo el
// HTML.
//
// Sale de los mismos datos que pintan las paginas (servicios.ts, sectores.ts,
// casos.ts, ofertas.ts y content.ts), asi que no hay un segundo texto que
// mantener. Solo el contenido: sin video, sin navegacion y sin "otros
// servicios".

export type Seccion = "servicios" | "soluciones" | "casos-de-exito" | "ofertas";

/** Las ofertas son una sola pagina: su "slug" en la ruta interna es este. */
export const OFERTAS_SLUG = "index";

export function markdownParams(): { lang: Lang; seccion: Seccion; slug: string }[] {
  const langs: Lang[] = ["es", "en"];
  return langs.flatMap((lang) => [
    ...SERVICIO_SLUGS.map((slug) => ({ lang, seccion: "servicios" as const, slug })),
    ...SECTOR_SLUGS.map((slug) => ({ lang, seccion: "soluciones" as const, slug })),
    ...CASO_SLUGS.map((slug) => ({ lang, seccion: "casos-de-exito" as const, slug })),
    { lang, seccion: "ofertas" as const, slug: OFERTAS_SLUG },
  ]);
}

/** Ruta sin idioma de la pagina HTML de una ficha. */
export function fichaPath(seccion: Seccion, slug: string) {
  return seccion === "ofertas" ? "/ofertas" : `/${seccion}/${slug}`;
}

/** URL absoluta de la pagina HTML (la canonica). */
export function fichaUrl(seccion: Seccion, slug: string, lang: Lang) {
  return `${SITE_URL}${localizePath(fichaPath(seccion, slug), lang)}`;
}

const L = {
  es: {
    updated: "Actualizado",
    answer: "En resumen",
    outcomes: "Qué consigues",
    flow: "Así funciona (ejemplo ilustrativo)",
    uses: "Dónde se usa",
    problem: "Qué problema resuelve",
    forWho: "Para quién es",
    includes: "Qué incluye",
    fit: "Encaja si",
    notFit: "No encaja si",
    method: "Cómo lo hacemos",
    timeline: "Cuánto tarda",
    price: "Cuánto cuesta",
    priceNote: "El precio exacto se confirma en la consultoría gratuita, no antes.",
    cases: "Casos reales",
    challenge: "Reto",
    solution: "Solución",
    faq: "Preguntas frecuentes",
    guides: "Guías relacionadas",
    sources: "Fuentes",
    metrics: "Qué medimos",
    services: "Servicios relacionados",
    context: "Contexto",
    built: "Qué construimos",
    results: "Resultados",
    sector: "Sector",
    forWhoShort: "Para quién",
    problemShort: "Problema",
    deliverables: "Qué incluye",
    priceShort: "Precio",
    timelineShort: "Plazo",
    proof: "Prueba",
    contact: "Consultoría gratuita de 30 minutos",
    vat: "Precios sin IVA.",
  },
  en: {
    updated: "Updated",
    answer: "In short",
    outcomes: "What you get",
    flow: "How it works (illustrative example)",
    uses: "Where it is used",
    problem: "What problem it solves",
    forWho: "Who it is for",
    includes: "What it includes",
    fit: "A good fit if",
    notFit: "Not a fit if",
    method: "How we do it",
    timeline: "How long it takes",
    price: "How much it costs",
    priceNote: "The exact price is confirmed in the free consultation, not before.",
    cases: "Real cases",
    challenge: "Challenge",
    solution: "Solution",
    faq: "Frequently asked questions",
    guides: "Related guides",
    sources: "Sources",
    metrics: "What we measure",
    services: "Related services",
    context: "Context",
    built: "What we built",
    results: "Results",
    sector: "Sector",
    forWhoShort: "Who it is for",
    problemShort: "Problem",
    deliverables: "Deliverables",
    priceShort: "Price",
    timelineShort: "Timeline",
    proof: "Proof",
    contact: "Free 30-minute consultation",
    vat: "Prices exclude VAT.",
  },
} as const;

const lista = (items: readonly string[]) => items.map((i) => `- ${i}`).join("\n");
const seccion = (titulo: string, cuerpo: string) => (cuerpo.trim() ? `## ${titulo}\n\n${cuerpo.trim()}` : "");
const enlace = (path: string, lang: Lang) => `${SITE_URL}${localizePath(path, lang)}`;
/** Enlaces internos relativos ("](/...") a absolutos: fuera de la web no tienen base. */
const absolutos = (md: string) => md.replace(/\]\(\//g, `](${SITE_URL}/`);

function guias(posts: string[], lang: Lang) {
  return posts
    .map((s) => {
      const p = getPost(s, lang) ?? getPost(s);
      if (!p) return null;
      const enIngles = Boolean(getPost(s, lang)) && lang === "en";
      return `- [${p.title}](${SITE_URL}${enIngles ? "/en" : ""}/blog/${p.slug}): ${p.description}`;
    })
    .filter((x) => x !== null)
    .join("\n");
}

function servicioTitulo(slug: string, lang: Lang) {
  return content[lang].servicios.items.find((i) => i.slug === slug)?.title ?? slug;
}

function faqs(items: { q: string; a: string }[]) {
  return items.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
}

function cabecera(titulo: string, descripcion: string, url: string, lastmod: string, lang: Lang) {
  return `# ${titulo}\n\n> ${descripcion}\n\n- URL: ${url}\n- ${L[lang].updated}: ${lastmod}\n- Rianex (${SITE_URL})`;
}

function pie(lang: Lang) {
  return `---\n\n${L[lang].contact}: ${enlace("/diagnostico", lang)}`;
}

function servicioMd(slug: string, lang: Lang): string | null {
  const d = getServicio(slug, lang);
  const base = content[lang].servicios.items.find((i) => i.slug === slug);
  if (!d || !base) return null;
  const t = L[lang];
  const c = content[lang];

  const tiers =
    d.price === "advisory" ? [c.pricing.tiers[0], c.pricing.tiers[2]] : d.price === "tiers" ? c.pricing.tiers : [];
  const precio = tiers.length
    ? `${lista(tiers.map((x) => `${x.name}: ${x.range}. ${x.desc}`))}\n\n${t.priceNote}`
    : (d.priceNote ?? "");
  const mant = d.maintenance ? MANTENIMIENTO[lang] : null;

  const casos = d.cases
    .map((client) => {
      const ficha = c.cases.items.find((i) => i.client === client);
      if (!ficha) return null;
      const foco = d.caseFocus?.[client];
      return [
        `### ${client}`,
        foco ? foco : `${t.challenge}: ${ficha.challenge}\n\n${t.solution}: ${ficha.solution}`,
        `${enlace(`/casos-de-exito/${ficha.slug}`, lang)}`,
      ].join("\n\n");
    })
    .filter((x) => x !== null)
    .join("\n\n");

  const partes = [
    cabecera(base.title, d.metaDescription, fichaUrl("servicios", slug, lang), LASTMOD.servicios, lang),
    seccion(t.answer, d.answer),
    seccion(t.outcomes, lista(d.outcomes)),
    seccion(t.flow, d.flow.map((f, i) => `${i + 1}. ${f.label}: ${f.text}`).join("\n")),
    d.uses ? seccion(t.uses, lista(d.uses.map((u) => `${u.title}: ${u.desc}`))) : "",
    seccion(t.problem, base.problem),
    seccion(t.forWho, base.forWho),
    seccion(t.includes, lista(base.deliverables)),
    seccion(t.fit, lista(d.fit)),
    seccion(t.notFit, lista(d.notFit)),
    seccion(t.method, d.steps.map((s, i) => `${i + 1}. ${s.title}: ${s.desc}`).join("\n")),
    seccion(t.timeline, d.timeline),
    seccion(t.price, precio),
    mant
      ? seccion(mant.title, `${mant.lead}\n\n${lista(mant.items.map((i) => `${i.title}: ${i.desc}`))}\n\n${mant.price}`)
      : "",
    seccion(t.cases, casos),
    seccion(t.faq, faqs(d.faqs)),
    seccion(t.guides, guias(d.posts, lang)),
    seccion(t.sources, lista(fuentesServicio(slug, lang).map((f) => `[${f.label}](${f.url})`))),
    pie(lang),
  ];
  return partes.filter(Boolean).join("\n\n");
}

function sectorMd(slug: string, lang: Lang): string | null {
  const d = getSector(slug, lang);
  if (!d) return null;
  const t = L[lang];
  const items = (xs: { title: string; desc: string }[]) => lista(xs.map((x) => `${x.title}: ${x.desc}`));

  const partes = [
    cabecera(d.h1, d.metaDescription, fichaUrl("soluciones", slug, lang), LASTMOD.soluciones, lang),
    seccion(t.answer, d.answer),
    d.proofs
      ? seccion(
          d.proofs.title,
          lista(d.proofs.items.map((x) => `${x.metric} ${x.label} ([${x.client}](${enlace(x.href, lang)}))`))
        )
      : "",
    seccion(d.painsTitle, items(d.pains)),
    seccion(d.automationsTitle, items(d.automations)),
    d.ways
      ? seccion(
          d.ways.title,
          [d.ways.lead, d.ways.items.map((w, i) => `${i + 1}. ${w.title} (${w.meta}): ${w.desc}`).join("\n")]
            .filter(Boolean)
            .join("\n\n")
        )
      : "",
    d.background ? seccion(d.background.title, `${items(d.background.items)}\n\n${d.background.note}`) : "",
    d.care ? seccion(d.care.title, lista(d.care.items)) : "",
    seccion(d.metricsTitle, lista(d.metrics)),
    seccion(t.timeline, d.timeline),
    seccion(
      t.services,
      lista(d.services.map((s) => `[${servicioTitulo(s, lang)}](${enlace(`/servicios/${s}`, lang)})`))
    ),
    d.caseClient
      ? seccion(
          t.cases,
          (() => {
            const ficha = content[lang].cases.items.find((i) => i.client === d.caseClient);
            return ficha ? `[${ficha.client}](${enlace(`/casos-de-exito/${ficha.slug}`, lang)})` : "";
          })()
        )
      : "",
    seccion(t.faq, faqs(d.faqs)),
    seccion(t.guides, guias(d.posts, lang)),
    seccion(t.sources, lista(fuentesSector(slug, lang).map((f) => `[${f.label}](${f.url})`))),
    pie(lang),
  ];
  return partes.filter(Boolean).join("\n\n");
}

function casoMd(slug: string, lang: Lang): string | null {
  const d = getCaso(slug, lang);
  if (!d) return null;
  const t = L[lang];

  const partes = [
    cabecera(d.h1, d.metaDescription, fichaUrl("casos-de-exito", slug, lang), LASTMOD.casos, lang),
    seccion(t.answer, d.answer),
    seccion(t.context, d.context.join("\n\n")),
    seccion(t.built, lista(d.built.map((b) => `${b.title}: ${b.desc}`))),
    seccion(t.results, lista(d.results)),
    d.quote ? `> ${d.quote.text}\n>\n> ${d.quote.author}, ${d.quote.role}` : "",
    d.sector ? seccion(t.sector, enlace(`/soluciones/${d.sector}`, lang)) : "",
    seccion(
      t.services,
      lista(d.services.map((s) => `[${servicioTitulo(s, lang)}](${enlace(`/servicios/${s}`, lang)})`))
    ),
    seccion(t.guides, guias(d.posts, lang)),
    pie(lang),
  ];
  return partes.filter(Boolean).join("\n\n");
}

function ofertasMd(lang: Lang): string {
  const t = L[lang];
  const pagina = PAGES["/ofertas"][lang];

  const lineas = LINEAS.map((l) => {
    const ofertas = ofertasDeLinea(l.id)
      .map((o) => {
        const x = o[lang];
        return [
          `### ${x.name}\n`,
          `- ${t.priceShort}: ${precioTexto(o, lang)}`,
          `- ${t.timelineShort}: ${x.timeline}`,
          `- ${t.forWhoShort}: ${x.forWho}`,
          `- ${t.problemShort}: ${x.problem}`,
          `\n${t.deliverables}:\n\n${lista(x.deliverables)}`,
          `\n${t.proof}: ${x.proof}`,
          x.links.length ? `\n${lista(x.links.map((k) => `[${k.label}](${enlace(k.href, lang)})`))}` : "",
          `\n${fichaUrl("ofertas", OFERTAS_SLUG, lang)}#${o.slug}`,
        ]
          .filter(Boolean)
          .join("\n");
      })
      .join("\n\n");
    return `## ${l[lang].name}\n\n${l[lang].summary}\n\n${ofertas}`;
  });

  return [
    cabecera(pagina.title, pagina.description, fichaUrl("ofertas", OFERTAS_SLUG, lang), LASTMOD.ofertas, lang),
    t.vat,
    ...lineas,
    pie(lang),
  ].join("\n\n");
}

/** Markdown de una ficha, o null si no existe. */
export function fichaMarkdown(lang: Lang, sec: string, slug: string): string | null {
  const md =
    sec === "servicios"
      ? servicioMd(slug, lang)
      : sec === "soluciones"
        ? sectorMd(slug, lang)
        : sec === "casos-de-exito"
          ? casoMd(slug, lang)
          : sec === "ofertas" && slug === OFERTAS_SLUG
            ? ofertasMd(lang)
            : null;
  return md ? `${absolutos(md).trim()}\n` : null;
}
