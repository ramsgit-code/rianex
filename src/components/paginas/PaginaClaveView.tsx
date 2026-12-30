import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Preguntas } from "@/components/ui/Preguntas";
import { ListaDetalle } from "@/components/ui/Plegado";
import { ServiciosPantalla } from "@/components/ui/ServiciosPantalla";
import { VideoProducto } from "@/components/ui/VideoProducto";
import { content } from "@/lib/content";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";
import type { PaginaClave } from "@/lib/paginas-clave";

// Páginas de búsquedas de compra (src/lib/paginas-clave.ts). Componente de
// servidor: todo el texto va en el HTML, también lo plegado.
export function PaginaClaveView({ p }: { p: PaginaClave }) {
  const url = `${SITE_URL}/${p.slug}`;
  const servicios = p.servicios.slugs
    .map((slug) => content.es.servicios.items.find((i) => i.slug === slug))
    .filter((s) => s !== undefined);
  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#servicio`,
      name: p.nombre,
      serviceType: p.serviceType,
      description: p.metaDescription,
      url,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "Country", name: "España" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "es-ES",
      mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: p.nombre, item: url },
      ],
    },
  ];
  if (p.media) {
    const v = p.media.video;
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: p.nombre,
      description: v.nota,
      thumbnailUrl: `${SITE_URL}${v.poster}`,
      contentUrl: `${SITE_URL}${v.src}`,
      uploadDate: v.uploadDate,
      duration: v.duration,
      inLanguage: "es-ES",
    });
  }

  return (
    <>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <PageShell tag={p.nombre} title={p.h1} compact cta={{ href: "/diagnostico", label: p.cta ?? "Pide el mapa de tu proceso" }}>
        <div className="flex flex-col gap-14 sm:gap-20">
          <Reveal priority>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-10">
              {p.lead.map((t) => (
                <p key={t.slice(0, 30)} className="measure text-pretty text-lg leading-relaxed text-foreground-muted">
                  {t}
                </p>
              ))}
            </div>
          </Reveal>

          {p.media && (
            <Reveal>
              <section className={p.media.panel ? "grid gap-10 lg:grid-cols-2 lg:items-start" : "max-w-3xl"}>
                <div>
                  <h2 className="h-sub text-foreground">Míralo en un minuto y medio</h2>
                  <VideoProducto
                    src={p.media.video.src}
                    ui={p.media.video.ui}
                    poster={p.media.video.poster}
                    duration={p.media.video.duration}
                    title={p.nombre}
                    lang="es"
                  />
                  <p className="mt-2 text-xs text-muted">{p.media.video.nota}</p>
                </div>
                {p.media.panel && (
                  <div>
                    <h2 className="h-sub text-foreground">{p.media.panel.title}</h2>
                    <Image
                      src={p.media.panel.src}
                      alt={p.media.panel.alt}
                      width={1600}
                      height={900}
                      sizes="(min-width: 1024px) 560px, 100vw"
                      className="mt-3 w-full rounded-lg"
                    />
                    <p className="mt-2 text-xs text-muted">{p.media.panel.nota}</p>
                    <p className="measure mt-4 leading-relaxed text-foreground-muted">{p.media.panel.texto}</p>
                  </div>
                )}
              </section>
            </Reveal>
          )}

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.trabajos.title}</h2>
              <div className="mt-6 sm:mt-8">
                <ListaDetalle items={p.trabajos.items} />
              </div>
            </section>
          </Reveal>

          {p.proceso && (
            <Reveal>
              <section>
                <h2 className="h-section text-foreground">{p.proceso.title}</h2>
                <div className="mt-6 sm:mt-8">
                  <ListaDetalle items={p.proceso.items} />
                </div>
              </section>
            </Reveal>
          )}

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.tabla.title}</h2>
              <p className="measure mt-4 leading-relaxed text-foreground-muted">{p.tabla.intro}</p>
              <div className="mt-6 overflow-x-auto" tabIndex={0} role="region" aria-label={p.tabla.title}>
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      {p.tabla.cabecera.map((c, i) =>
                        c ? (
                          <th key={i} scope="col" className="py-3 pr-6 align-bottom font-bold text-foreground">{c}</th>
                        ) : (
                          <td key={i} className="py-3 pr-6" />
                        )
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {p.tabla.filas.map(([primera, ...resto]) => (
                      <tr key={primera} className="border-b border-border align-top">
                        <th scope="row" className="py-4 pr-6 font-semibold text-foreground">{primera}</th>
                        {resto.map((c, i) => (
                          <td key={i} className="py-4 pr-6 leading-relaxed text-foreground-muted">{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {p.tabla.nota && <p className="measure mt-4 text-[15px] leading-relaxed text-foreground-muted">{p.tabla.nota}</p>}
            </section>
          </Reveal>

          {p.pruebas.length > 0 && (
          <Reveal>
            <section>
              <h2 className="h-section text-foreground">Lo que ya funciona</h2>
              <ul className="mt-6 grid gap-y-2 sm:mt-8 sm:grid-cols-3 sm:gap-x-8">
                {p.pruebas.map((x) => (
                  <li key={x.cifra} className="border-t border-border py-5">
                    <p className="font-display text-5xl font-extrabold leading-none tabular-nums text-accent">{x.cifra}</p>
                    <p className="mt-3 text-[15px] leading-snug text-foreground-muted">{x.texto}</p>
                    <Link href={x.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent-text">
                      {x.cliente}
                      <ArrowRight size={14} aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          )}

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.servicios.title}</h2>
              <ServiciosPantalla servicios={servicios} lang="es" />
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.criterio.title}</h2>
              <div className="mt-6 sm:mt-8">
                <ListaDetalle items={p.criterio.items} />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.precio.title}</h2>
              <p className="measure mt-4 text-pretty text-lg leading-relaxed text-foreground-muted">{p.precio.texto}</p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">Preguntas frecuentes</h2>
              <div className="mt-6">
                <Preguntas items={p.faq} visibles={4} />
              </div>
            </section>
          </Reveal>

          <nav aria-label="Páginas relacionadas" className="border-t border-border pt-8">
            <p className="eyebrow">Sigue leyendo</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {p.enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="text-foreground-muted underline decoration-border underline-offset-4 hover:text-foreground">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </PageShell>
    </>
  );
}
