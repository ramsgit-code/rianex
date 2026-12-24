import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Preguntas } from "@/components/ui/Preguntas";
import { metadataLocal } from "@/components/provincias/ProvinciaView";
import { CYL_PATH, NUEVE_PROVINCIAS, SERVICIOS_CYL } from "@/lib/provincias";
import { content } from "@/lib/content";
import { ServiciosPantalla } from "@/components/ui/ServiciosPantalla";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";

// Castilla y León: la página que reúne las nueve provincias (21-dic-2026).
// Solo en castellano. Cada provincia tiene su página; Ávila, la suya de
// consultoría.

const TITULO = "Automatización con IA en Castilla y León";
const DESCRIPCION =
  "Automatización con IA para empresas de las nueve provincias de Castilla y León, desde Ávila: consultoría gratis, implantación a precio cerrado y operación mensual.";

const FAQ = [
  {
    q: "¿Dónde está Rianex?",
    a: "En Ávila. Desde aquí trabajamos con empresas de toda Castilla y León, del resto de España y de Latinoamérica. La consultoría y el seguimiento son por videollamada y, en Castilla y León, vamos a la empresa cuando el proyecto pide ver el proceso en persona.",
  },
  {
    q: "¿Qué ayudas hay en Castilla y León para automatizar?",
    a: "La Junta, a través del ICE, tiene ayudas de digitalización para empresas de la comunidad. La de microempresas de 2026 solo cubre proyectos pagados este año; en la página de la ayuda contamos qué cubre y qué hacer si vuelve a abrirse.",
  },
  {
    q: "¿Qué cuesta automatizar un proceso?",
    a: "La primera consultoría es gratuita. Si hay proyecto, la implantación se cierra con precio antes de empezar y después se paga una cuota mensual por operarlo. Los trabajos más habituales tienen precio de partida publicado en la página de ofertas.",
  },
];

export const metadata = metadataLocal(CYL_PATH, TITULO, DESCRIPCION);

export default function CastillaYLeonPage() {
  const serviciosCyl = SERVICIOS_CYL.map((slug) => content.es.servicios.items.find((i) => i.slug === slug)).filter((s) => s !== undefined);
  const url = `${SITE_URL}${CYL_PATH}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#servicio`,
      name: TITULO,
      serviceType: "Automatización con IA",
      description: DESCRIPCION,
      url,
      inLanguage: "es-ES",
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "AdministrativeArea", name: "Castilla y León" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "es-ES",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <PageShell
        tag="Castilla y León"
        title={TITULO}
        description="Rianex está en Ávila y monta para empresas de toda la comunidad los sistemas que contestan a clientes, siguen cada venta y sacan el papeleo. Después los operamos nosotros, cada mes."
        cta={{ href: "/diagnostico", label: "Pide el mapa de tu proceso" }}
      >
        <div className="flex flex-col gap-14 sm:gap-20">
          <Reveal priority>
            <section>
              <h2 className="h-section text-foreground">Elige tu provincia</h2>
              <ul className="mt-6 grid grid-cols-1 border-t border-border sm:grid-cols-3">
                {NUEVE_PROVINCIAS.map((p) => (
                  <li key={p.href} className="border-b border-border sm:odd:border-r-0">
                    <Link
                      href={p.href}
                      className="flex min-h-[3.5rem] items-center justify-between gap-4 py-4 text-lg font-semibold text-foreground transition-colors hover:text-accent-text sm:pr-6"
                    >
                      {p.nombre}
                      <ArrowRight size={16} aria-hidden className="shrink-0 text-accent-text" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <div>
                <h2 className="h-section text-foreground">Lo que automatizamos</h2>
                <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">
                  Las empresas de Castilla y León suelen ser pequeñas o medianas, con equipos que atienden, venden y hacen
                  el papeleo a la vez, y con dificultad para contratar. Por eso empezamos por lo que más horas quita: el
                  WhatsApp y el teléfono, los pedidos y documentos que se teclean a mano y el seguimiento de quien pidió
                  precio.
                </p>
                <Link href="/servicios" className="mt-6 inline-flex items-center gap-1.5 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  Ver qué hacemos
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
              <ServiciosPantalla servicios={serviciosCyl} lang="es" />
            </section>
          </Reveal>

          <Reveal>
            <section>
              <div>
                <h2 className="h-section text-foreground">Preguntas</h2>
                <div className="mt-6">
                  <Preguntas items={FAQ} />
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </PageShell>
    </>
  );
}
