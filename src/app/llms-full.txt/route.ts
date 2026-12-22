import { getAllPosts } from "@/lib/blog";
import { fichaMarkdown, markdownParams } from "@/lib/fichas-md";
import { formatDate, LASTMOD } from "@/lib/lastmod";

// llms-full.txt: el contenido completo de las fichas comerciales en un solo
// archivo, para agentes que prefieren una descarga a navegar. Se genera en
// cada build desde los mismos datos que las paginas (fichas-md.ts), igual que
// /llms.txt (el indice) y que las versiones .md de cada pagina.
//
// El blog no va entero: son mas de cincuenta articulos y cada uno tiene su
// propia version .md; aqui va su indice con los enlaces.

const BASE_URL = "https://www.rianex.es";

export const dynamic = "force-static";

// El orden importa: primero lo que define a Rianex, despues el catalogo.
const ORDEN = ["portada", "ofertas", "servicios", "agentes-ia", "soluciones", "casos-de-exito", "provincias", "blog"];

export function GET() {
  const fichas = markdownParams()
    .filter((p) => p.lang === "es")
    .sort((a, b) => ORDEN.indexOf(a.seccion) - ORDEN.indexOf(b.seccion))
    .map((p) => fichaMarkdown(p.lang, p.seccion, p.slug))
    .filter((md): md is string => Boolean(md));

  const cabecera = [
    "# Rianex — contenido completo para agentes de IA",
    "",
    "> Todo el contenido comercial de rianex.es en un archivo: portada, ofertas",
    "> con precio, servicios, agentes de IA, sectores, casos reales y las páginas",
    "> de Castilla y León. El índice corto está en " + BASE_URL + "/llms.txt y la",
    "> versión inglesa en " + BASE_URL + "/en/llms.txt. Cada página existe también",
    "> por separado añadiendo `.md` a su URL.",
    "",
    `Actualizado: ${formatDate(LASTMOD.home, "es")}. Los artículos del blog (${getAllPosts("es").length}) no van enteros: su índice, con enlaces, cierra este archivo.`,
  ].join("\n");

  return new Response([cabecera, ...fichas].join("\n\n---\n\n") + "\n", {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
