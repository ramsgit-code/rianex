import { AgentesView, AGENTES_COPY } from "@/components/agentes/AgentesView";
import { AGENTES_PATH } from "@/lib/agentes";
import { translatedMetadata } from "@/lib/seo";

// Agentes de IA por producto, en castellano. Texto en src/lib/agentes.ts y
// vista común en components/agentes/AgentesView.tsx.
const t = AGENTES_COPY.es;

export const metadata = translatedMetadata(AGENTES_PATH, "es", t.seoTitle, t.metaDescription);

export default function Page() {
  return <AgentesView lang="es" />;
}
