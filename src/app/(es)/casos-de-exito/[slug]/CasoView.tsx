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
import { ListaPlegada } from "@/components/ui/Preguntas";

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
    usedServices: "Servicios usados",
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
    tasksMore: "Ver las demás tareas",
  },
  en: {
    home: "Home",
    back: "All case studies",
    answer: "In short",
    keyFigures: "Key figures",
    usedServices: "Services used",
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
    tasksMore: "See the other tasks",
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
        // Sin este botón la ficha no tenía ninguna llamada a la consultoría
        // hasta el pie, y en móvil el del menú va escondido.
        cta={{ href: href("/diagnostico"), label: c.pageCta.button }}
        compact
      >
        <div className="flex flex-col gap-12 sm:gap-20">
          <div className="-mt-4 flex flex-wrap items-center justify-between gap-4">
            <Link
              href={href("/casos-de-exito")}
              className="inline-flex items-center gap-1.5 text-sm text-foreground-muted hover:text-foreground"
            >
              <ArrowLeft size={15} />
              {t.back}
            </Link>
            {ficha.logo && dim && (
              <Image
                src={ficha.logo}
                alt={d.client}
                width={dim.width}
                height={dim.height}
                // 32 px de alto: sin sizes se bajaba la version de 1920 px.
                sizes="170px"
                loading="eager"
                className="h-8 w-auto max-w-[170px] object-contain opacity-90"
              />
            )}
          </div>

          {/* priority: en movil es lo mas grande del primer pantallazo (LCP). */}
          <Reveal priority>
            <Answer label={t.answer}>{d.answer}</Answer>
          </Reveal>

          {/* Cifras clave y servicios arriba, antes de la historia: es lo que
              busca quien compara proveedores (modelo de venta, punto 4). Sale
              de los resultados del caso, sin datos nuevos. */}
          <Reveal>
            <section aria-label={t.keyFigures}>
              <p className="eyebrow">
                {t.keyFigures}
              </p>
              <ul className="mt-3 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:grid-cols-3 sm:gap-3 sm:border-y-0">
                {d.results.slice(0, 3).map((r) => (
                  <li key={r} className="flex gap-2 py-3 text-[15px] leading-snug text-foreground sm:border sm:border-border sm:bg-card sm:p-4 sm:text-sm">
                    <Check size={16} aria-hidden className="mt-0.5 shrink-0 text-accent-text" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              {servicios.length > 0 && (
                <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-foreground-muted">
                  <span className="font-semibold text-foreground">{t.usedServices}:</span>
                  {servicios.map((sv) => (
                    <Link
                      key={sv.slug}
                      href={href(`/servicios/${sv.slug}`)}
                      className="border border-foreground/25 px-2 py-0.5 text-foreground transition-colors hover:border-accent hover:text-accent"
                    >
                      {sv.title}
                    </Link>
                  ))}
                </p>
              )}
            </section>
          </Reveal>

          {d.video && (
            <Reveal>
              <section>
                <SectionTitle>{t.video}</SectionTitle>
                <video
                  controls
                  playsInline
                  preload="none"
                  poster={d.video.poster}
                  className="mt-5 aspect-video w-full border border-border bg-card"
                >
                  <source src={d.video.src} type="video/mp4" />
                </video>
                {t.videoNote && <p className="mt-2 text-xs text-muted">{t.videoNote}</p>}
              </section>
            </Reveal>
          )}

          <Reveal>
            <section className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <SectionTitle>{t.context.replace("{c}", d.client)}</SectionTitle>
                <div className="mt-4 flex flex-col gap-3">
                  {d.context.map((p) => (
                    <p key={p} className="leading-relaxed text-foreground-muted">{p}</p>
                  ))}
                </div>
              </div>
              <div className="flex flex-col justify-center border-l-2 border-accent pl-5 sm:border sm:border-border sm:p-8">
                <p className="eyebrow">{t.results.replace("{c}", d.client)}</p>
                <p className="mt-3 font-display text-5xl font-extrabold leading-none tabular-nums text-accent sm:mt-4 sm:text-7xl">
                  {ficha.metric}
                </p>
                <p className="mt-3 text-[15px] leading-snug text-foreground-muted">{ficha.metricLabel}</p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <SectionTitle>{t.built.replace("{c}", d.client)}</SectionTitle>
              <ol className="mt-5 grid border-y border-border max-sm:divide-y max-sm:divide-border sm:mt-6 sm:grid-cols-2 sm:gap-5 sm:border-y-0">
                {d.built.map((b, i) => (
                  <li key={b.title} className="py-4 sm:border sm:border-border sm:bg-card sm:p-6">
                    <span className="font-display text-[13px] font-bold tabular-nums tracking-[0.14em] text-accent-text">0{i + 1}</span>
                    <h3 className="mt-2 h-card text-foreground">{b.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{b.desc}</p>
                  </li>
                ))}
              </ol>
              {ficha.stack.length > 0 && (
                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 eyebrow">{t.stack}</span>
                  {ficha.stack.map((tool) => (
                    <span
                      key={tool}
                      className="border border-border px-2.5 py-1 text-[12px] text-foreground-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              )}
            </section>
          </Reveal>

          {/* Las tres primeras ya salen en «Cifras clave»: aquí solo el resto. */}
          {d.results.length > 3 && (
          <Reveal>
            <section>
              <SectionTitle>{t.results.replace("{c}", d.client)}</SectionTitle>
              <ul className="mt-5 flex flex-col gap-3">
                {d.results.slice(3).map((r) => (
                  <li key={r} className="flex items-start gap-2.5 leading-relaxed text-foreground-muted">
                    <Check size={18} className="mt-0.5 shrink-0 text-accent-text" />
                    {r}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
          )}

          {d.tasks && d.tasks.length > 0 && (
            <Reveal>
              <section>
                <SectionTitle>{t.tasks}</SectionTitle>
                <p className="measure mt-3 leading-relaxed text-foreground-muted">{t.tasksLead.replace("{c}", d.client)}</p>
                <ListaPlegada
                  className="mt-6"
                  items={d.tasks}
                  visibles={5}
                  more={`${t.tasksMore} (${d.tasks.length - 5})`}
                  render={(tk) => (
                    <li key={`${tk.date}-${tk.title}`} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-6">
                      <span className="eyebrow pt-0.5 tabular-nums">{mes(tk.date, lang)}</span>
                      <div>
                        <h3 className="font-semibold text-foreground">{tk.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{tk.desc}</p>
                      </div>
                    </li>
                  )}
                />
              </section>
            </Reveal>
          )}

          {d.quote && (
            <Reveal>
              <figure className="card">
                <Quote size={22} className="text-accent-text" />
                <blockquote className="mt-3 text-lg leading-relaxed text-foreground">
                  {d.quote.text}
                </blockquote>
                <figcaption className="mt-4 text-sm text-foreground-muted">
                  <span className="font-medium text-foreground">{d.quote.author}</span> · {d.quote.role}
                </figcaption>
              </figure>
            </Reveal>
          )}

          <Reveal>
            <section>
              <SectionTitle>{t.services}</SectionTitle>
              <ul className="mt-5 grid gap-4 md:grid-cols-3">
                {servicios.map((s) => (
                  <li key={s.slug}>
                    <Link href={href(`/servicios/${s.slug}`)} className="card group block h-full">
                      <h3 className="font-semibold text-foreground group-hover:text-accent-text">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{s.tagline}</p>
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

          {posts.length > 0 && (
            <Reveal>
              <section>
                <SectionTitle>{t.guides}</SectionTitle>
                <ul className="mt-5 grid gap-4 md:grid-cols-2">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`} className="card group block h-full">
                        <h3 className="font-semibold text-foreground group-hover:text-accent-text">
                          {p.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{p.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          <PageSources lang={lang} updated={LASTMOD.casos} />
        </div>
      </PageShell>
    </>
  );
}
