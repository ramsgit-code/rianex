import type { Metadata } from "next";
import { AusenciasView, AUSENCIAS_COPY, AUSENCIAS_PATH } from "@/app/(es)/herramientas/calculadora-ausencias-clinica/AusenciasView";
import { translatedMetadata } from "@/lib/seo";

const t = AUSENCIAS_COPY.en;

export const metadata: Metadata = translatedMetadata(AUSENCIAS_PATH, "en", t.seoTitle, t.metaDescription);

export default function CalculadoraAusenciasPage() {
  return <AusenciasView lang="en" />;
}
