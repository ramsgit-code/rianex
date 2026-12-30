import { PaginaClaveView } from "@/components/paginas/PaginaClaveView";
import { metadataLocal } from "@/components/provincias/ProvinciaView";
import { getPaginaClave } from "@/lib/paginas-clave";

const p = getPaginaClave("camaras-con-ia-para-supermercados")!;

export const metadata = metadataLocal(`/${p.slug}`, p.seoTitle, p.metaDescription);

export default function Page() {
  return <PaginaClaveView p={p} />;
}
