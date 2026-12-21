import type { Metadata } from "next";
import {
  ClasificadorView,
  CLASIFICADOR_COPY,
  CLASIFICADOR_PATH,
} from "@/app/(es)/herramientas/clasificador-correo-distribuidora/ClasificadorView";
import { translatedMetadata } from "@/lib/seo";

const t = CLASIFICADOR_COPY.en;

export const metadata: Metadata = translatedMetadata(CLASIFICADOR_PATH, "en", t.seoTitle, t.metaDescription);

export default function ClasificadorCorreoPage() {
  return <ClasificadorView lang="en" />;
}
