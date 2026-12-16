import type { Metadata } from "next";
import { ConsultoriaAvilaView, CONSULTORIA_AVILA_PATH } from "./ConsultoriaAvilaView";
import { SITE_URL, withBrand } from "@/lib/seo";

// Solo en español: no hay versión EN, así que el metadata se construye a mano
// (como la ayuda del ICE) para no anunciar un hreflang hacia /en/... que no existe.

const url = `${SITE_URL}${CONSULTORIA_AVILA_PATH}`;
const title = withBrand("Consultoría de IA en Ávila");
const description =
  "Consultoría de IA en Ávila con implantación incluida: vemos tu proceso en persona, te decimos qué automatizar primero y después lo operamos nosotros cada mes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: CONSULTORIA_AVILA_PATH,
    languages: { "es-ES": CONSULTORIA_AVILA_PATH, "x-default": CONSULTORIA_AVILA_PATH },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url,
    siteName: "Rianex",
    title,
    description,
    images: [{ url: "/og/general/es", width: 1200, height: 630, alt: "Rianex" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/general/es"],
  },
};

export default function ConsultoriaAvilaPage() {
  return <ConsultoriaAvilaView />;
}
