import { ProvinciaView, metadataLocal } from "@/components/provincias/ProvinciaView";
import { PROVINCIA_PATH, getProvincia } from "@/lib/provincias";

// Página local, solo en castellano. Texto en src/lib/provincias.ts.
const p = getProvincia("valladolid")!;

export const metadata = metadataLocal(PROVINCIA_PATH(p.slug), p.seoTitle, p.metaDescription);

export default function Page() {
  return <ProvinciaView p={p} />;
}
