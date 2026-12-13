import type { Metadata } from "next";
import { AusenciasView, AUSENCIAS_COPY, AUSENCIAS_PATH } from "./AusenciasView";
import { translatedMetadata } from "@/lib/seo";

const t = AUSENCIAS_COPY.es;

export const metadata: Metadata = translatedMetadata(AUSENCIAS_PATH, "es", t.seoTitle, t.metaDescription);

export default function CalculadoraAusenciasPage() {
  return <AusenciasView lang="es" />;
}
