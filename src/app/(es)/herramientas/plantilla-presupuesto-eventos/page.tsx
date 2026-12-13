import type { Metadata } from "next";
import {
  PresupuestoEventosView,
  PRESUPUESTO_EVENTOS_COPY,
  PRESUPUESTO_EVENTOS_PATH,
} from "./PresupuestoEventosView";
import { SITE_URL, withBrand } from "@/lib/seo";

// Solo en espanol: no hay version EN de esta herramienta, asi que el metadata
// se construye a mano en vez de usar translatedMetadata, que anunciaria un
// hreflang hacia /en/herramientas/plantilla-presupuesto-eventos, una ruta
// que no existe. Canonical y hreflang apuntan solo a la version espanola.

const t = PRESUPUESTO_EVENTOS_COPY;
const url = `${SITE_URL}${PRESUPUESTO_EVENTOS_PATH}`;
const title = withBrand(t.seoTitle);

export const metadata: Metadata = {
  title: { absolute: title },
  description: t.metaDescription,
  alternates: {
    canonical: PRESUPUESTO_EVENTOS_PATH,
    languages: {
      "es-ES": PRESUPUESTO_EVENTOS_PATH,
      "x-default": PRESUPUESTO_EVENTOS_PATH,
    },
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

export default function PlantillaPresupuestoEventosPage() {
  return <PresupuestoEventosView />;
}
