import { fichaMarkdown, fichaUrl, markdownParams, type Seccion } from "@/lib/fichas-md";
import type { Lang } from "@/lib/i18n";

// Version Markdown de las fichas de servicio, sector y caso y de /ofertas,
// para asistentes y agentes de IA. Se publica en /servicios/<slug>.md,
// /soluciones/<slug>.md, /casos-de-exito/<slug>.md y /ofertas.md (y sus
// versiones /en/...): rewrites en next.config.mjs. El texto sale de
// src/lib/fichas-md.ts; la canonica es la pagina HTML (cabecera Link).

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownParams();
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ lang: string; seccion: string; slug: string }> }
) {
  const { lang, seccion, slug } = await params;
  if (lang !== "es" && lang !== "en") return new Response("Not found", { status: 404 });
  const md = fichaMarkdown(lang as Lang, seccion, slug);
  if (!md) return new Response("Not found", { status: 404 });

  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: `<${fichaUrl(seccion as Seccion, slug, lang as Lang)}>; rel="canonical"`,
    },
  });
}
