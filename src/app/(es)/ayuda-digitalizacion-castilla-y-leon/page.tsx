import type { Metadata } from "next";
import { AyudaIceView, AYUDA_ICE_COPY, AYUDA_ICE_PATH } from "./AyudaIceView";
import { SITE_URL, withBrand } from "@/lib/seo";

// Solo en espanol: la ayuda es de Castilla y Leon y no hay version EN, asi que
// el metadata se construye a mano (como la plantilla de presupuesto de
// eventos) para no anunciar un hreflang hacia /en/... que no existe.

const t = AYUDA_ICE_COPY;
const url = `${SITE_URL}${AYUDA_ICE_PATH}`;
const title = withBrand(t.seoTitle);

export const metadata: Metadata = {
  title: { absolute: title },
  description: t.metaDescription,
  alternates: {
    canonical: AYUDA_ICE_PATH,
    languages: { "es-ES": AYUDA_ICE_PATH, "x-default": AYUDA_ICE_PATH },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url,
    siteName: "Rianex",
    title,
    description: t.metaDescription,
    images: [{ url: "/og/general/es", width: 1200, height: 630, alt: "Rianex" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: t.metaDescription,
    images: ["/og/general/es"],
  },
};

export default function AyudaIcePage() {
  return <AyudaIceView />;
}
