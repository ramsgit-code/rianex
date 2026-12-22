import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { Preguntas } from "@/components/ui/Preguntas";
import { ORGANIZATION_ID, SITE_URL, withBrand } from "@/lib/seo";
import { CYL_PATH, NUEVE_PROVINCIAS, PROVINCIA_PATH, type Provincia } from "@/lib/provincias";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";

// Página local de una provincia de Castilla y León. Componente de servidor:
// todo el texto va en el HTML. Lo propio de cada provincia sale de
// src/lib/provincias.ts; aquí solo lo común (cómo trabajamos, qué ya
// funciona, ayudas y las otras provincias).

/** Metadata de una página solo en castellano: sin hreflang hacia /en. */
export function metadataLocal(path: string, seoTitle: string, description: string): Metadata {
  const title = withBrand(seoTitle);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: { "es-ES": path, "x-default": path } },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url: `${SITE_URL}${path}`,
      siteName: "Rianex",
      title,
      description,
      images: [{ url: "/og/general/es", width: 1200, height: 630, alt: "Rianex" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og/general/es"] },
  };
}

const PASOS = [
  {
    n: "01",
    nombre: "Consultoría gratuita",
    texto: "30 minutos por videollamada. Vemos un proceso y te quedas por escrito qué automatizar primero y cuánto costaría.",
  },
  {
    n: "02",
    nombre: "Implantación",
    texto: "Precio cerrado antes de empezar, sobre las herramientas que ya usas. El primer sistema suele estar en marcha en unas cuatro semanas.",
  },
  {
    n: "03",
    nombre: "Operación mensual",
    texto: "Lo operamos nosotros: vigilamos lo que hace, corregimos fallos y cada mes te enseñamos el resultado.",
  },
];

const PRUEBAS = [
  { cifra: "8 min", texto: "de la llamada a la propuesta enviada; antes, de 1 a 3 días", cliente: "Eventos Barcelona", href: "/casos-de-exito/eventos-barcelona" },
  { cifra: "×3", texto: "contactos con móvil en un día, del 9 % al 26 %", cliente: "Kintai, con Growth4U", href: "/casos-de-exito/kintai" },
  { cifra: "24/7", texto: "respuesta por WhatsApp y cita en la agenda", cliente: "Hospital Capilar, con Growth4U", href: "/casos-de-exito/hospital-capilar" },
];

export function ProvinciaView({ p }: { p: Provincia }) {
  const path = PROVINCIA_PATH(p.slug);
  const url = `${SITE_URL}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#servicio`,
      name: p.h1,
      serviceType: "Automatización con IA",
      description: p.metaDescription,
      url,
      inLanguage: "es-ES",
      provider: { "@id": ORGANIZATION_ID },
      areaServed: { "@type": "AdministrativeArea", name: `Provincia de ${p.nombre}`, containedInPlace: { "@type": "AdministrativeArea", name: "Castilla y León" } },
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
        { "@type": "ListItem", position: 2, name: "Castilla y León", item: `${SITE_URL}${CYL_PATH}` },
        { "@type": "ListItem", position: 3, name: p.nombre, item: url },
      ],
    },
  ];
  const otras = NUEVE_PROVINCIAS.filter((x) => x.href !== path);

  return (
    <>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <PageShell tag={`Castilla y León · ${p.nombre}`} title={p.h1} compact cta={{ href: "/diagnostico", label: "Pide el mapa de tu proceso" }}>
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

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{p.ejemplosTitulo}</h2>
              <ol className="mt-6 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:mt-8 sm:grid-cols-3 sm:gap-5 sm:border-y-0">
                {p.ejemplos.map((e, i) => {
                  const video = SERVICIO_VIDEO[e.href.replace("/servicios/", "")];
                  return (
                  <li key={e.titulo} className="flex flex-col py-5 sm:border sm:border-border sm:bg-card sm:p-6">
                    <span className="font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">0{i + 1}</span>
                    <h3 className="mt-2 h-card text-foreground">{e.titulo}</h3>
                    {/* Fotograma del video de la ficha, como en /servicios. */}
                    {video && (
                      <Link href={e.href} className="group relative mt-4 block aspect-video w-full overflow-hidden border border-border">
                        <Image
                          src={video.poster}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, 33vw"
                          loading="lazy"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                          <Play size={10} aria-hidden className="fill-current" />
                          Míralo en un minuto
                        </span>
                      </Link>
                    )}
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{e.texto}</p>
                    <Link
                      href={e.href}
                      className="mt-auto inline-flex items-center gap-1.5 self-start pt-4 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                    >
                      {e.enlace}
                      <ArrowRight size={15} aria-hidden />
                    </Link>
                  </li>
                  );
                })}
              </ol>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">Cómo trabajamos con empresas de {p.nombre}</h2>
              <ol className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-3 lg:gap-10">
                {PASOS.map((s, i) => (
                  <li key={s.n} className={`border-t-2 pt-5 ${i === 0 ? "border-accent" : "border-border"}`}>
                    <span className="font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">{s.n}</span>
                    <h3 className="mt-3 text-xl font-bold text-foreground">{s.nombre}</h3>
                    <p className="mt-2 leading-relaxed text-foreground-muted">{s.texto}</p>
                  </li>
                ))}
              </ol>
              <p className="measure mt-8 text-[15px] leading-relaxed text-foreground-muted">
                Rianex está en Ávila y trabaja en toda Castilla y León. Si tu empresa cumple los requisitos, la Junta tiene
                ayudas de digitalización a través del ICE: te contamos cuáles en la{" "}
                <Link href="/ayuda-digitalizacion-castilla-y-leon" className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  página de la ayuda
                </Link>
                .
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">Lo que ya funciona en otras empresas</h2>
              <ul className="mt-6 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:mt-8 sm:grid-cols-3 sm:gap-5 sm:border-y-0">
                {PRUEBAS.map((x) => (
                  <li key={x.cliente} className="py-5 sm:border sm:border-border sm:p-6">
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

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">Preguntas de empresas de {p.nombre}</h2>
              <div className="mt-6">
                <Preguntas items={p.faq} />
              </div>
            </section>
          </Reveal>

          <nav aria-label="Otras provincias" className="border-t border-border pt-8">
            <p className="eyebrow">Automatización con IA en Castilla y León</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
              {otras.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="text-foreground-muted underline decoration-border underline-offset-4 hover:text-foreground">
                    {o.nombre}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={CYL_PATH} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                  Toda Castilla y León
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </PageShell>
    </>
  );
}
