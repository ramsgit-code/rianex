import type { Metadata } from "next";
import { RoiView, ROI_COPY, ROI_PATH } from "./RoiView";
import { translatedMetadata } from "@/lib/seo";

const t = ROI_COPY.es;

export const metadata: Metadata = translatedMetadata(ROI_PATH, "es", t.seoTitle, t.metaDescription);

export default function CalculadoraRoiPage() {
  return <RoiView lang="es" />;
}
