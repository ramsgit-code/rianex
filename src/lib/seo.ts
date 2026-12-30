import type { Metadata } from "next";
import { alternates, localizePath, type Lang } from "@/lib/i18n";

// Title, description y tarjeta social de cada pagina, en los dos idiomas.
//
// Antes cada pagina declaraba solo title y description, y la tarjeta social
// la heredaba del layout raiz: compartir /servicios o /en/servicios en
// LinkedIn enseñaba "Rianex — Automatización y desarrollo con IA", en
// castellano y siempre igual. Aqui cada pagina lleva la suya y en su idioma.
//
// Los titles llevan la busqueda a la que responde la pagina y caben en la
// SERP (unos 60 caracteres contando el " | Rianex" que añade el layout).

export const SITE_URL = "https://www.rianex.es";

/** @id de la empresa y de la persona en el JSON-LD: los mismos en toda la web. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/sobre-mi#ramiro`;

/** La persona detras de Rianex: una sola fuente para el schema y la web. */
export const RAMIRO = {
  name: "Ramiro Pérez Rodero",
  linkedin: "https://www.linkedin.com/in/ramiro-perez-rodero-48148115b/",
  // Foto del perfil de LinkedIn (200x200, la mayor que da el perfil publico).
  photo: "/ramiro-perez-rodero.jpg",
};
/** Pagina de empresa de Rianex en LinkedIn (pie de la web y schema). */
export const RIANEX_LINKEDIN = "https://www.linkedin.com/company/rianex/";
/**
 * Perfiles de Rianex fuera de la web, para el `sameAs` del JSON-LD: es lo que
 * permite a buscadores y asistentes unir la web con esos perfiles. Cada perfil
 * nuevo (Clutch, Google Business Profile, n8n…) se añade aquí.
 */
export const RIANEX_PERFILES = [
  RIANEX_LINKEDIN,
  "https://www.sortlist.com/agency/rianex",
  "https://clutch.co/profile/rianex",
  "https://techreviewer.co/companies/rianex",
  "https://aiagentsdirectory.com/agency/rianex",
  "https://techbehemoths.com/company/rianex",
  "https://www.designrush.com/agency/profile/rianex",
  "https://www.europages.es/es/company/rianex-22440279",
  "https://theaiagentindex.com/agencies/rianex",
];
const BRAND = "Rianex";
/** Largo maximo de un title antes de que Google lo corte en la SERP. */
export const TITLE_MAX = 60;
/**
 * Title con " | Rianex" solo si el conjunto cabe en TITLE_MAX caracteres.
 * Si no cabe, va sin marca: Google cortaba justo la marca o, peor, el final
 * de la busqueda, y suele añadir el nombre del sitio por su cuenta.
 */
export function withBrand(title: string): string {
  // La portada ya lleva la marca delante: que no salga dos veces.
  if (title.includes(BRAND)) return title;
  const branded = `${title} | ${BRAND}`;
  return branded.length <= TITLE_MAX ? branded : title;
}
/** Imagen social general de cada idioma (ver src/app/og/general). */
const ogImage = (lang: Lang) => ({ url: `/og/general/${lang}`, width: 1200, height: 630, alt: BRAND });

type PageCopy = { title: string; description: string };

export const PAGES: Record<string, Record<Lang, PageCopy>> = {
  "/": {
    es: {
      // La marca va delante (18-dic-2026): buscando «rianex» en Google salian
      // antes LinkedIn y los directorios que la web, y el nombre no aparecia
      // en el primer pantallazo de la portada. No devolverla al final.
      title: "Rianex: agencia de automatización con IA para empresas",
      description:
        "Rianex es una agencia de automatización con IA: montamos los agentes que atienden, siguen cada venta y sacan el papeleo, y los operamos. Consultoría gratis.",
    },
    en: {
      title: "Rianex: AI Automation Agency for Businesses",
      description:
        "Rianex is an AI automation agency: we build the agents that answer customers, follow up sales and handle paperwork, then run them. Free consultation.",
    },
  },
  "/servicios": {
    es: {
      title: "Servicios de automatización de procesos con IA",
      description:
        "Cuatro trabajos que hacemos y operamos por ti con IA: atender y agendar, seguimiento comercial, operaciones y papeleo, y responsable de IA externo.",
    },
    en: {
      title: "AI process automation services",
      description:
        "Four jobs we do and run for you with AI: answering and booking, sales follow-up, operations and paperwork, and an outsourced head of AI. Free consultation.",
    },
  },
  "/casos-de-exito": {
    es: {
      title: "Casos de éxito de automatización con IA",
      description:
        "Casos reales con cifras: propuestas en 8 minutos en una empresa de eventos y un agente de Meta y Google Ads que no actúa sin aprobación humana.",
    },
    en: {
      title: "AI automation case studies",
      description:
        "Real cases with numbers: proposals in 8 minutes at an events company and a Meta and Google Ads agent that never acts without human approval.",
    },
  },
  "/soluciones": {
    es: {
      title: "Automatización con IA para agencias, eventos y clínicas",
      description:
        "El mismo enfoque de automatización con IA, ajustado a agencias de marketing, empresas de eventos, clínicas y academias, con casos reales en cada uno.",
    },
    en: {
      title: "AI automation for agencies, events and clinics",
      description:
        "The same AI automation approach, tuned to marketing agencies, event companies, clinics and training academies, with real cases in each.",
    },
  },
  "/ofertas": {
    es: {
      title: "Ofertas de automatización e IA a precio cerrado",
      description:
        "Ofertas de IA con implantación a precio cerrado y operación mensual: WhatsApp para clínicas e inmobiliarias, auditorías de IA, correo con IA y outbound.",
    },
    en: {
      title: "Fixed-price AI automation and audit offers",
      description:
        "AI offers with a fixed-price implementation and monthly operation: WhatsApp for clinics and estate agencies, AI audits, AI email and LinkedIn outbound.",
    },
  },
  "/blog": {
    es: {
      title: "Blog de automatización con IA y GoHighLevel",
      description:
        "Guías prácticas sobre automatización con IA, agentes, GoHighLevel y HubSpot: costes, migraciones, integraciones, RGPD y casos reales.",
    },
    en: {
      title: "AI automation and GoHighLevel blog",
      description:
        "Practical guides on AI automation, agents, GoHighLevel and HubSpot: costs, migrations, integrations, GDPR and real cases.",
    },
  },
  "/testimonios": {
    es: {
      title: "Opiniones de clientes de Rianex",
      description:
        "Reseñas de clientes de Rianex en Sortlist: Tribeca Media, Growth4U y Eventos Barcelona, con el proyecto de automatización con IA de cada uno.",
    },
    en: {
      title: "Rianex client reviews",
      description:
        "Rianex client reviews on Sortlist: Tribeca Media, Growth4U and Eventos Barcelona, each with the AI automation project we did.",
    },
  },
  "/sobre-mi": {
    es: {
      title: "Sobre Ramiro Pérez Rodero, ingeniero industrial",
      description:
        "Ramiro Pérez Rodero, ingeniero industrial con experiencia en plantas industriales. Automatización de procesos con IA para empresas, desde Ávila.",
    },
    en: {
      title: "About Ramiro Pérez Rodero, industrial engineer",
      description:
        "Ramiro Pérez Rodero, an industrial engineer with plant-floor experience. AI process automation for companies, based in Ávila, Spain.",
    },
  },
  "/diagnostico": {
    es: {
      title: "Consultoría gratuita: el mapa de un proceso en 30 min",
      description:
        "Consultoría gratuita de 30 minutos: dibujamos contigo un proceso y te decimos qué automatizar con IA primero y cuánto costaría. Te quedas el mapa.",
    },
    en: {
      title: "Free consultation: the map of one process in 30 min",
      description:
        "A free 30-minute consultation: we map one of your processes with you and tell you what to automate first and what it would cost. You keep the map.",
    },
  },
};

/** Metadata completo de una pagina traducida: title, canonical, hreflang y tarjeta social. */
export function pageMetadata(path: keyof typeof PAGES, lang: Lang): Metadata {
  const { title, description } = PAGES[path][lang];
  return translatedMetadata(path, lang, title, description);
}

/**
 * Fichas con version Markdown para asistentes de IA (src/lib/fichas-md.ts):
 * servicios, sectores, casos, /ofertas y la portada. Se anuncia como los articulos, con
 * <link rel="alternate" type="text/markdown">.
 */
const CON_MARKDOWN =
  /^\/(?:ofertas|servicios|soluciones|casos-de-exito|blog|agentes-ia|automatizacion-ia-[a-z-]+|consultoria-ia-avila|chatbot-para-empresas|agencia-de-ia|consultoria-inteligencia-artificial|camaras-con-ia-para-restaurantes|camaras-con-ia-para-tiendas|videoanalitica-varios-locales|camaras-con-ia-para-parkings|camaras-con-ia-para-almacenes|camaras-con-ia-para-gimnasios|camaras-con-ia-para-supermercados|camaras-con-ia-para-talleres|camaras-con-ia-para-limpieza|(?:servicios|soluciones|casos-de-exito)\/[^/]+)$/;

function markdownAlternate(alt: Metadata["alternates"], path: string, url: string): Metadata["alternates"] {
  // La portada no puede añadir «.md» a su URL: la suya es /index.md (y /en/index.md).
  if (path === "/") return { ...alt, types: { ...alt?.types, "text/markdown": `${url.replace(/\/$/, "")}/index.md` } };
  if (!CON_MARKDOWN.test(path)) return alt;
  return { ...alt, types: { ...alt?.types, "text/markdown": `${url}.md` } };
}

/** Lo mismo para paginas con title propio, como las de cada servicio. */
export function translatedMetadata(
  path: string,
  lang: Lang,
  title: string,
  description: string,
  /** Imagen social propia (ruta relativa); sin ella, la general. */
  image?: string
): Metadata {
  const localized = localizePath(path, lang);
  const og = image ? { ...ogImage(lang), url: image, alt: title } : ogImage(lang);
  const url = `${SITE_URL}${localized === "/" ? "" : localized}`;
  const fullTitle = withBrand(title);

  return {
    // absolute: el title ya lleva la marca, que el template no la duplique.
    title: { absolute: fullTitle },
    description,
    alternates: markdownAlternate(alternates(path, lang), path, url),
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_ES" : "en_US",
      alternateLocale: lang === "es" ? "en_US" : "es_ES",
      url,
      siteName: BRAND,
      title: fullTitle,
      description,
      images: [og],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [og.url],
    },
  };
}

/** Imagen social de una ficha de servicio, sector o caso. */
export function fichaImage(lang: Lang, seccion: "servicios" | "soluciones" | "casos-de-exito", slug: string) {
  return `/og/p/${lang}/${seccion}/${slug}`;
}

/** Metadata base de cada layout raiz: lo que hereda una pagina que no declara el suyo. */
export function rootMetadata(lang: Lang): Metadata {
  const home = pageMetadata("/", lang);
  return {
    ...home,
    metadataBase: new URL(SITE_URL),
    title: {
      default: withBrand(PAGES["/"][lang].title),
      template: `%s | ${BRAND}`,
    },
    // Sin canonical: una pagina que no declare el suyo heredaria el de la
    // home. Cada pagina declara el suyo con pageMetadata.
    alternates: {
      // Para que lectores de feeds y agregadores descubran el RSS solos.
      types: { "application/rss+xml": `${SITE_URL}/rss.xml` },
    },
    robots: { index: true, follow: true },
    verification: process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : undefined,
  };
}
