import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { metadataLocal } from "@/components/provincias/ProvinciaView";
import { AGENTES_PATH, PRODUCTOS_AGENTES } from "@/lib/agentes";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";

// Agentes de IA de Rianex como productos con nombre (21-dic-2026, idea de
// Ramiro): Rianex Growth, Ops, Care, Industry, Resto y Legal. Arriba, las
// tarjetas; al pinchar, la sección del producto con los servicios ya
// publicados que lo componen. Solo en castellano de momento.

const TITULO = "Agentes de IA para empresas";
const DESCRIPCION =
  "Los agentes de IA de Rianex, por producto: Growth para ventas, Ops para operaciones, Care para clínicas, Industry, Resto y Legal. Qué hace cada uno y qué lleva dentro.";

export const metadata = metadataLocal(AGENTES_PATH, TITULO, DESCRIPCION);

export default function AgentesPage() {
  const url = `${SITE_URL}${AGENTES_PATH}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${url}#productos`,
    name: TITULO,
    inLanguage: "es-ES",
    itemListElement: PRODUCTOS_AGENTES.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: p.nombre,
        serviceType: "Agente de IA",
        description: p.resumen,
        url: `${url}#${p.slug}`,
        provider: { "@id": ORGANIZATION_ID },
      },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageShell
        tag="Agentes de IA"
        title="Agentes de IA, por producto"
        description="Un agente es un sistema que hace un trabajo de principio a fin: atiende, vende o saca el papeleo. Estos son los nuestros, con nombre. Cada uno se compone de servicios que ya están funcionando en clientes; pincha y mira qué lleva dentro."
        wide
        cta={{ href: "/diagnostico", label: "Pide el mapa de tu proceso" }}
      >
        <div className="flex flex-col gap-14 sm:gap-20">
          {/* Las tarjetas: una por producto, enlazan a su sección. */}
          <Reveal priority>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {PRODUCTOS_AGENTES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`#${p.slug}`}
                    className="group flex h-full flex-col border border-border bg-card p-6 transition-colors hover:border-accent"
                  >
                    <span className="eyebrow">{p.para}</span>
                    <span className="mt-3 text-2xl font-bold tracking-[-0.02em] text-foreground">
                      {p.nombre}
                    </span>
                    <span className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{p.tagline}</span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent-text">
                      Ver qué lleva dentro
                      <ArrowRight size={15} aria-hidden />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Una sección por producto, con sus piezas enlazadas a /servicios. */}
          {PRODUCTOS_AGENTES.map((p) => (
            <Reveal key={p.slug}>
              <section id={p.slug} aria-label={p.nombre} className="scroll-mt-24 border-t border-border pt-10 sm:pt-12">
                <p className="eyebrow">{p.para}</p>
                <h2 className="mt-3 h-section text-foreground">{p.nombre}</h2>
                <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">{p.resumen}</p>

                <ul className="mt-7 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:grid-cols-2 sm:gap-5 sm:border-y-0">
                  {p.piezas.map((pieza) => (
                    <li key={pieza.href} className="py-4 sm:border sm:border-border sm:bg-card sm:p-5">
                      <h3 className="font-semibold text-foreground">{pieza.nombre}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{pieza.texto}</p>
                      <Link
                        href={pieza.href}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                      >
                        Ver el servicio
                        <ArrowRight size={14} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>

                {p.caso && (
                  <p className="mt-5 flex items-start gap-2 text-[15px] leading-relaxed text-foreground-muted">
                    <Check size={17} aria-hidden className="mt-0.5 shrink-0 text-accent-text" />
                    <span>
                      {p.caso.texto}{" "}
                      <Link href={p.caso.href} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                        Leer el caso
                      </Link>
                    </span>
                  </p>
                )}
              </section>
            </Reveal>
          ))}

          <section className="border-t border-border pt-8">
            <p className="measure text-[15px] leading-relaxed text-foreground-muted">
              Los agentes son una de nuestras dos líneas: la otra es la automatización de procesos, que conecta lo que ya
              usas sin poner una IA donde no hace falta. En la consultoría gratuita te decimos cuál de las dos te toca
              primero. Todos los precios están en{" "}
              <Link href="/ofertas" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                ofertas
              </Link>{" "}
              y los 18 servicios, en{" "}
              <Link href="/servicios" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                servicios
              </Link>
              .
            </p>
          </section>
        </div>
      </PageShell>
    </>
  );
}
