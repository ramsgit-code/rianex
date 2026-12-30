import { existsSync, readdirSync } from "node:fs";

// Slugs que publicaba la version anterior del blog, cuando se servia desde la
// base de datos. Google y los enlaces externos ya los conocen: cada uno manda
// al articulo actual que cubre el mismo tema.
const SLUGS_ANTIGUOS = {
  "automatizar-propuestas-comerciales": "propuestas-comerciales-automaticas",
  "agentes-ia-whatsapp-seguimiento-24-7": "whatsapp-automatizacion-ventas",
  "cualificar-leads-scoring-gohighlevel": "como-cualificar-leads-automaticamente",
  "booking-sdr-mas-reuniones-sin-ampliar-equipo": "whatsapp-automatizacion-ventas",
  // Se repartia "proyectos de IA a medida" con el articulo de proyectos (noviembre de 2026).
  "desarrollo-a-medida-con-ia-cuando-construir": "proyectos-de-ia-a-medida-ejemplos-plazos-precio",
  // «Cuánto cuesta» competía con la página de precio: su contenido útil pasó allí (24-nov-2026).
  "cuanto-cuesta-automatizar-un-proceso-con-ia": "proyectos-de-ia-a-medida-ejemplos-plazos-precio",
};

// Articulos sin traduccion al ingles: /en/blog/<slug> manda al original en
// castellano. Temporal (307): en cuanto exista src/content/blog-en/<slug>.mdx
// la URL inglesa pasa a servir la traduccion.
const slugs = (dir) =>
  existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, "")) : [];
const TRADUCIDOS = new Set(slugs("./src/content/blog-en"));
const SIN_TRADUCIR = slugs("./src/content/blog").filter((s) => !TRADUCIDOS.has(s));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // El blog se lee de los .mdx en el build. Si alguna ruta se regenera en
  // ejecucion tiene que encontrarlos tambien en la funcion desplegada.
  outputFileTracingIncludes: {
    "/**": ["./src/content/blog/*.mdx", "./src/content/blog-en/*.mdx"],
  },
  async redirects() {
    return [
      ...Object.entries(SLUGS_ANTIGUOS).flatMap(([antiguo, actual]) => [
        { source: `/blog/${antiguo}`, destination: `/blog/${actual}`, permanent: true },
        {
          source: `/en/blog/${antiguo}`,
          destination: TRADUCIDOS.has(actual) ? `/en/blog/${actual}` : `/blog/${actual}`,
          permanent: true,
        },
      ]),
      // El servicio de agentes paso a centrarse en WhatsApp (octubre de 2026).
      { source: "/servicios/agentes-ia-vps", destination: "/servicios/agente-ia-whatsapp", permanent: true },
      { source: "/en/servicios/agentes-ia-vps", destination: "/en/servicios/agente-ia-whatsapp", permanent: true },
      // El desarrollo a medida vuelve como servicio propio (25-nov-2026).
      { source: "/servicios/desarrollo-ia-a-medida", destination: "/servicios/desarrollo-software-a-medida", permanent: true },
      { source: "/en/servicios/desarrollo-ia-a-medida", destination: "/en/servicios/desarrollo-software-a-medida", permanent: true },
      ...SIN_TRADUCIR.map((slug) => ({
        source: `/en/blog/${slug}`,
        destination: `/blog/${slug}`,
        permanent: false,
      })),
    ];
  },
  // Version Markdown de cada articulo (src/app/md). beforeFiles: si no, la ruta
  // dinamica /blog/[slug] se quedaria con "<slug>.md" y daria 404.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/blog/:slug.md", destination: "/md/es/:slug" },
        { source: "/en/blog/:slug.md", destination: "/md/en/:slug" },
        // Fichas comerciales en Markdown (src/lib/fichas-md.ts).
        ...["servicios", "soluciones", "casos-de-exito"].flatMap((s) => [
          { source: `/${s}/:slug.md`, destination: `/md/es/fichas/${s}/:slug` },
          { source: `/en/${s}/:slug.md`, destination: `/md/en/fichas/${s}/:slug` },
        ]),
        { source: "/ofertas.md", destination: "/md/es/fichas/ofertas/index" },
        { source: "/en/ofertas.md", destination: "/md/en/fichas/ofertas/index" },
        // La portada: /index.md y /en/index.md.
        { source: "/index.md", destination: "/md/es/fichas/portada/index" },
        { source: "/en/index.md", destination: "/md/en/fichas/portada/index" },
        // Indices de seccion y paginas de diciembre (22-dic-2026).
        ...["servicios", "soluciones", "casos-de-exito", "blog", "agentes-ia"].flatMap((sec) => [
          { source: `/${sec}.md`, destination: `/md/es/fichas/${sec}/index` },
          { source: `/en/${sec}.md`, destination: `/md/en/fichas/${sec}/index` },
        ]),
        // Provincias (solo en castellano); cubre tambien castilla-y-leon.
        { source: "/automatizacion-ia-:slug.md", destination: "/md/es/fichas/provincias/:slug" },
      { source: "/consultoria-ia-avila.md", destination: "/md/es/fichas/provincias/avila" },
        ...["chatbot-para-empresas", "agencia-de-ia", "consultoria-inteligencia-artificial", "camaras-con-ia-para-restaurantes", "camaras-con-ia-para-tiendas", "videoanalitica-varios-locales", "camaras-con-ia-para-parkings", "camaras-con-ia-para-almacenes", "camaras-con-ia-para-gimnasios", "camaras-con-ia-para-supermercados", "camaras-con-ia-para-talleres", "camaras-con-ia-para-limpieza"].map((s) => ({
          source: `/${s}.md`,
          destination: `/md/es/fichas/paginas/${s}`,
        })),
      ],
    };
  },
  // No anunciar el framework en cada respuesta.
  poweredByHeader: false,
  experimental: {
    // 404 propio con dos layouts raiz: ver src/app/global-not-found.tsx.
    globalNotFound: true,
    // "framer-motion" ya no es dependencia del proyecto: el paquete es "motion".
    optimizePackageImports: ["lucide-react", "motion"],
  },
  async headers() {
    // Política de seguridad de contenido en modo SOLO-INFORME: mide, no bloquea.
    // Durante una o dos semanas los navegadores mandan a /api/csp-report lo que
    // una CSP real frenaría, sin romper nada. Con esos informes se afina y luego
    // se pasa a cabecera real (Content-Security-Policy).
    //
    // Recursos externos: Google Tag Manager / GA4 y, solo si el visitante abre
    // el chat (ChatWeb), el widget de GoHighLevel con sus fuentes y su
    // verificación de Cloudflare. Todo lo demás es propio.
    // 'unsafe-inline' en scripts es el objetivo pragmático al
    // activarla: Next inyecta scripts de hidratación en línea, GA arranca en
    // línea y hay JSON-LD, y no hay infraestructura de nonces.
    //
    // Al pasar a modo real, añadir: upgrade-insecure-requests (aquí se ignora y
    // solo ensucia la consola). Y revisar en los informes si, con consentimiento
    // de anuncios, GA4 pide *.g.doubleclick.net o *.google.<tld> y añadirlos.
    const cspReportOnly = [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://*.leadconnectorhq.com https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://fonts.bunny.net",
      "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com https://*.leadconnectorhq.com",
      "font-src 'self' https://fonts.bunny.net",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.leadconnectorhq.com wss://*.leadconnectorhq.com https://services.msgsndr.com",
      "media-src 'self'",
      "frame-src 'self' https://challenges.cloudflare.com",
      "worker-src 'self' blob:",
      "manifest-src 'self'",
      "report-uri /api/csp-report",
    ].join("; ");

    // Paginas con version Markdown por Accept (ver src/middleware.ts): el
    // middleware ya pone Vary: Accept en el rewrite, pero en produccion la
    // cabecera no llegaba a la respuesta (22-dic-2026), y una cache podria
    // servir Markdown a un navegador. Aqui se fuerza en ambas variantes.
    const varyAccept = [
      "/",
      "/en",
      ...["ofertas", "servicios", "soluciones", "casos-de-exito", "blog", "agentes-ia"].flatMap((sec) => [
        `/${sec}`,
        `/en/${sec}`,
      ]),
      ...["servicios", "soluciones", "casos-de-exito", "blog"].flatMap((sec) => [
        `/${sec}/:slug`,
        `/en/${sec}/:slug`,
      ]),
      "/automatizacion-ia-:slug",
    ].map((source) => ({ source, headers: [{ key: "Vary", value: "Accept" }] }));

    return [
      ...varyAccept,
      // Vídeos, pósters y logos: sin esto se servían con max-age=0 y el
      // navegador los revalidaba en cada visita. Un día en el navegador y una
      // semana obsoleto-mientras-revalida: si se sustituye un vídeo con el
      // mismo nombre, el cambio llega en un día.
      {
        source: "/:dir(videos|logos)/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
        ],
      },
    ];
  },
};

export default nextConfig;
