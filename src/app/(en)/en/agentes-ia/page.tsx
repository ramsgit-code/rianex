import { AgentesView, AGENTES_COPY } from "@/components/agentes/AgentesView";
import { AGENTES_PATH } from "@/lib/agentes";
import { translatedMetadata } from "@/lib/seo";

// AI agents by product, in English. Copy lives in src/lib/agentes.ts and the
// shared view in components/agentes/AgentesView.tsx.
const t = AGENTES_COPY.en;

export const metadata = translatedMetadata(AGENTES_PATH, "en", t.seoTitle, t.metaDescription);

export default function Page() {
  return <AgentesView lang="en" />;
}
