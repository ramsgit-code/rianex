import { content } from "@/lib/content";
import { getAllPosts } from "@/lib/blog";
import { CASOS, CON_GROWTH4U } from "@/lib/casos";
import { LINEAS, OFERTAS, precioTexto } from "@/lib/ofertas";
import { formatDate, LASTMOD } from "@/lib/lastmod";
import { AGENTES_PATH, PRODUCTOS_POR_IDIOMA } from "@/lib/agentes";

// English llms.txt, generated on every build from the same sources as the
// pages, like the Spanish one (src/app/llms.txt/route.ts). Leaner on purpose:
// the Spanish file is the canonical, exhaustive one, and this covers what the
// English site actually publishes.

const BASE = "https://www.rianex.es/en";
const ROOT = "https://www.rianex.es";

export const dynamic = "force-static";

export function GET() {
  const c = content.en;
  const posts = getAllPosts("en");
  const secciones: string[] = [];

  secciones.push(`# Rianex

> AI automation agency for B2B companies (AI Workflow & Business Automation).
> We sell the work done (service as software): we do four jobs for the client,
> answering and booking, sales follow-up, operations and paperwork, and acting
> as your outsourced head of AI. Each job ships in a few weeks at a fixed price and
> Rianex then runs it for a monthly fee. The data, the code and the accounts
> belong to the client.

Engineering studio based in Ávila, Spain. Works in Spanish for the Spanish and
Latin American market and in English when the project calls for it
(GoHighLevel implementation in Spain, GDPR-ready, WhatsApp with a Spanish
number).
Updated: ${formatDate(LASTMOD.home, "en")}.`);

  secciones.push(
    `## What we do\n` +
      c.servicios.groups
        .filter((g) => !g.extra)
        .map((g) => `- **${g.title}.** ${g.result}`)
        .join("\n") +
      `\n\nAll services: ${BASE}/servicios · Fixed-price offers: ${BASE}/ofertas`
  );

  secciones.push(
    `## Fixed-price offers\n` +
      OFERTAS.map((o) => {
        const linea = LINEAS.find((l) => l.id === o.linea)?.en.name ?? o.linea;
        return `- [${o.en.name}](${BASE}/ofertas#${o.slug}) (${linea}): ${precioTexto(o, "en")}. ${o.en.timeline}.`;
      }).join("\n") +
      `\n\nPrices exclude VAT.`
  );

  secciones.push(
    `## AI agents by product\n` +
      PRODUCTOS_POR_IDIOMA.en
        .map((p) => `- [${p.nombre}](${BASE}${AGENTES_PATH}#${p.slug}) — ${p.para}: ${p.tagline}`)
        .join("\n")
  );

  const linea = (i: (typeof c.cases.items)[number]) =>
    `- [${i.client}](${BASE}/casos-de-exito/${i.slug}) (${i.sector}): ${i.tag}. ${i.metric} ${i.metricLabel}.`;
  secciones.push(
    `## Case studies\n` +
      c.cases.items.filter((i) => !CON_GROWTH4U.includes(i.client)).map(linea).join("\n") +
      `\n\nWith Growth4U (a Rianex client; we worked on these clients of the agency inside its team):\n` +
      c.cases.items.filter((i) => CON_GROWTH4U.includes(i.client)).map(linea).join("\n") +
      `\n\n${Object.values(CASOS).filter((x) => x.video).length} of the cases include a narrated video (in Spanish).`
  );

  secciones.push(
    `## Blog in English\n` +
      posts.map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`).join("\n") +
      `\n\nThe Spanish blog has ${getAllPosts("es").length} articles: ${ROOT}/blog`
  );

  secciones.push(`## For AI agents
The home page (${BASE}/index.md), the section indexes (/servicios, /soluciones, /casos-de-exito, /blog), /agentes-ia, every service, sector and case page and /ofertas have a Markdown version: append \`.md\` to the URL, or request the page with \`Accept: text/markdown\`.
Full Spanish content in one file: ${ROOT}/llms-full.txt. Spanish index: ${ROOT}/llms.txt.
MCP server at ${ROOT}/mcp (Streamable HTTP, no auth; description at ${ROOT}/.well-known/mcp.json). Tools: consultar_servicios, ver_huecos_consultoria, pedir_consultoria, listar_casos, listar_agentes_ia, listar_provincias, leer_pagina. They all answer in English with \`idioma: "en"\`. ARD catalog at ${ROOT}/.well-known/ai-catalog.json.

Industry pages (clinics, agencies, industry and more): ${BASE}/soluciones — Markdown at ${BASE}/soluciones.md. All 18 services: ${BASE}/servicios.md. Free tools (ROI calculator and more): ${BASE}/herramientas. The Castilla y León province pages (${ROOT}/automatizacion-ia-castilla-y-leon and the free consultation in Ávila, ${ROOT}/consultoria-ia-avila) exist in Spanish only.`);

  secciones.push(`## Contact
- [Free 30-minute consultation](${BASE}/diagnostico)
- Email: hola@rianex.es
- Phone: +34 614 694 802`);

  return new Response(secciones.join("\n\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
