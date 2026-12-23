import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Quote } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { content } from "@/lib/content";
import { localizePath, type Lang } from "@/lib/i18n";
import { CASOS_PUBLICADOS, getCaso } from "@/lib/casos";
import { getSector } from "@/lib/sectores";
import { getPost } from "@/lib/blog";
import { RAMIRO, SITE_URL } from "@/lib/seo";
import { LASTMOD } from "@/lib/lastmod";
import { PageSources } from "@/components/PageSources";
import { Answer } from "@/components/ui/Answer";
import { ListaDetalle, MasDetalle, Plegado } from "@/components/ui/Plegado";
import { RotuloCaso } from "@/components/ui/Fotograma";

// Pagina de un caso de exito. Componente de servidor: la historia completa
// (contexto, que se monto, resultado y cita del cliente) tiene que estar en el
// HTML, que es lo que un asistente de IA cita como ejemplo.

const LOGO_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/logos/hospital-capilar.png": { width: 396, height: 117 },
  "/logos/eventos-barcelona.png": { width: 435, height: 117 },
  "/logos/growth4u.png": { width: 339, height: 64 },
  "/logos/tribeca.png": { width: 800, height: 800 },
  "/logos/monzo.png": { width: 690, height: 120 },
  "/logos/kintai.png": { width: 554, height: 134 },
  "/logos/teros.png": { width: 465, height: 124 },
  "/logos/hulahoop.png": { width: 333, height: 71 },
  "/logos/dozen.png": { width: 438, height: 120 },
};

const LABELS = {
  es: {
    home: "Inicio",
    back: "Todos los casos",
    answer: "En resumen",
    keyFigures: "Cifras clave",
    context: "¿Qué problema tenía {c}?",
    built: "¿Qué montó Rianex para {c}?",
    results: "¿Qué cambió en {c}?",
    stack: "Stack",
    services: "Servicios de este caso",
    sector: "La solución para el sector",
    guides: "Guías relacionadas",
    video: "El caso en vídeo",
    videoNote: "",
    tasks: "Tarea a tarea",
    tasksLead: "Lo que hicimos con {c}, en orden, sacado de nuestras sesiones de trabajo con Claude.",
    moreDetail: "Más detalle",
    moreResults: "Más resultados",
  },
  en: {
    home: "Home",
    back: "All case studies",
    answer: "In short",
    keyFigures: "Key figures",
    context: "What problem did {c} have?",
    built: "What did Rianex build for {c}?",
    results: "What changed at {c}?",
    stack: "Stack",
    services: "Services in this case",
    sector: "The solution for this sector",
    guides: "Related guides",
    video: "The case on video",
    videoNote: "Narrated in Spanish.",
    tasks: "Task by task",
    tasksLead: "What we did with {c}, in order, taken from our working sessions with Claude.",
    moreDetail: "More detail",
    moreResults: "More results",
  },
} as const;

const MESES = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
} as const;

/** «2026-11» → «nov 2026» / «Nov 2026». */
function mes(date: string, lang: Lang) {
  const [y, m] = date.split("-");
  return `${MESES[lang][Number(m) - 1]} ${y}`;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-section text-foreground">
      {children}
    </h2>
  );
}

export function CasoView({ slug, lang }: { slug: string; lang: Lang }) {
  const c = content[lang];
  const t = LABELS[lang];
  const d = getCaso(slug, lang)!;
  const ficha = c.cases.items.find((i) => i.client === d.client)!;
  const href = (path: string) => localizePath(path, lang);
  const pageUrl = `${SITE_URL}${href(`/casos-de-exito/${slug}`)}`;
  const dim = ficha.logo ? (LOGO_DIMENSIONS[ficha.logo] ?? { width: 300, height: 90 }) : null;

  const servicios = d.services
    .map((s) => c.servicios.items.find((i) => i.slug === s))
    .filter((s) => s !== undefined);
  const sector = d.sector ? getSector(d.sector, lang) : null;
  const posts = d.posts.map((s) => getPost(s, lang) ?? getPost(s)).filter((p) => p !== null);

  // Cifras clave: hasta tres resultados, sin el que repite la cifra grande
  // (ese y los que no caben van plegados en «Más resultados»).
  const sinRepetida = d.results.filter((_, i) => i !== d.metricResult);
  const cifrasClave = sinRepetida.slice(0, 3);
  const masResultados = d.results.filter((r) => !cifrasClave.includes(r));

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: d.h1,
      description: d.answer,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      ...(ficha.logo ? { image: `${SITE_URL}${ficha.logo}` } : {}),
      datePublished: CASOS_PUBLICADOS,
      dateModified: LASTMOD.casos,
      inLanguage: lang === "es" ? "es-ES" : "en",
      author: { "@type": "Person", name: RAMIRO.name, url: `${SITE_URL}/sobre-mi`, sameAs: [RAMIRO.linkedin] },
      publisher: { "@type": "Organization", name: "Rianex", url: SITE_URL },
      about: { "@type": "Organization", name: d.client },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${href("/")}` },
        { "@type": "ListItem", position: 2, name: c.casos.tag, item: `${SITE_URL}${href("/casos-de-exito")}` },
        { "@type": "ListItem", position: 3, name: d.client, item: pageUrl },
      ],
    },
  ];
  if (d.video) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: d.h1,
      description: d.answer,
      thumbnailUrl: `${SITE_URL}${d.video.poster}`,
      contentUrl: `${SITE_URL}${d.video.src}`,
      uploadDate: d.video.uploadDate,
      duration: d.video.duration,
      inLanguage: "es-ES",
    });
  }

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={`${c.casos.tag} · ${ficha.sector}`} title={d.h1}
        // Qué es esta página, antes del titular: un caso real, con el logo del cliente.
        kicker={
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            {ficha.logo && dim && (
              <Image
                src={ficha.logo}
                alt={d.client}
                width={dim.width}
                height={dim.height}
                // 36 px de alto: sin sizes se bajaba la version de 1920 px.
                sizes="190px"
                loading="eager"
                className="h-9 w-auto max-w-[190px] object-contain"
              />
            )}
            <RotuloCaso lang={lang}>{ficha.sector}</RotuloCaso>
          </div>
        }
        // Sin este botón la ficha no tenía ninguna llamada a la consultoría
        // hasta el pie, y en móvil el del menú va escondido.
        cta={{ href: href("/diagnostico"), label: c.pageCta.button }}
        compact
      >
        <div className="flex flex-col gap-12 sm:gap-20">
          <Link
            href={href("/casos-de-exito")}
            className="-mt-4 inline-flex items-center gap-1.5 self-start text-sm text-foreground-muted hover:text-foreground"
          >
            <ArrowLeft size={15} />
            {t.back}
          </Link>

          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <Answer label={t.answer} more={lang === "en" ? "Read more" : "Leer más"}>{d.answer}</Answer>
          </Reveal>

          {/* Lo primero, el resultado: la cifra grande y las tres cifras clave
              a un lado, el vídeo al otro. Es lo que busca quien compara
              proveedores (modelo de venta, punto 4). */}
          <Reveal>
            <section aria-label={t.keyFigures} className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className={d.video ? "lg:col-span-5" : "lg:col-span-12"}>
                <h2 className="eyebrow">{t.results.replace("{c}", d.client)}</h2>
                <p className="mt-3 font-display text-6xl font-extrabold leading-none tabular-nums text-accent sm:mt-4 sm:text-7xl">
                  {ficha.metric}
                </p>
                <p className="mt-3 max-w-[30ch] text-[15px] leading-snug text-foreground-muted">{ficha.metricLabel}</p>
                <ul className="mt-6 border-t border-border">
                  {cifrasClave.map((r) => (
                    <li key={r} className="flex gap-2 border-b border-border py-3 text-[15px] leading-snug text-foreground">
                      <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent-text" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {d.video && (
                <div className="lg:col-span-7">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={d.video.poster}
                    aria-label={t.video}
                    className="aspect-video w-full rounded-lg bg-card"
                  >
                    <source src={d.video.src} type="video/mp4" />
                  </video>
                  {t.videoNote && <p className="mt-2 text-xs text-muted">{t.videoNote}</p>}
                </div>
              )}
            </section>
          </Reveal>

          {/* Qué se montó: solo los títulos; cada explicación se abre al pulsar. */}
          <Reveal>
            <section>
              <SectionTitle>{t.built.replace("{c}", d.client)}</SectionTitle>
              <div className="mt-5 sm:mt-6">
                <ListaDetalle items={d.built} />
              </div>
              {ficha.stack.length > 0 && (
                <p className="mt-4 text-[13px] leading-relaxed text-foreground-muted">
                  <span className="mr-2 eyebrow">{t.stack}</span>
                  {ficha.stack.join(" · ")}
                </p>
              )}
            </section>
          </Reveal>

          {d.quote && (
            <Reveal>
              <figure className="border-l-2 border-accent pl-5 sm:pl-8">
                <Quote size={22} aria-hidden className="text-accent-text" />
                <blockquote className="measure mt-3 text-lg leading-relaxed text-foreground sm:text-xl">
                  {d.quote.text}
                </blockquote>
                <figcaption className="mt-4 text-sm text-foreground-muted">
                  <span className="font-medium text-foreground">{d.quote.author}</span> · {d.quote.role}
                </figcaption>
              </figure>
            </Reveal>
          )}

          {/* Lo demás, plegado: sigue en el HTML, pero la ficha no lo enseña todo a la vez. */}
          <Reveal>
            <MasDetalle label={t.moreDetail}>
              <Plegado title={t.context.replace("{c}", d.client)}>
                <div className="flex flex-col gap-3">
                  {d.context.map((p) => (
                    <p key={p} className="measure leading-relaxed text-foreground-muted">{p}</p>
                  ))}
                </div>
              </Plegado>

              {/* Las cifras clave ya salen arriba: aquí el resto, con el que repite la cifra grande. */}
              {masResultados.length > 0 && (
                <Plegado title={t.moreResults}>
                  <ul className="flex flex-col gap-3">
                    {masResultados.map((r) => (
                      <li key={r} className="flex items-start gap-2.5 leading-relaxed text-foreground-muted">
                        <Check size={18} className="mt-0.5 shrink-0 text-accent-text" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}

              {d.tasks && d.tasks.length > 0 && (
                <Plegado title={`${t.tasks} (${d.tasks.length})`}>
                  <p className="measure text-sm leading-relaxed text-foreground-muted">{t.tasksLead.replace("{c}", d.client)}</p>
                  <ul className="mt-4 flex flex-col divide-y divide-border">
                    {d.tasks.map((tk) => (
                      <li key={`${tk.date}-${tk.title}`} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                        <span className="eyebrow pt-0.5 tabular-nums">{mes(tk.date, lang)}</span>
                        <div>
                          <h3 className="font-semibold text-foreground">{tk.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{tk.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}

              {posts.length > 0 && (
                <Plegado title={t.guides}>
                  <ul className="flex flex-col divide-y divide-border">
                    {posts.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`}
                          className="group flex items-start justify-between gap-4 py-3 font-semibold text-foreground hover:text-accent-text"
                        >
                          <h3>{p.title}</h3>
                          <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Plegado>
              )}
            </MasDetalle>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.services}</SectionTitle>
              <ul className="mt-5 grid gap-x-10 border-t border-border md:grid-cols-2">
                {servicios.map((s) => (
                  <li key={s.slug} className="border-b border-border">
                    <Link href={href(`/servicios/${s.slug}`)} className="group flex h-full items-start justify-between gap-4 py-4">
                      <div>
                        <h3 className="font-semibold text-foreground group-hover:text-accent-text">{s.title}</h3>
                        <p className="mt-0.5 text-sm leading-relaxed text-foreground-muted">{s.tagline}</p>
                      </div>
                      <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                    </Link>
                  </li>
                ))}
              </ul>
              {sector && d.sector && (
                <Link
                  href={href(`/soluciones/${d.sector}`)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                >
                  {t.sector}: {sector.h1}
                  <ArrowRight size={15} />
                </Link>
              )}
            </section>
          </Reveal>

          <PageSources lang={lang} updated={LASTMOD.casos} />
        </div>
      </PageShell>
    </>
  );
}
