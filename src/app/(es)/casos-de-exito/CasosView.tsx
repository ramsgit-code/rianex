"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Label } from "@/components/ui/Label";

const LOGO_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/logos/hospital-capilar.png": { width: 396, height: 117 },
  "/logos/eventos-barcelona.png": { width: 435, height: 117 },
  "/logos/growth4u.png": { width: 339, height: 64 },
  "/logos/tribeca.png": { width: 800, height: 800 },
};

export function CasosView() {
  const { c, lang, localize } = useLang();
  const cs = c.casos;
  const en = lang === "en";

  const L = {
    reto: en ? "Challenge" : "Reto",
    solucion: en ? "Solution" : "Solución",
    leer: en ? "Read the full case study" : "Leer el caso completo",
    tableTitle: en ? "The cases in one table" : "Los casos en una tabla",
    tableClient: en ? "Client" : "Cliente",
    tableSector: en ? "Sector" : "Sector",
    tableProcess: en ? "Process automated" : "Proceso automatizado",
    tableResult: en ? "Published result" : "Resultado publicado",
    tableNote: en
      ? "Only figures with a document behind them, updated 16 December 2026. Hospital Capilar is a project with Growth4U, not a Rianex case of its own."
      : "Solo cifras con documento detrás, actualizado el 16 de diciembre de 2026. Hospital Capilar es un proyecto con Growth4U, no un caso propio de Rianex.",
  };

  return (
    <PageShell tag={cs.tag} title={cs.title} description={cs.description} wide>
      <div className="border-t border-border">
        {c.cases.items.map((item, i) => {
          const dim = LOGO_DIMENSIONS[item.logo] ?? { width: 300, height: 90 };
          return (
            <article key={item.client} className="grid grid-cols-1 gap-8 border-b border-border py-12 sm:py-14 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-4">
                  <Image
                    src={item.logo}
                    alt={item.client}
                    width={dim.width}
                    height={dim.height}
                    sizes="160px"
                    loading={i === 0 ? "eager" : "lazy"}
                    className="h-8 w-auto max-w-[160px] object-contain"
                  />
                  <span className="tag mb-0">{item.sector}</span>
                </div>

                <h2 className="h-section mt-6 text-foreground">
                  <Link href={localize(`/casos-de-exito/${item.slug}`)} className="hover:text-accent">
                    {item.client}
                  </Link>
                </h2>
                {/* resumen "respuesta primero": una frase con sector, proceso y resultado, citable tal cual por buscadores de IA */}
                <p className="mt-3 text-lg leading-snug text-foreground-muted">
                  {item.tag}: {item.metric} {item.metricLabel}.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <Label>{L.reto}</Label>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">{item.challenge}</p>
                  </div>
                  <div>
                    <Label>{L.solucion}</Label>
                    <p className="mt-2 text-[15px] leading-relaxed text-foreground">{item.solution}</p>
                  </div>
                </div>

                {item.stack.length > 0 && (
                  <div className="mt-6">
                    <Label>{cs.stackLabel}</Label>
                    <ul className="mt-2 flex flex-wrap gap-1.5">
                      {item.stack.map((tool) => (
                        <li key={tool} className="border border-border px-2.5 py-1 text-[13px] text-foreground-muted">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between border border-border p-7 lg:col-span-4">
                <div>
                  <span aria-hidden className="block h-0.5 w-7 bg-accent" />
                  <p className="mt-5 font-display text-6xl font-extrabold leading-none tabular-nums text-foreground sm:text-7xl">{item.metric}</p>
                  <p className="mt-3 text-[15px] leading-snug text-foreground-muted">{item.metricLabel}</p>
                </div>
                <Link href={localize(`/casos-de-exito/${item.slug}`)} className="btn-secondary mt-8 self-start">
                  {L.leer}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Tabla citable de casos: cliente, proceso y resultado en una fila. */}
      <section className="mt-16 sm:mt-24">
        <h2 className="h-section text-foreground">{L.tableTitle}</h2>
        <div className="mt-6 overflow-x-auto border border-border">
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
                <tr key={item.client} className="border-b border-border last:border-b-0">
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
      </section>

      {/* Control: lo que diferencia un caso de una demo. Sale de los casos publicados. */}
      <section className="mt-16 sm:mt-24">
        <h2 className="h-section text-foreground">{cs.control.title}</h2>
        <p className="measure mt-4 text-lg leading-relaxed text-foreground-muted">{cs.control.lead}</p>
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {cs.control.items.map((item) => (
            <li key={item.title} className="flex flex-col border border-border bg-card">
              <span aria-hidden className="block h-0.5 w-full bg-go" />
              <div className="flex flex-1 flex-col p-6">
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
