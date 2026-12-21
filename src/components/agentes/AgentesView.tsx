import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Play } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { AGENTES_PATH, PRODUCTOS_POR_IDIOMA } from "@/lib/agentes";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { localizePath, type Lang } from "@/lib/i18n";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/seo";

// Agentes de IA de Rianex como productos con nombre (21-dic-2026, idea de
// Ramiro): Rianex Growth, Ops, Care, Industry, Resto y Legal. Arriba, las
// tarjetas; al pinchar, la sección del producto con los servicios ya
// publicados que lo componen. Vista común a los dos idiomas: el texto sale
// de src/lib/agentes.ts y los hrefs (guardados en ES) se localizan aquí.

// Vídeo de cada producto: el del servicio que mejor lo enseña, de los que ya
// están publicados en /servicios (Remotion, voz en castellano). Growth no
// tiene vídeo de outbound, así que lleva el del embudo de captación.
const PRODUCTO_VIDEO: Record<string, keyof typeof SERVICIO_VIDEO> = {
  growth: "outbound-b2b",
  ops: "automatizacion-procesos-ia",
  care: "agente-ia-whatsapp",
  industry: "ia-selectiva",
  resto: "control-con-camaras-ia",
  legal: "implementacion-crm-gohighlevel",
};

export const AGENTES_COPY = {
  es: {
    seoTitle: "Agentes de IA para empresas",
    metaDescription:
      "Los agentes de IA de Rianex, por el trabajo que dejan hecho: vender, operar, atender, planta, sala y legal. Qué consigue cada uno y qué servicios lleva dentro.",
    tag: "Agentes de IA",
    h1: "Agentes de IA que te dejan el trabajo hecho",
    lead: "Lo que compras no es el agente: es el trabajo hecho. Aquí está cada uno por lo que consigue —vender, atender, operar— y, dentro, los servicios que lo componen, ya funcionando en clientes. Pincha uno y mira qué lleva dentro.",
    cta: "Pide el mapa de tu proceso",
    verDentro: "Ver qué lleva dentro",
    loHace: "Lo hace",
    verServicio: "Ver el servicio",
    leerCaso: "Leer el caso",
    video: "Míralo en un minuto",
    videoDemo: "Demo con una llamada recreada en una clínica ficticia.",
    cierre: {
      antes: "Los agentes son una de nuestras dos líneas: la otra es la automatización de procesos, que conecta lo que ya usas sin poner una IA donde no hace falta. En la consultoría gratuita te decimos cuál de las dos te toca primero. Todos los precios están en",
      ofertas: "ofertas",
      medio: "y los 18 servicios, en",
      servicios: "servicios",
    },
  },
  en: {
    seoTitle: "AI Agents for Businesses",
    metaDescription:
      "Rianex's AI agents, by the work they get done: selling, operations, patient care, plant, hospitality and legal. What each achieves and what is inside.",
    tag: "AI agents",
    h1: "AI agents that get the work done",
    lead: "What you buy is not the agent: it is the work done. Here is each one by what it achieves — selling, answering customers, operations — with the services that make it up, already running at clients. Click one and see what is inside.",
    cta: "Get your free process map",
    verDentro: "See what is inside",
    loHace: "Done by",
    verServicio: "See the service",
    leerCaso: "Read the case study",
    video: "Watch it in a minute",
    videoDemo: "Demo with a recreated call at a fictional clinic. Narrated in Spanish.",
    cierre: {
      antes: "Agents are one of our two lines: the other is process automation, which connects what you already use without putting AI where it is not needed. In the free consultation we tell you which of the two comes first for you. All prices are in",
      ofertas: "offers",
      medio: "and the 18 services, in",
      servicios: "services",
    },
  },
} as const;

export function AgentesView({ lang }: { lang: Lang }) {
  const t = AGENTES_COPY[lang];
  const productos = PRODUCTOS_POR_IDIOMA[lang];
  const href = (p: string) => localizePath(p, lang);
  const url = `${SITE_URL}${href(AGENTES_PATH)}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "@id": `${url}#productos`,
      name: t.seoTitle,
      inLanguage: lang === "es" ? "es-ES" : "en",
      itemListElement: productos.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: p.nombre,
          serviceType: lang === "es" ? "Agente de IA" : "AI agent",
          description: p.resumen,
          url: `${url}#${p.slug}`,
          provider: { "@id": ORGANIZATION_ID },
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: lang === "es" ? "Inicio" : "Home", item: `${SITE_URL}${href("/")}` },
        { "@type": "ListItem", position: 2, name: t.h1, item: url },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <PageShell
        tag={t.tag}
        title={t.h1}
        description={t.lead}
        wide
        cta={{ href: href("/diagnostico"), label: t.cta }}
      >
        <div className="flex flex-col gap-14 sm:gap-20">
          {/* Las tarjetas: una por producto, enlazan a su sección. */}
          <Reveal priority>
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
              {productos.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`#${p.slug}`}
                    className="group flex h-full flex-col border border-border bg-card transition-colors hover:border-accent"
                  >
                    {SERVICIO_VIDEO[PRODUCTO_VIDEO[p.slug]] && (
                      <span className="relative block aspect-video w-full overflow-hidden border-b border-border">
                        <Image
                          src={SERVICIO_VIDEO[PRODUCTO_VIDEO[p.slug]].poster}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          loading="lazy"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                          <Play size={10} aria-hidden className="fill-current" />
                          {t.video}
                        </span>
                      </span>
                    )}
                    <span className="flex flex-1 flex-col p-6">
                    <span className="eyebrow">{p.para}</span>
                    {/* El resultado manda; el nombre del producto es «quién lo hace». */}
                    <span className="mt-3 text-xl font-bold leading-snug tracking-[-0.02em] text-foreground">
                      {p.tagline}
                    </span>
                    <span className="mt-2 text-sm font-semibold text-foreground-muted">
                      {t.loHace} {p.nombre}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent-text">
                      {t.verDentro}
                      <ArrowRight size={15} aria-hidden />
                    </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Una sección por producto, con sus piezas enlazadas a /servicios. */}
          {productos.map((p) => (
            <Reveal key={p.slug}>
              <section id={p.slug} aria-label={p.nombre} className="scroll-mt-24 border-t border-border pt-10 sm:pt-12">
                <p className="eyebrow">{p.nombre} · {p.para}</p>
                <h2 className="mt-3 h-section text-foreground">{p.tagline}</h2>
                <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                  <p className="measure text-lg leading-relaxed text-foreground-muted lg:col-span-7">{p.resumen}</p>
                  {(() => {
                    const v = SERVICIO_VIDEO[PRODUCTO_VIDEO[p.slug]];
                    if (!v) return null;
                    const nota = v.note?.[lang] ?? (v.demo ? t.videoDemo : "");
                    return (
                      <figure className="lg:col-span-5">
                        {/* preload=none: solo carga el fotograma hasta que se pulsa. */}
                        <video controls playsInline preload="none" poster={v.poster} className="aspect-video w-full border border-border bg-card">
                          <source src={v.src} type="video/mp4" />
                        </video>
                        {nota && <figcaption className="mt-2 text-xs text-muted">{nota}</figcaption>}
                      </figure>
                    );
                  })()}
                </div>

                <ul className="mt-7 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:grid-cols-2 sm:gap-5 sm:border-y-0">
                  {p.piezas.map((pieza) => (
                    <li key={pieza.href} className="py-4 sm:border sm:border-border sm:bg-card sm:p-5">
                      <h3 className="font-semibold text-foreground">{pieza.nombre}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{pieza.texto}</p>
                      <Link
                        href={href(pieza.href)}
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                      >
                        {t.verServicio}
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
                      <Link href={href(p.caso.href)} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                        {t.leerCaso}
                      </Link>
                    </span>
                  </p>
                )}
              </section>
            </Reveal>
          ))}

          <section className="border-t border-border pt-8">
            <p className="measure text-[15px] leading-relaxed text-foreground-muted">
              {t.cierre.antes}{" "}
              <Link href={href("/ofertas")} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                {t.cierre.ofertas}
              </Link>{" "}
              {t.cierre.medio}{" "}
              <Link href={href("/servicios")} className="font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                {t.cierre.servicios}
              </Link>
              .
            </p>
          </section>
        </div>
      </PageShell>
    </>
  );
}
