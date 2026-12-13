"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";
import { sectoresDe } from "@/lib/content";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { RAIL, RAIL_ITEM } from "@/components/rail";

// "Servicios" en la home: jerarquía de presentación, no de catálogo. Las
// fichas y los grupos de content.ts no se tocan (/servicios sigue igual);
// aquí las 18 fichas se ordenan bajo la idea que vende la home:
// automatización con IA del proceso operativo y del proceso comercial.
// El CRM, la auditoría y la formación van como apoyo compacto, y el
// software a medida y las cámaras como enlace discreto. Ninguna URL
// desaparece: todo servicio sigue enlazado desde la home.

type ServiceItem = {
  slug: string;
  area: string;
  title: string;
  tagline: string;
};

const COPY = {
  es: {
    operative: {
      title: "Automatización operativa con IA",
      desc: "Lo que tu equipo repite cada semana —contestar, agendar, preparar propuestas y mover el papeleo— hecho solo, conectado a tu CRM, correo, calendario y WhatsApp.",
    },
    commercial: {
      title: "Automatización comercial con IA",
      desc: "El mismo sistema aplicado a captar clientes: encontrar empresas que encajan, escribirles y llevarlas a una reunión, con el seguimiento registrado en tu CRM.",
    },
    support: {
      title: "Apoyo: CRM, auditoría y formación",
      desc: "La infraestructura y el criterio para que la automatización funcione: tu CRM conectado, la IA que ya usas bajo control y el equipo formado para usarla.",
    },
    onRequest: {
      title: "Bajo petición",
      desc: "Cuando la herramienta que hace falta no existe, o para controlar la operación con las cámaras que ya tienes.",
    },
  },
  en: {
    operative: {
      title: "AI automation for operations",
      desc: "What your team repeats every week —answering customers, booking, preparing proposals and moving paperwork— done on its own, connected to your CRM, email, calendar and WhatsApp.",
    },
    commercial: {
      title: "AI automation for sales",
      desc: "The same system applied to winning clients: finding companies that fit, writing to them and getting them to a meeting, with follow-up logged in your CRM.",
    },
    support: {
      title: "Support: CRM, audits and training",
      desc: "The infrastructure and judgement that make automation work: your CRM connected, the AI you already use under control and your team trained to use it.",
    },
    onRequest: {
      title: "On request",
      desc: "When the tool you need does not exist, or to monitor operations with the cameras you already have.",
    },
  },
} as const;

const OPERATIVE = ["automatizacion-procesos-ia", "agente-ia-whatsapp", "generador-de-propuestas"];
const COMMERCIAL = [
  "outbound-b2b",
  "outbound-linkedin",
  "embudo-de-captacion",
  "email-marketing",
  "cold-calling",
  "creacion-de-webs",
];
const SUPPORT = [
  "implementacion-crm-gohighlevel",
  "integracion-gohighlevel-hubspot",
  "migracion-a-gohighlevel",
  "asesoramiento-ia",
  "ia-selectiva",
  "formacion-ia-empresas",
  "kit-ia",
];
const ON_REQUEST = ["desarrollo-software-a-medida", "control-con-camaras-ia"];

export function Services() {
  const { lang, c, localize } = useLang();
  const k = home[lang].services;
  const s = c.servicios;
  const t = COPY[lang];
  const bySlug = (slug: string) => s.items.find((i) => i.slug === slug) as ServiceItem | undefined;
  const pick = (slugs: string[]) =>
    slugs.map(bySlug).filter((i): i is ServiceItem => Boolean(i));

  // Chips de sectores de cámaras e IA selectiva: enlaces que ya existían en
  // la home y se conservan, ahora en su bloque discreto/de apoyo.
  const cameraGroup = s.groups.find((g) => g.slugs.includes("control-con-camaras-ia"));
  const cameraSectors = cameraGroup ? sectoresDe(cameraGroup) : [];
  const selectiveGroup = s.groups.find((g) => g.slugs.includes("ia-selectiva"));
  const selectiveLinks = selectiveGroup
    ? sectoresDe(selectiveGroup).filter((x) => x.href)
    : [];

  const card = (item: ServiceItem, compact = false) => {
    const video = SERVICIO_VIDEO[item.slug];
    return (
      <li key={item.slug} className={RAIL_ITEM}>
        <Link
          href={localize(`/servicios/${item.slug}`)}
          className={`group flex h-full flex-col border border-border bg-background transition-colors hover:border-ink ${
            compact ? "p-5" : "p-5 sm:p-6"
          }`}
        >
          <span className="flex items-center justify-between gap-3">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
              {item.area}
            </span>
            {video && (
              <span className="inline-flex items-center gap-1 bg-ink px-1.5 py-0.5 font-display text-[11px] font-bold uppercase tracking-[0.06em] text-background">
                <Play size={10} aria-hidden className="fill-current" />
                {s.video}
              </span>
            )}
          </span>
          <span
            className={`mt-4 block font-display font-extrabold uppercase leading-[0.95] ${
              compact ? "text-lg" : "text-xl sm:mt-5 sm:text-2xl"
            }`}
          >
            {item.title}
          </span>
          <span className="mt-3 block text-[15px] leading-relaxed text-foreground-muted">
            {item.tagline}
          </span>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold underline decoration-accent decoration-[3px] underline-offset-4">
            {s.short}
            <ArrowUpRight
              size={15}
              aria-hidden
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </li>
    );
  };

  const heading = (title: string, desc: string) => (
    <div className="grid grid-cols-1 gap-3 border-b-[6px] border-accent pb-3 sm:pb-5 lg:grid-cols-12 lg:gap-10">
      <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-3xl lg:col-span-5">
        {title}
      </h3>
      <p className="measure text-pretty text-[15px] leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
        {desc}
      </p>
    </div>
  );

  const compactLink = (item: ServiceItem) => (
    <li key={item.slug} className="border-b border-background/15">
      <Link
        href={localize(`/servicios/${item.slug}`)}
        className="group flex items-baseline justify-between gap-4 py-3.5"
      >
        <span>
          <span className="font-semibold text-background underline-offset-4 group-hover:underline">
            {item.title}
          </span>
          <span className="mt-0.5 block text-sm leading-relaxed text-background/70">
            {item.tagline}
          </span>
        </span>
        <ArrowUpRight
          size={15}
          aria-hidden
          className="shrink-0 translate-y-0.5 text-accent transition-transform group-hover:-translate-y-0 group-hover:translate-x-0.5"
        />
      </Link>
    </li>
  );

  return (
    <section id="servicios" className="relative scroll-mt-20 bg-white">
      <div className="tape" />
      <div className="section-wide">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
          <h2 className="section-title lg:col-span-5">{k.title}</h2>
          <p className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg lg:col-span-7 lg:self-end sm:leading-relaxed">
            {k.lead}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-10 sm:mt-14 sm:gap-16">
          {/* Pilar operativo: tarjetas grandes */}
          <div>
            {heading(t.operative.title, t.operative.desc)}
            <ul className={`mt-4 sm:mt-6 ${RAIL} sm:grid-cols-2 sm:gap-4 lg:grid-cols-3`}>
              {pick(OPERATIVE).map((item) => card(item))}
            </ul>
          </div>

          {/* Pilar comercial: tarjetas compactas */}
          <div>
            {heading(t.commercial.title, t.commercial.desc)}
            <ul className={`mt-4 sm:mt-6 ${RAIL} sm:grid-cols-2 sm:gap-4 lg:grid-cols-3`}>
              {pick(COMMERCIAL).map((item) => card(item, true))}
            </ul>
          </div>

          {/* Apoyo y bajo petición: banda grafito, lista compacta */}
          <div className="bg-ink p-5 text-background sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.95] sm:text-3xl">
                  {t.support.title}
                </h3>
                <p className="measure mt-3 text-[15px] leading-relaxed text-background/75">
                  {t.support.desc}
                </p>
                <ul className="mt-4">{pick(SUPPORT).map(compactLink)}</ul>
                {selectiveLinks.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {selectiveLinks.map((x) => (
                      <li key={x.label}>
                        <Link
                          href={x.href as string}
                          className="inline-flex items-center gap-1 border-2 border-background/40 px-3 py-1.5 text-sm font-semibold text-background transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                        >
                          {x.label}
                          <ArrowUpRight size={14} aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-display text-2xl font-extrabold uppercase leading-[0.95] sm:text-3xl">
                  {t.onRequest.title}
                </h3>
                <p className="measure mt-3 text-[15px] leading-relaxed text-background/75">
                  {t.onRequest.desc}
                </p>
                <ul className="mt-4">{pick(ON_REQUEST).map(compactLink)}</ul>
                {cameraSectors.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cameraSectors.map((x) => (
                      <li key={x.label}>
                        {x.href ? (
                          <Link
                            href={x.href}
                            className="inline-flex items-center gap-1 border-2 border-background/40 px-3 py-1.5 text-sm font-semibold text-background transition-colors hover:border-accent hover:bg-accent hover:text-ink"
                          >
                            {x.label}
                            <ArrowUpRight size={14} aria-hidden />
                          </Link>
                        ) : (
                          <span className="inline-flex border border-background/25 px-3 py-1.5 text-sm font-medium text-background/80">
                            {x.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          {/* Complementarios: igual que antes, con su descripción también en móvil */}
          <div>
            <div className="grid grid-cols-1 gap-3 border-b-2 border-ink pb-5 lg:grid-cols-12 lg:gap-10">
              <h3 className="font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground lg:col-span-5">
                {s.complementary.title}
              </h3>
              <p className="measure text-pretty text-[15px] leading-relaxed text-foreground-muted lg:col-span-7 lg:self-end">
                {s.complementary.desc}
              </p>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
              {s.complementary.items.map((it) => (
                <li key={it.title} className="border-b border-border py-3.5 sm:py-5 sm:pr-8">
                  <p className="font-semibold text-foreground">{it.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{it.desc}</p>
                  {"href" in it && it.href && (
                    <Link
                      href={localize(it.href)}
                      className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
                    >
                      {"cta" in it && it.cta ? it.cta : s.complementary.more}
                      <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Link href={localize("/servicios")} className="btn-secondary mt-10 sm:mt-12">
          {k.all}
          <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
