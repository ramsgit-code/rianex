import type { Metadata } from "next";
import { RoiView, ROI_COPY, ROI_PATH } from "@/app/(es)/herramientas/calculadora-roi-automatizacion/RoiView";
import { translatedMetadata } from "@/lib/seo";

const t = ROI_COPY.en;

export const metadata: Metadata = translatedMetadata(ROI_PATH, "en", t.seoTitle, t.metaDescription);

export default function CalculadoraRoiPage() {
  return <RoiView lang="en" />;
}
