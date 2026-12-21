"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Lang } from "@/lib/i18n";

// Calculadora de ROI / ahorro de automatizar un proceso (operativo o
// comercial). Cuenta en el navegador, sin registro. Supuestos prudentes a
// proposito: el porcentaje automatizable lo pone el visitante y el resultado
// es valor del tiempo liberado, no ahorro en caja garantizado. La revision
// humana sigue contando: por eso el maximo es 80%, no 100%.

const inputClass =
  "field";

const T = {
  es: {
    processTitle: "1 · El proceso que se repite",
    people: "Personas que lo hacen",
    hoursWeek: "Horas a la semana por persona en esa tarea",
    hourly: "Coste por hora de quien la hace (€)",
    hourlyHelp: "Su coste real para la empresa, no el sueldo bruto dividido entre horas.",
    automatable: "% del proceso que se podría automatizar",
    automatableHelp: "Prudente: casi ningún proceso se automatiza entero. La revisión humana sigue contando.",
    costTitle: "2 · Lo que costaría automatizarlo",
    setup: "Implantación (€, sin IVA)",
    setupHelp: "Referencia publicada en Rianex: ofertas cerradas desde 1.500 € y proyectos completos de 5.000 a 25.000 €.",
    monthly: "Cuota mensual de mantenimiento y consumo (€)",
    resultTitle: "Tu resultado al año",
    hoursYear: "horas al año en esa tarea hoy",
    hoursFreed: "horas liberadas al año si se automatiza ese %",
    valueYear: "valor del tiempo liberado al año",
    netYear: "neto el primer año (valor menos implantación y cuota)",
    costTotal3y: "coste total a tres años (implantación y 36 cuotas)",
    net3y: "neto a tres años (si el ahorro se mantiene)",
    payback: "meses para recuperar la implantación",
    roi: "retorno el primer año sobre lo invertido",
    never: "con estos números no se recupera: ese proceso no es el primero a automatizar",
    ctaTitle: "¿Lo calculamos con tu proceso real?",
    ctaText:
      "En la consultoría gratuita de 30 minutos dibujamos contigo el proceso, medimos el punto de partida y te decimos qué automatizar primero y cuánto costaría. Te quedas el mapa.",
    cta: "Pide el mapa de tu proceso",
    locale: "es-ES",
  },
  en: {
    processTitle: "1 · The process that repeats",
    people: "People who do it",
    hoursWeek: "Hours per week per person on that task",
    hourly: "Hourly cost of whoever does it (€)",
    hourlyHelp: "Their real cost to the company, not gross salary divided by hours.",
    automatable: "% of the process that could be automated",
    automatableHelp: "Be prudent: almost no process automates end to end. Human review still counts.",
    costTitle: "2 · What automating it would cost",
    setup: "Implementation (€, excl. VAT)",
    setupHelp: "Published Rianex reference: fixed-price offers from €1,500 and full projects from €5,000 to €25,000.",
    monthly: "Monthly maintenance and usage fee (€)",
    resultTitle: "Your result per year",
    hoursYear: "hours a year on that task today",
    hoursFreed: "hours freed per year if that % is automated",
    valueYear: "value of the time freed per year",
    netYear: "net in year one (value minus implementation and fees)",
    costTotal3y: "total cost over three years (implementation and 36 monthly fees)",
    net3y: "net over three years (if the saving holds)",
    payback: "months to recover the implementation cost",
    roi: "first-year return on the amount invested",
    never: "on these numbers it does not pay back: that process is not the first one to automate",
    ctaTitle: "Shall we run it on your real process?",
    ctaText:
      "In the free 30-minute consultation we map the process with you, measure the starting point and tell you what to automate first and what it would cost. You keep the map.",
    cta: "Get your process map",
    locale: "en-GB",
  },
} as const;

// Ejemplo por defecto en verde ya el primer año, con valores prudentes y
// creibles: un proceso que ocupa un dia a la semana por persona, la mitad
// automatizable (la otra mitad sigue con revision humana) y las referencias de
// precio publicadas. Da neto +3.600 € el primer ano, payback ~7 meses.
const DEFAULTS = {
  people: 2,
  hoursWeek: 8,
  hourly: 25,
  automatable: 50,
  setup: 5000,
  monthly: 150,
};

type Key = keyof typeof DEFAULTS;

function clamp(n: number, max?: number) {
  if (!Number.isFinite(n) || n < 0) return 0;
  return max !== undefined ? Math.min(n, max) : n;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function CalculadoraRoi({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [v, setV] = useState(DEFAULTS);
  const tracked = useRef(false);

  const r = useMemo(() => {
    const hoursYear = v.people * v.hoursWeek * 52;
    const hoursFreed = hoursYear * (v.automatable / 100);
    const valueYear = hoursFreed * v.hourly;
    const costYear = v.setup + v.monthly * 12;
    const netYear = valueYear - costYear;
    const costTotal3y = v.setup + v.monthly * 36;
    const net3y = valueYear * 3 - costTotal3y;
    const monthlyNet = valueYear / 12 - v.monthly;
    const payback = monthlyNet > 0 ? v.setup / monthlyNet : null;
    const roi = costYear > 0 ? (netYear / costYear) * 100 : 0;
    return { hoursYear, hoursFreed, valueYear, netYear, costTotal3y, net3y, payback, roi };
  }, [v]);

  const eur = new Intl.NumberFormat(t.locale, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  });
  const num = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 0 });

  const update = (key: Key, raw: string, max?: number) => {
    setV((prev) => ({ ...prev, [key]: clamp(Number(raw), max) }));
    if (!tracked.current) {
      tracked.current = true;
      window.gtag?.("event", "calculadora_roi_uso", { idioma: lang });
    }
  };

  const field = (key: Key, label: string, help?: string, max?: number) => (
    <label className="block">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min={0}
        max={max}
        value={v[key]}
        onChange={(e) => update(key, e.target.value, max)}
        className={`${inputClass} mt-1.5`}
      />
      {help && <span className="mt-1 block text-xs text-foreground-muted">{help}</span>}
    </label>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
      <div className="flex flex-col gap-8">
        <section className="card">
          <h2 className="h-card text-foreground">
            {t.processTitle}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field("people", t.people)}
            {field("hoursWeek", t.hoursWeek)}
            {field("hourly", t.hourly, t.hourlyHelp)}
            {field("automatable", t.automatable, t.automatableHelp, 80)}
          </div>
        </section>
        <section className="card">
          <h2 className="h-card text-foreground">
            {t.costTitle}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field("setup", t.setup, t.setupHelp)}
            {field("monthly", t.monthly)}
          </div>
        </section>
      </div>

      <section className="bg-surface p-6 sm:p-8" aria-live="polite">
        <span aria-hidden className="block h-0.5 w-full bg-go" />
        <h2 className="mt-6 h-card">
          {t.resultTitle}
        </h2>
        <dl className="mt-6 flex flex-col gap-4">
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {num.format(r.hoursFreed)}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">
              {t.hoursFreed} ({num.format(r.hoursYear)} {t.hoursYear})
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.valueYear)}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">{t.valueYear}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.netYear)}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">{t.netYear}</dt>
          </div>
          <div className="border-t border-border pt-4">
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-foreground">
              {eur.format(r.costTotal3y)}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">{t.costTotal3y}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.net3y)}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">{t.net3y}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {r.payback === null ? "—" : num.format(Math.ceil(r.payback))}
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">
              {r.payback === null ? t.never : t.payback}
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {num.format(r.roi)}%
            </dd>
            <dt className="mt-1 text-sm text-foreground-muted">{t.roi}</dt>
          </div>
        </dl>
        <h3 className="mt-8 h-item">
          {t.ctaTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{t.ctaText}</p>
        <Link href={localizePath("/diagnostico", lang)} className="btn-tape mt-5 inline-flex">
          {t.cta}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </section>
    </div>
  );
}
