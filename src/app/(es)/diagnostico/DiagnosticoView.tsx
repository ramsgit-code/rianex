"use client";

import { Check } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { DiagnosticForm } from "@/components/DiagnosticForm";
import { Preguntas } from "@/components/ui/Preguntas";

export function DiagnosticoView() {
  const { c } = useLang();
  const d = c.diagnostico;

  return (
    <PageShell tag={d.tag} title={d.title} description={d.description} wide>
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
        <ul className="flex flex-col gap-4">
          {d.bullets.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-sm text-foreground-muted"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-accent text-ink">
                <Check size={12} />
              </span>
              {item}
            </li>
          ))}
        </ul>
        <div className="card lg:sticky lg:top-24">
          <DiagnosticForm />
        </div>
      </div>

      {/* Garantias junto al formulario: las respuestas que mas frenan la reserva
          (codigo propio, salida y el equipo) reunidas antes de los pasos y la FAQ. */}
      <section className="mt-20">
        <h2 className="h-section text-foreground">{d.garantias.title}</h2>
        <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {d.garantias.items.map((item) => (
            <li key={item.title} className="card">
              <span aria-hidden className="block h-0.5 w-7 bg-go" />
              <h3 className="mt-4 h-item text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{item.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Que incluye la cuota mensual, al lado de la pregunta de precio. */}
      <section className="mt-16">
        <h2 className="h-section text-foreground">{d.cuota.title}</h2>
        <p className="mt-4 max-w-[60ch] text-foreground-muted">{d.cuota.lead}</p>
        <ul className="mt-6 flex flex-col divide-y divide-border border-y border-border">
          {d.cuota.items.map((item) => (
            <li key={item} className="flex items-start gap-3 py-4 text-foreground-muted">
              <Check size={16} className="mt-1 shrink-0 text-accent-text" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Que pasa en la consultoria y preguntas frecuentes. Antes la pagina
          solo tenia las cuatro lineas de arriba y el formulario (83 palabras). */}
      <section className="mt-16">
        <h2 className="h-section text-foreground">
          {d.howTitle}
        </h2>
        <ol className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {d.how.map((step, i) => (
            <li key={step.title} className="card">
              <span className="font-display text-sm font-bold text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 className="h-section text-foreground">
          {d.faqTitle}
        </h2>
        <div className="mt-6">
          <Preguntas items={d.faq} />
        </div>
      </section>
    </PageShell>
  );
}
