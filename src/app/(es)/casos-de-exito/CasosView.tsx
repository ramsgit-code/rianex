"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { CASOS, CON_GROWTH4U } from "@/lib/casos";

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

export function CasosView() {
  const { c, lang, localize } = useLang();
  const cs = c.casos;
  const en = lang === "en";

  const L = {
    leer: en ? "Read the full case study" : "Leer el caso completo",
    video: en ? "Watch it in a minute" : "Míralo en un minuto",
    tableTitle: en ? "The cases in one table" : "Los casos en una tabla",
    tableClient: en ? "Client" : "Cliente",
    tableSector: en ? "Sector" : "Sector",
    tableProcess: en ? "Process automated" : "Proceso automatizado",
    tableResult: en ? "Published result" : "Resultado publicado",
    tableNote: en
      ? "Only figures with a document behind them, updated 18 December 2026. Clients marked «with Growth4U» are Growth4U clients we worked on inside its team, not direct Rianex clients."
      : "Solo cifras con documento detrás, actualizado el 18 de diciembre de 2026. Los marcados «con Growth4U» son clientes de Growth4U en los que trabajamos dentro de su equipo, no clientes directos de Rianex.",
    g4uTitle: en ? "With Growth4U" : "Con Growth4U",
    g4uLead: en
      ? "Growth4U is a Rianex client. These are its clients, which we worked on inside its team."
      : "Growth4U es cliente de Rianex. Estos son clientes suyos, en los que trabajamos dentro de su equipo.",
  };

  const items = c.cases.items;
  // Primero los casos propios; después, en su bloque, los clientes de Growth4U.
  const propios = items.filter((i) => !CON_GROWTH4U.includes(i.client));
  const conG4U = items.filter((i) => CON_GROWTH4U.includes(i.client));

  return (
    <PageShell tag={cs.tag} title={cs.title} description={cs.description} wide>
      {[propios, conG4U].map((grupo, g) => (
      <div key={g} className={g === 1 ? "mt-16 sm:mt-24" : ""}>
        {g === 1 && (
          <div className="mb-8">
            <h2 className="h-section text-foreground">{L.g4uTitle}</h2>
            <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">{L.g4uLead}</p>
          </div>
        )}
      <div className="border-t border-border">
        {grupo.map((item, i) => {
          const dim = item.logo ? (LOGO_DIMENSIONS[item.logo] ?? { width: 300, height: 90 }) : null;
          const video = CASOS[item.slug]?.video;
          return (
            <article key={item.client} className="grid grid-cols-1 gap-7 border-b border-border py-10 sm:py-14 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Desde el 23-dic sin recuadro de cifra ni Reto/Solucion en la
                  lista: logo, nombre, una frase, la cifra y el fotograma. El
                  detalle esta en la ficha del caso. */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {item.logo && dim && (
                    <Image
                      src={item.logo}
                      alt={item.client}
                      width={dim.width}
                      height={dim.height}
                      sizes="160px"
                      loading={g === 0 && i === 0 ? "eager" : "lazy"}
                      className="h-6 w-auto max-w-[130px] object-contain sm:h-8 sm:max-w-[160px]"
                    />
                  )}
                  <span className="tag mb-0">{item.sector}</span>
                </div>

                <h2 className="mt-5 text-2xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-[clamp(1.75rem,3vw,2.5rem)]">
                  <Link href={localize(`/casos-de-exito/${item.slug}`)} className="hover:text-accent">
                    {item.client}
                  </Link>
                </h2>
                <p className="mt-2 leading-snug text-foreground-muted sm:text-lg">{item.tag}</p>

                <p className="mt-6 font-display text-6xl font-extrabold leading-none tabular-nums text-accent sm:text-7xl">{item.metric}</p>
                <p className="mt-2 max-w-[22rem] text-[15px] leading-snug text-foreground-muted">{item.metricLabel}</p>

                <Link
                  href={localize(`/casos-de-exito/${item.slug}`)}
                  className="mt-6 inline-flex items-center gap-1.5 text-[15px] font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                >
                  {L.leer}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>

              {/* Fotograma del video del caso, enlazado a la ficha (alli se reproduce). */}
              {video && (
                <Link
                  href={localize(`/casos-de-exito/${item.slug}`)}
                  className="group media aspect-video w-full lg:col-span-7"
                >
                  <Image
                    src={video.poster}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 700px"
                    loading={g === 0 && i === 0 ? "eager" : "lazy"}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/80 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
                    <Play size={10} aria-hidden className="fill-current" />
                    {L.video}
                  </span>
                </Link>
              )}
            </article>
          );
        })}
      </div>
      </div>
      ))}

      {/* Tabla citable de casos: cliente, proceso y resultado en una fila. */}
      <details className="mt-12 hidden sm:mt-16 sm:block [&>summary::-webkit-details-marker]:hidden">
        <summary className="inline-flex cursor-pointer list-none items-center gap-2 font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
          {L.tableTitle}
        </summary>
        <div className="mt-6 overflow-x-auto border-t border-border">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="eyebrow p-3">{L.tableClient}</th>
                <th scope="col" className="eyebrow p-3">{L.tableSector}</th>
                <th scope="col" className="eyebrow p-3">{L.tableProcess}</th>
                <th scope="col" className="eyebrow p-3">{L.tableResult}</th>
              </tr>
            </thead>
            <tbody>
              {c.cases.items.map((item) => (
                <tr key={item.client} className="border-b border-border">
                  <th scope="row" className="p-3 font-semibold text-foreground">
                    <Link href={localize(`/casos-de-exito/${item.slug}`)} className="underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text">
                      {item.client}
                    </Link>
                  </th>
                  <td className="p-3 text-foreground-muted">{item.sector}</td>
                  <td className="p-3 text-foreground-muted">{item.tag}</td>
                  <td className="p-3 font-semibold text-foreground">{item.metric} {item.metricLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-foreground-muted">{L.tableNote}</p>
      </details>

      {/* Control: lo que diferencia un caso de una demo. Sale de los casos publicados. */}
      <section className="mt-16 sm:mt-24">
        <h2 className="h-section text-foreground">{cs.control.title}</h2>
        <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">{cs.control.lead}</p>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cs.control.items.map((item) => (
            <li key={item.title} className="flex flex-col">
              <span aria-hidden className="block h-0.5 w-full bg-go" />
              <div className="flex flex-1 flex-col pt-5">
                <h3 className="h-card text-foreground">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-foreground-muted">{item.desc}</p>
                <Link
                  href={item.href}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                >
                  {item.label}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
