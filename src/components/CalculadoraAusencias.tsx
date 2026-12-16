"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Lang } from "@/lib/i18n";

// Calculadora de coste de ausencias (no-shows) en una clinica. Cuenta en el
// navegador, sin registro. Modelo transparente con supuestos ajustables y
// prudentes: los recordatorios con confirmacion recuperan una parte de los
// huecos (20% por defecto, por debajo del ~25% relativo de las revisiones
// sistematicas) y la lista de espera reocupa una parte de los huecos
// liberados con antelacion (50% liberados a tiempo x 25% reocupados, supuesto
// de planificacion etiquetado como tal). El resultado es ingreso potencial
// recuperado, no ahorro garantizado: por eso se separa ticket y margen.

const inputClass =
  "w-full bg-background border border-border px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent transition-colors";

const T = {
  es: {
    agendaTitle: "1 · Tu agenda hoy",
    appointments: "Citas al mes",
    lostPct: "% de huecos perdidos (ausencia sin aviso + cancelación tardía no reocupada)",
    lostHelp: "Si no lo sabes, mídelo un mes. Como referencia prudente: 5% si ya recuerdas siempre, 10% sin sistema consistente, 15% en primeras visitas o reservas con mucha antelación.",
    ticket: "Valor medio por cita (€, sin IVA)",
    margin: "% de margen de contribución de esa cita",
    marginHelp: "El ticket es ingreso en riesgo, no beneficio. El payback se calcula sobre el margen.",
    systemTitle: "2 · Lo que recuperaría el sistema",
    reminderPct: "% de huecos que evitan los recordatorios con confirmación",
    reminderHelp: "Las revisiones sistemáticas miden en torno a un 25% relativo frente a no recordar. Usamos 20% prudente; si ya recuerdas siempre, baja a 5-10%.",
    freedPct: "% de los huecos restantes que se liberan con antelación suficiente",
    freedHelp: "Supuesto de planificación: solo un hueco conocido antes puede ofrecerse a la lista de espera.",
    refillPct: "% de esos huecos que la lista de espera reocupa",
    refillHelp: "Supuesto prudente. Un hueco descubierto a la hora de la cita casi nunca se reocupa.",
    costTitle: "3 · Lo que costaría",
    setup: "Implantación (€, sin IVA)",
    setupHelp: "Referencia publicada en Rianex: captación de pacientes por WhatsApp para clínicas desde 2.500 € y 390 €/mes.",
    monthly: "Cuota mensual (€)",
    resultTitle: "Tu resultado al mes",
    lostSlots: "huecos perdidos al mes",
    grossMonth: "ingreso potencial en riesgo al mes",
    grossYear: "ingreso potencial en riesgo al año",
    recoveredMonth: "ingreso potencial recuperado al mes (recordatorios + lista de espera)",
    recoveredMargin: "margen recuperado al mes, antes de cuota",
    netYear: "neto el primer año sobre margen (recuperado menos implantación y cuota)",
    payback: "meses para recuperar la implantación, sobre margen",
    never: "con estos números no se recupera: primero mide tu tasa real de ausencias",
    ctaTitle: "¿Lo calculamos con tu agenda real?",
    ctaText:
      "En la consultoría gratuita de 30 minutos medimos tu tasa de ausencias y tu tiempo de respuesta, y te decimos qué automatizar primero y cuánto costaría. Te quedas el mapa.",
    cta: "Pide el mapa de tu proceso",
    locale: "es-ES",
  },
  en: {
    agendaTitle: "1 · Your calendar today",
    appointments: "Appointments per month",
    lostPct: "% of slots lost (no-show + late cancellation not refilled)",
    lostHelp: "If you do not know it, measure it for a month. Prudent reference: 5% if you already remind consistently, 10% with no consistent system, 15% for first visits or bookings made far ahead.",
    ticket: "Average value per appointment (€, excl. VAT)",
    margin: "% contribution margin on that appointment",
    marginHelp: "The ticket is revenue at risk, not profit. Payback is worked out on margin.",
    systemTitle: "2 · What the system would recover",
    reminderPct: "% of lost slots avoided by reminders with confirmation",
    reminderHelp: "Systematic reviews measure around 25% relative versus no reminders. We use a prudent 20%; if you already remind consistently, drop to 5-10%.",
    freedPct: "% of remaining slots freed with enough notice",
    freedHelp: "Planning assumption: only a slot known in advance can be offered to the waitlist.",
    refillPct: "% of those slots the waitlist refills",
    refillHelp: "Prudent assumption. A slot discovered at appointment time is almost never refilled.",
    costTitle: "3 · What it would cost",
    setup: "Implementation (€, excl. VAT)",
    setupHelp: "Published Rianex reference: WhatsApp patient intake for clinics from €2,500 and €390/month.",
    monthly: "Monthly fee (€)",
    resultTitle: "Your result per month",
    lostSlots: "slots lost per month",
    grossMonth: "potential revenue at risk per month",
    grossYear: "potential revenue at risk per year",
    recoveredMonth: "potential revenue recovered per month (reminders + waitlist)",
    recoveredMargin: "margin recovered per month, before the fee",
    netYear: "first-year net on margin (recovered minus implementation and fees)",
    payback: "months to recover the implementation cost, on margin",
    never: "on these numbers it does not pay back: measure your real no-show rate first",
    ctaTitle: "Shall we run it on your real calendar?",
    ctaText:
      "In the free 30-minute consultation we measure your no-show rate and response time, and tell you what to automate first and what it would cost. You keep the map.",
    cta: "Get your process map",
    locale: "en-GB",
  },
} as const;

const DEFAULTS = {
  appointments: 400,
  lostPct: 10,
  ticket: 80,
  margin: 50,
  reminderPct: 20,
  freedPct: 50,
  refillPct: 25,
  setup: 2500,
  monthly: 390,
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

export function CalculadoraAusencias({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [v, setV] = useState(DEFAULTS);
  const tracked = useRef(false);

  const r = useMemo(() => {
    const lostSlots = v.appointments * (v.lostPct / 100);
    const grossMonth = lostSlots * v.ticket;
    const byReminder = grossMonth * (v.reminderPct / 100);
    const remaining = grossMonth - byReminder;
    const byWaitlist = remaining * (v.freedPct / 100) * (v.refillPct / 100);
    const recoveredMonth = byReminder + byWaitlist;
    const recoveredMargin = recoveredMonth * (v.margin / 100);
    const netYear = recoveredMargin * 12 - v.setup - v.monthly * 12;
    const monthlyNet = recoveredMargin - v.monthly;
    const payback = monthlyNet > 0 ? v.setup / monthlyNet : null;
    return { lostSlots, grossMonth, recoveredMonth, recoveredMargin, netYear, payback };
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
      window.gtag?.("event", "calculadora_ausencias_uso", { idioma: lang });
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
          <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
            {t.agendaTitle}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field("appointments", t.appointments)}
            {field("lostPct", t.lostPct, t.lostHelp, 60)}
            {field("ticket", t.ticket)}
            {field("margin", t.margin, t.marginHelp, 100)}
          </div>
        </section>
        <section className="card">
          <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
            {t.systemTitle}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field("reminderPct", t.reminderPct, t.reminderHelp, 40)}
            {field("freedPct", t.freedPct, t.freedHelp, 100)}
            {field("refillPct", t.refillPct, t.refillHelp, 80)}
          </div>
        </section>
        <section className="card">
          <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
            {t.costTitle}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field("setup", t.setup, t.setupHelp)}
            {field("monthly", t.monthly)}
          </div>
        </section>
      </div>

      <section className="bg-ink p-6 text-background sm:p-8" aria-live="polite">
        <span aria-hidden className="block h-2 w-full bg-go" />
        <h2 className="mt-6 font-display text-2xl font-extrabold uppercase leading-none">
          {t.resultTitle}
        </h2>
        <dl className="mt-6 flex flex-col gap-4">
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.grossMonth)}
            </dd>
            <dt className="mt-1 text-sm text-background/80">
              {t.grossMonth} ({num.format(r.lostSlots)} {t.lostSlots}; {eur.format(r.grossMonth * 12)}{" "}
              {t.grossYear})
            </dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.recoveredMonth)}
            </dd>
            <dt className="mt-1 text-sm text-background/80">{t.recoveredMonth}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.recoveredMargin)}
            </dd>
            <dt className="mt-1 text-sm text-background/80">{t.recoveredMargin}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {eur.format(r.netYear)}
            </dd>
            <dt className="mt-1 text-sm text-background/80">{t.netYear}</dt>
          </div>
          <div>
            <dd className="font-display text-4xl font-extrabold leading-none tabular-nums text-accent">
              {r.payback === null ? "—" : num.format(Math.ceil(r.payback))}
            </dd>
            <dt className="mt-1 text-sm text-background/80">
              {r.payback === null ? t.never : t.payback}
            </dt>
          </div>
        </dl>
        <h3 className="mt-8 font-display text-xl font-extrabold uppercase leading-none">
          {t.ctaTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-background/80">{t.ctaText}</p>
        <Link href={localizePath("/diagnostico", lang)} className="btn-tape mt-5 inline-flex">
          {t.cta}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </section>
    </div>
  );
}
