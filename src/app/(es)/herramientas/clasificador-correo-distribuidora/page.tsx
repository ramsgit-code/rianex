import type { Metadata } from "next";
import { ClasificadorView, CLASIFICADOR_COPY, CLASIFICADOR_PATH } from "./ClasificadorView";
import { translatedMetadata } from "@/lib/seo";

const t = CLASIFICADOR_COPY.es;

export const metadata: Metadata = translatedMetadata(CLASIFICADOR_PATH, "es", t.seoTitle, t.metaDescription);

export default function ClasificadorCorreoPage() {
  return <ClasificadorView lang="es" />;
}
