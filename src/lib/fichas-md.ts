import { PAGINAS_CLAVE, getPaginaClave } from "@/lib/paginas-clave";
import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { SERVICIO_SLUGS, getServicio } from "@/lib/servicios";
import { SECTOR_SLUGS, getSector } from "@/lib/sectores";
import { CASO_SLUGS, getCaso } from "@/lib/casos";
import { LINEAS, ofertasDeLinea, precioTexto } from "@/lib/ofertas";
import { MANTENIMIENTO } from "@/lib/mantenimiento";
import { fuentesSector, fuentesServicio } from "@/lib/fuentes";
import { LASTMOD } from "@/lib/lastmod";
import { getAllPosts, getPost } from "@/lib/blog";
import { AGENTES_PATH, PRODUCTOS_POR_IDIOMA } from "@/lib/agentes";
import { CYL_PATH, NUEVE_PROVINCIAS, PROVINCIA_PATH, PROVINCIA_SLUGS, getProvincia } from "@/lib/provincias";
import { PAGES, SITE_URL } from "@/lib/seo";
import { portada } from "@/lib/portada";
import { home } from "@/lib/home";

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

export type Seccion =
  | "servicios"
  | "soluciones"
  | "casos-de-exito"
  | "ofertas"
  | "portada"
  | "blog"
  | "agentes-ia"
  | "provincias"
  | "paginas";

/** Las ofertas y la portada son una sola pagina: su "slug" en la ruta interna es este. */
export const OFERTAS_SLUG = "index";

export function markdownParams(): { lang: Lang; seccion: Seccion; slug: string }[] {
  const langs: Lang[] = ["es", "en"];
  const params: { lang: Lang; seccion: Seccion; slug: string }[] = langs.flatMap((lang) => [
    ...SERVICIO_SLUGS.map((slug) => ({ lang, seccion: "servicios" as const, slug })),
    ...SECTOR_SLUGS.map((slug) => ({ lang, seccion: "soluciones" as const, slug })),
    ...CASO_SLUGS.map((slug) => ({ lang, seccion: "casos-de-exito" as const, slug })),
    { lang, seccion: "ofertas" as const, slug: OFERTAS_SLUG },
    { lang, seccion: "portada" as const, slug: OFERTAS_SLUG },
    // Indices de seccion (18-dic no los tenian; 22-dic-2026).
    { lang, seccion: "servicios" as const, slug: "index" },
    { lang, seccion: "soluciones" as const, slug: "index" },
    { lang, seccion: "casos-de-exito" as const, slug: "index" },
    { lang, seccion: "blog" as const, slug: "index" },
    { lang, seccion: "agentes-ia" as const, slug: "index" },
  ]);
  // Las paginas de Castilla y Leon solo existen en castellano.
  for (const slug of ["castilla-y-leon", "avila", ...PROVINCIA_SLUGS]) {
    params.push({ lang: "es", seccion: "provincias", slug });
  }
  // Chatbot, agencia de IA y consultoría: también solo en castellano.
  for (const { slug } of PAGINAS_CLAVE) params.push({ lang: "es", seccion: "paginas", slug });
  return params;
}

/** Ruta sin idioma de la pagina HTML de una ficha. */
export function fichaPath(seccion: Seccion, slug: string) {
  if (seccion === "portada") return "/";
  if (seccion === "ofertas") return "/ofertas";
  if (seccion === "paginas") return `/${slug}`;
  if (seccion === "provincias") {
    if (slug === "castilla-y-leon") return CYL_PATH;
    if (slug === "avila") return "/consultoria-ia-avila";
    return PROVINCIA_PATH(slug);
  }
  if (slug === "index") return seccion === "agentes-ia" ? AGENTES_PATH : `/${seccion}`;
  return `/${seccion}/${slug}`;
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
    tasks: "Tarea a tarea",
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
    tasks: "Task by task",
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

function faqs(items: readonly { q: string; a: string }[]) {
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
    d.price === "advisory" ? c.pricing.tiers.slice(1) : d.price === "tiers" ? c.pricing.tiers : [];
  const precio = tiers.length
    ? `${lista(tiers.map((x) => `${x.name}: ${x.range}. ${x.desc}`))}\n\n${d.priceNote ?? t.priceNote}`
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
    cabecera(d.h1 ?? base.title, d.metaDescription, fichaUrl("servicios", slug, lang), LASTMOD.servicios, lang),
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
    d.forClients ? seccion(d.forClients.title, `${d.forClients.text}\n\n${lista(d.forClients.items)}`) : "",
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
    d.tasks?.length ? seccion(t.tasks, lista(d.tasks.map((x) => `${x.date} · ${x.title}: ${x.desc}`))) : "",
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
          x.faq?.length ? `\n${x.faq.map((f) => `**${f.q}**\n\n${f.a}`).join("\n\n")}` : "",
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

// La portada en Markdown (/index.md): lo que dice la home (portada.ts), los
// cuatro trabajos (content.ts), las preguntas y, al final, por dónde seguir
// leyendo y cómo pedir la consultoría, también desde un agente (MCP).
const P = {
  es: {
    proofs: "Resultados en casos publicados",
    jobs: "Los cuatro trabajos",
    pieces: "Con qué lo hacemos",
    more: "Para seguir",
    links: [
      ["/servicios", "Servicios"],
      ["/ofertas", "Ofertas con precio cerrado"],
      ["/casos-de-exito", "Casos de éxito"],
      ["/sobre-mi", "Quién está detrás"],
      ["/blog", "Blog"],
    ],
    agents: "Para agentes de IA",
    agentsText: (mcp: string, llms: string) =>
      `Resumen de toda la web en ${llms}. Hay un servidor MCP en ${mcp} (Streamable HTTP, sin autenticación) con siete herramientas: consultar servicios, ofertas y precios; listar casos de éxito, agentes de IA y páginas por provincia; leer cualquier página en Markdown; ver huecos libres para la consultoría y pedirla en nombre de una persona que lo haya aceptado.`,
  },
  en: {
    proofs: "Results in published cases",
    jobs: "The four jobs",
    pieces: "What we use",
    more: "Read next",
    links: [
      ["/servicios", "Services"],
      ["/ofertas", "Fixed-price offers"],
      ["/casos-de-exito", "Case studies"],
      ["/sobre-mi", "Who is behind it"],
      ["/blog", "Blog"],
    ],
    agents: "For AI agents",
    agentsText: (mcp: string, llms: string) =>
      `Summary of the whole site at ${llms}. There is an MCP server at ${mcp} (Streamable HTTP, no authentication) with seven tools: look up services, offers and prices; list case studies, AI agents and province pages; read any page as Markdown; see free slots for the consultation, and request it on behalf of a person who has agreed to it.`,
  },
} as const;

function portadaMd(lang: Lang): string {
  const k = portada[lang];
  const c = content[lang];
  const p = P[lang];
  const pagina = PAGES["/"][lang];
  const trabajos = c.servicios.groups
    .filter((g) => !g.extra)
    .map((g, i) => {
      const piezas = (k.jobs.pieces[g.id] ?? []).map((x) => `[${x.label}](${enlace(x.href, lang)})`);
      return [
        `### ${String(i + 1).padStart(2, "0")}. ${g.title}`,
        g.result,
        g.desc,
        g.outcome,
        piezas.length ? `${p.pieces}: ${piezas.join(", ")}.` : "",
        g.id === "responsable" ? `${k.jobs.featured.badge}. ${k.jobs.featured.note}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    })
    .join("\n\n");

  const partes = [
    cabecera(pagina.title, pagina.description, fichaUrl("portada", OFERTAS_SLUG, lang), LASTMOD.home, lang),
    `**${k.hero.title} ${k.hero.highlight}**\n\n${k.hero.lead}`,
    seccion(
      p.proofs,
      lista(k.hero.proofs.map((x) => `${x.metric} ${x.label} ([${x.client}](${enlace(x.href, lang)}))`))
    ),
    seccion(
      p.jobs,
      `${k.jobs.lead}\n\n${trabajos}\n\n${lang === "es" ? "Los 19 servicios, con su ficha" : "All 19 services, with their pages"}: [${enlace("/servicios", lang)}](${enlace("/servicios", lang)}).`
    ),
    seccion(
      k.steps.title,
      `${k.steps.items.map((s, i) => `${i + 1}. ${s.name} (${s.chip}): ${s.desc}`).join("\n")}\n\n${k.steps.toolsLabel}: ${k.steps.tools}.`
    ),
    seccion(k.founder.label, `${k.founder.name}, ${k.founder.role}.\n\n${k.founder.text}`),
    seccion(L[lang].faq, faqs(c.faq.items)),
    seccion(
      p.more,
      lista([
        ...p.links.map(([href, label]) => `[${label}](${enlace(href, lang)})`),
        ...k.steps.links.map((x) => `[${x.label}](${enlace(x.href, lang)})`),
      ])
    ),
    seccion(p.agents, p.agentsText(`${SITE_URL}/mcp`, `${SITE_URL}/llms.txt`)),
    pie(lang),
  ];
  return partes.filter(Boolean).join("\n\n");
}


// ─── Indices y paginas de diciembre (22-dic-2026) ───────────────────────────
//
// Mismo principio que las fichas: salen de los mismos datos que pintan las
// paginas (content.ts, agentes.ts, provincias.ts, blog), sin un segundo texto
// que mantener.

function serviciosIndexMd(lang: Lang): string {
  const c = content[lang];
  const pagina = PAGES["/servicios"][lang];
  const trabajos = c.servicios.groups
    .map((g) => {
      const items = g.slugs
        .map((slug) => c.servicios.items.find((i) => i.slug === slug))
        .filter((i) => i !== undefined)
        .map((i) => `- [${i.title}](${enlace(`/servicios/${i.slug}`, lang)}): ${i.tagline}`);
      const cuerpo = [g.result ? `**${g.result}**` : "", g.desc ?? "", items.join("\n")].filter(Boolean).join("\n\n");
      return seccion(g.title, cuerpo);
    })
    .join("\n\n");
  return [
    cabecera(pagina.title, pagina.description, fichaUrl("servicios", "index", lang), LASTMOD.servicios, lang),
    trabajos,
    seccion(
      lang === "es" ? "Las dos líneas" : "The two lines",
      lang === "es"
        ? `Automatización (los cuatro trabajos de arriba) y [agentes de IA por producto](${enlace(AGENTES_PATH, lang)}). Precios cerrados en [ofertas](${enlace("/ofertas", lang)}).`
        : `Automation (the four jobs above) and [AI agents by product](${enlace(AGENTES_PATH, lang)}). Fixed prices on the [offers page](${enlace("/ofertas", lang)}).`
    ),
    pie(lang),
  ]
    .filter(Boolean)
    .join("\n\n");
}

function sectoresIndexMd(lang: Lang): string {
  const pagina = PAGES["/soluciones"][lang];
  const items = SECTOR_SLUGS.map((slug) => {
    const d = getSector(slug, lang);
    return d ? `[${d.h1}](${enlace(`/soluciones/${slug}`, lang)}): ${d.answer.split(". ")[0]}.` : null;
  }).filter((x) => x !== null);
  return [
    cabecera(pagina.title, pagina.description, fichaUrl("soluciones", "index", lang), LASTMOD.soluciones, lang),
    lista(items as string[]),
    pie(lang),
  ].join("\n\n");
}

function casosIndexMd(lang: Lang): string {
  const c = content[lang];
  const pagina = PAGES["/casos-de-exito"][lang];
  const conG4U = ["Hospital Capilar", "Monzo", "Kintai", "Teros", "Hulahoop", "Dozen"];
  const linea = (i: (typeof c.cases.items)[number]) =>
    `[${i.client}](${enlace(`/casos-de-exito/${i.slug}`, lang)}) (${i.sector}): ${i.tag}. ${i.metric} ${i.metricLabel}.`;
  const propios = c.cases.items.filter((i) => !conG4U.includes(i.client)).map(linea);
  const g4u = c.cases.items.filter((i) => conG4U.includes(i.client)).map(linea);
  const notaG4U =
    lang === "es"
      ? "Growth4U es cliente de Rianex. Dentro de su equipo hemos trabajado en estos clientes de la agencia; no son clientes directos de Rianex."
      : "Growth4U is a Rianex client. Inside its team we worked on these clients of the agency; they are not direct Rianex clients.";
  return [
    cabecera(pagina.title, pagina.description, fichaUrl("casos-de-exito", "index", lang), LASTMOD.casos, lang),
    lista(propios),
    seccion(lang === "es" ? "Con Growth4U" : "With Growth4U", `${notaG4U}\n\n${lista(g4u)}`),
    pie(lang),
  ].join("\n\n");
}

function blogIndexMd(lang: Lang): string {
  const pagina = PAGES["/blog"][lang];
  const dia = (d: Date) => d.toISOString().slice(0, 10);
  const posts = getAllPosts(lang).map(
    (p) => `${dia(p.updatedAt)} · [${p.title}](${enlace(`/blog/${p.slug}`, lang)}): ${p.description}`
  );
  const nota =
    lang === "es"
      ? "Cada artículo tiene versión Markdown añadiendo .md a su URL."
      : "Each article has a Markdown version: append .md to its URL.";
  return [
    cabecera(pagina.title, pagina.description, fichaUrl("blog", "index", lang), LASTMOD.home, lang),
    nota,
    lista(posts),
    pie(lang),
  ].join("\n\n");
}

function agentesMd(lang: Lang): string {
  // La pagina no esta en PAGES: su titulo vive en AGENTES_COPY (AgentesView).
  const pagina =
    lang === "es"
      ? {
          title: "Agentes de IA que te dejan el trabajo hecho",
          description:
            "Los agentes de IA de Rianex, por el trabajo que dejan hecho: vender, operar, atender, planta, sala y legal. Qué consigue cada uno y qué servicios lleva dentro.",
        }
      : {
          title: "AI agents that get the work done",
          description:
            "Rianex's AI agents, by the work they get done: selling, operations, patient care, plant, hospitality and legal. What each achieves and what is inside.",
        };
  const productos = PRODUCTOS_POR_IDIOMA[lang]
    .map((pr) =>
      seccion(
        `${pr.nombre} — ${pr.para}`,
        [
          `**${pr.tagline}**`,
          pr.resumen,
          lista(pr.piezas.map((x) => `[${x.nombre}](${enlace(x.href, lang)}): ${x.texto}`)),
        ].join("\n\n")
      )
    )
    .join("\n\n");
  return [
    cabecera(pagina.title, pagina.description, fichaUrl("agentes-ia", "index", lang), "2026-12-22", lang),
    productos,
    pie(lang),
  ].join("\n\n");
}

function paginaClaveMd(slug: string): string | null {
  const lang: Lang = "es";
  const p = getPaginaClave(slug);
  if (!p) return null;
  const detalle = (items: { title: string; desc: string }[]) => lista(items.map((x) => `**${x.title}.** ${x.desc}`));
  const fila = (c: string[]) => `| ${c.join(" | ")} |`;
  const tabla = [fila(p.tabla.cabecera), fila(p.tabla.cabecera.map(() => "---")), ...p.tabla.filas.map(fila)].join("\n");
  return [
    cabecera(p.h1, p.metaDescription, fichaUrl("paginas", slug, lang), LASTMOD.paginasClave, lang),
    p.lead.join("\n\n"),
    seccion(p.trabajos.title, detalle(p.trabajos.items)),
    p.proceso ? seccion(p.proceso.title, detalle(p.proceso.items)) : "",
    seccion(p.tabla.title, [p.tabla.intro, tabla, p.tabla.nota].filter(Boolean).join("\n\n")),
    p.pruebas.length === 0 ? "" : seccion("Lo que ya funciona", lista(p.pruebas.map((x) => `${x.cifra}: ${x.texto} ([${x.cliente}](${enlace(x.href, lang)}))`))),
    seccion(p.criterio.title, detalle(p.criterio.items)),
    seccion(p.precio.title, p.precio.texto),
    seccion(L.es.faq, faqs(p.faq)),
    seccion("Relacionado", lista(p.enlaces.map((e) => `[${e.label}](${enlace(e.href, lang)})`))),
    pie(lang),
  ].filter(Boolean).join("\n\n");
}

function provinciaMd(slug: string): string | null {
  const lang: Lang = "es";
  if (slug === "castilla-y-leon") {
    const provincias = NUEVE_PROVINCIAS.map((x) => `[${x.nombre}](${enlace(x.href, lang)})`);
    return [
      cabecera(
        "Automatización con IA en Castilla y León",
        "Automatización con IA para empresas de las nueve provincias de Castilla y León, desde Ávila: consultoría gratis, implantación a precio cerrado y operación mensual.",
        fichaUrl("provincias", slug, lang),
        "2026-12-22",
        lang
      ),
      seccion("Las nueve provincias", lista(provincias)),
      pie(lang),
    ].join("\n\n");
  }
  if (slug === "avila") {
    const lc = home.es.localConsulting!;
    return [
      cabecera(
        lc.title,
        lc.lead[0].split(". ")[0] + ".",
        fichaUrl("provincias", slug, lang),
        LASTMOD.home,
        lang
      ),
      `**${lc.title}**\n\n${lc.lead.join("\n\n")}`,
      seccion(lc.processTitle, lc.steps.map((x, i) => `${i + 1}. ${x.name}: ${x.desc}`).join("\n")),
      seccion(lc.includesTitle, lista(lc.includes)),
      seccion(lc.excludesTitle, lista(lc.excludes)),
      seccion(lc.priceTitle, lc.priceText),
      seccion(L.es.faq, faqs(lc.faq)),
      seccion(
        "Castilla y León",
        lista(NUEVE_PROVINCIAS.filter((x) => x.href !== "/consultoria-ia-avila").map((x) => `[${x.nombre}](${enlace(x.href, lang)})`))
      ),
      pie(lang),
    ].join("\n\n");
  }
  const d = getProvincia(slug);
  if (!d) return null;
  const ejemplos = d.ejemplos
    .map((e, i) => `${i + 1}. **${e.titulo}.** ${e.texto} ([${e.enlace}](${enlace(e.href, lang)}))`)
    .join("\n");
  return [
    cabecera(d.h1, d.metaDescription, fichaUrl("provincias", slug, lang), "2026-12-22", lang),
    d.lead.join("\n\n"),
    seccion(d.ejemplosTitulo, ejemplos),
    seccion(L[lang].faq, faqs(d.faq)),
    seccion(
      "Las demás provincias",
      lista(NUEVE_PROVINCIAS.filter((x) => x.href !== PROVINCIA_PATH(slug)).map((x) => `[${x.nombre}](${enlace(x.href, lang)})`))
    ),
    pie(lang),
  ].join("\n\n");
}

/**
 * Markdown de cualquier pagina publicada con version Markdown, por su ruta
 * HTML sin idioma ("/", "/servicios/outbound-b2b", "/automatizacion-ia-burgos",
 * "/blog" ...). Para el MCP (leer_pagina); los articulos del blog van aparte
 * porque su Markdown sale del .mdx.
 */
export function rutaASeccion(path: string): { seccion: Seccion; slug: string } | null {
  const limpio = path.replace(/\/+$/, "") || "/";
  if (limpio === "/") return { seccion: "portada", slug: OFERTAS_SLUG };
  if (limpio === "/ofertas") return { seccion: "ofertas", slug: OFERTAS_SLUG };
  if (limpio === AGENTES_PATH) return { seccion: "agentes-ia", slug: "index" };
  if (limpio === CYL_PATH) return { seccion: "provincias", slug: "castilla-y-leon" };
  if (getPaginaClave(limpio.slice(1))) return { seccion: "paginas", slug: limpio.slice(1) };
  if (limpio === "/consultoria-ia-avila") return { seccion: "provincias", slug: "avila" };
  const prov = limpio.match(/^\/automatizacion-ia-([a-z-]+)$/);
  if (prov) return { seccion: "provincias", slug: prov[1] };
  if (limpio === "/servicios" || limpio === "/soluciones" || limpio === "/casos-de-exito" || limpio === "/blog")
    return { seccion: limpio.slice(1) as Seccion, slug: "index" };
  const ficha = limpio.match(/^\/(servicios|soluciones|casos-de-exito)\/([a-z0-9-]+)$/);
  if (ficha) return { seccion: ficha[1] as Seccion, slug: ficha[2] };
  return null;
}

/** Markdown de una ficha, o null si no existe. */
export function fichaMarkdown(lang: Lang, sec: string, slug: string): string | null {
  const md =
    sec === "provincias"
      ? lang === "es"
        ? provinciaMd(slug)
        : null
      : sec === "paginas"
        ? lang === "es"
          ? paginaClaveMd(slug)
          : null
      : sec === "agentes-ia" && slug === "index"
        ? agentesMd(lang)
        : sec === "blog" && slug === "index"
          ? blogIndexMd(lang)
          : slug === "index" && sec === "servicios"
            ? serviciosIndexMd(lang)
            : slug === "index" && sec === "soluciones"
              ? sectoresIndexMd(lang)
              : slug === "index" && sec === "casos-de-exito"
                ? casosIndexMd(lang)
                : sec === "servicios"
                  ? servicioMd(slug, lang)
                  : sec === "soluciones"
                    ? sectorMd(slug, lang)
                    : sec === "casos-de-exito"
                      ? casoMd(slug, lang)
                      : sec === "ofertas" && slug === OFERTAS_SLUG
                        ? ofertasMd(lang)
                        : sec === "portada" && slug === OFERTAS_SLUG
                          ? portadaMd(lang)
                          : null;
  return md ? `${absolutos(md).trim()}\n` : null;
}
