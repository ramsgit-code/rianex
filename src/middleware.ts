import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ─── Markdown para agentes (18-dic-2026) ─────────────────────────────────────
//
// Las páginas con versión Markdown (portada, artículos, fichas de servicio,
// sector y caso, y /ofertas) la sirven también en su propia URL cuando quien
// pide la página prefiere Markdown en la cabecera Accept, como hacen algunos
// agentes de IA. Los navegadores nunca piden text/markdown, así que a una
// persona no le cambia nada. La misma versión sigue publicada añadiendo .md a
// la URL (rewrites de next.config.mjs).

/** Ruta HTML (sin idioma) → ruta interna del Markdown. */
function rutaMarkdown(pathname: string): string | null {
  const en = pathname === "/en" || pathname.startsWith("/en/");
  const lang = en ? "en" : "es";
  const path = en ? pathname.slice(3) || "/" : pathname;

  if (path === "/") return `/md/${lang}/fichas/portada/index`;
  if (path === "/ofertas") return `/md/${lang}/fichas/ofertas/index`;
  // Indices de seccion y /agentes-ia (22-dic-2026).
  if (path === "/servicios" || path === "/soluciones" || path === "/casos-de-exito" || path === "/blog")
    return `/md/${lang}/fichas/${path.slice(1)}/index`;
  if (path === "/agentes-ia") return `/md/${lang}/fichas/agentes-ia/index`;
  // Provincias de Castilla y Leon: solo en castellano.
  if (!en && path === "/consultoria-ia-avila") return `/md/es/fichas/provincias/avila`;
  const prov = !en && path.match(/^\/automatizacion-ia-([a-z-]+)$/);
  if (prov) return `/md/es/fichas/provincias/${prov[1] === "castilla-y-leon" ? "castilla-y-leon" : prov[1]}`;
  // Chatbot, agencia de IA y consultoría: solo en castellano.
  const clave = !en && path.match(/^\/(chatbot-para-empresas|agencia-de-ia|consultoria-inteligencia-artificial|camaras-con-ia-para-restaurantes|camaras-con-ia-para-tiendas|videoanalitica-varios-locales|camaras-con-ia-para-parkings|camaras-con-ia-para-almacenes|camaras-con-ia-para-gimnasios|camaras-con-ia-para-supermercados|camaras-con-ia-para-talleres|camaras-con-ia-para-limpieza)$/);
  if (clave) return `/md/es/fichas/paginas/${clave[1]}`;
  const blog = path.match(/^\/blog\/([a-z0-9-]+)$/);
  if (blog) return `/md/${lang}/${blog[1]}`;
  const ficha = path.match(/^\/(servicios|soluciones|casos-de-exito)\/([a-z0-9-]+)$/);
  if (ficha) return `/md/${lang}/fichas/${ficha[1]}/${ficha[2]}`;
  return null;
}

/** Calidad (q) que la cabecera Accept da a un tipo, o 0 si no lo pide. */
function calidad(accept: string, tipo: string): number {
  for (const parte of accept.split(",")) {
    const [media, ...params] = parte.trim().toLowerCase().split(";");
    if (media.trim() !== tipo) continue;
    const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
    const n = q ? Number(q.slice(2)) : 1;
    return Number.isFinite(n) ? n : 0;
  }
  return 0;
}

function prefiereMarkdown(req: NextRequest): boolean {
  const accept = req.headers.get("accept") ?? "";
  const md = calidad(accept, "text/markdown");
  return md > 0 && md >= calidad(accept, "text/html");
}

// Va en src/middleware.ts porque la app vive en src/: Next solo lee el
// middleware de ahí. El middleware.ts que había en la raíz (redirigir /admin al
// login) no llegó a ejecutarse nunca; el panel de admin se quitó el 18-dic-2026.
export function middleware(req: NextRequest) {
  const destino = prefiereMarkdown(req) ? rutaMarkdown(req.nextUrl.pathname) : null;
  if (!destino) return NextResponse.next();
  const res = NextResponse.rewrite(new URL(destino, req.url));
  res.headers.set("Vary", "Accept");
  return res;
}

export const config = {
  matcher: [
    // Páginas con versión Markdown (ver rutaMarkdown).
    "/",
    "/en",
    "/ofertas",
    "/en/ofertas",
    "/servicios",
    "/en/servicios",
    "/soluciones",
    "/en/soluciones",
    "/casos-de-exito",
    "/en/casos-de-exito",
    "/blog",
    "/en/blog",
    "/agentes-ia",
    "/en/agentes-ia",
    "/automatizacion-ia-:resto",
    "/consultoria-ia-avila",
    "/chatbot-para-empresas",
    "/agencia-de-ia",
    "/consultoria-inteligencia-artificial",
    "/camaras-con-ia-para-restaurantes",
    "/camaras-con-ia-para-tiendas",
    "/videoanalitica-varios-locales",
    "/camaras-con-ia-para-parkings",
    "/camaras-con-ia-para-almacenes",
    "/camaras-con-ia-para-gimnasios",
    "/camaras-con-ia-para-supermercados",
    "/camaras-con-ia-para-talleres",
    "/camaras-con-ia-para-limpieza",
    "/blog/:slug",
    "/en/blog/:slug",
    "/servicios/:slug",
    "/en/servicios/:slug",
    "/soluciones/:slug",
    "/en/soluciones/:slug",
    "/casos-de-exito/:slug",
    "/en/casos-de-exito/:slug",
  ],
};
