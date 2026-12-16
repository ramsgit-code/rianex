import { Hero } from "@/components/sections/Hero";
import { WhatWeDo } from "@/components/sections/WhatWeDo";
import { Services } from "@/components/sections/Services";
import { Audience } from "@/components/sections/Audience";
import { Cases } from "@/components/sections/Cases";
import { Close } from "@/components/sections/Close";
import { Faq } from "@/components/sections/Faq";
import { Guias } from "@/components/sections/Guias";
import { Testimonials } from "@/components/sections/Testimonials";
import { Founder } from "@/components/sections/Founder";
import { Marquee } from "@/components/Marquee";
import { JsonLd } from "@/components/JsonLd";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { localizePath } from "@/lib/i18n";
import { prisma } from "@/lib/prisma";
import { testimoniosPublicos } from "@/lib/testimonios";
import { content } from "@/lib/content";
import { home } from "@/lib/home";
import { OFERTAS, precioTexto } from "@/lib/ofertas";
import { ORGANIZATION_ID, PERSON_ID, RAMIRO, RIANEX_PERFILES } from "@/lib/seo";
import type { Lang } from "@/lib/i18n";



const SITE_URL = "https://www.rianex.es";

// Textos del JSON-LD que cambian con el idioma. Antes /en servia el de la
// home castellana entero, preguntas frecuentes incluidas.
const LD = {
  es: {
    alternateName: "Rianex, agencia de automatización con IA",
    serviceType: "Agencia de automatización con IA",
    description:
      "Agencia de automatización con IA para empresas B2B que vende el trabajo hecho: monta agentes de IA para el proceso operativo y el comercial y después los opera por una cuota mensual. También construye software a medida y audita sistemas de IA antes de que escalen. Consultoría gratuita de 30 minutos y ofertas cerradas con precio publicado.",
    audienceType: "Empresas que quieren automatizar procesos con IA",
    geographicArea: ["España", "Latinoamérica"],
    place: "Rianex, Ávila (España)",
    catalog: "Servicios de automatización con IA",
    jobTitle: "Ingeniero industrial",
    inLanguage: "es-ES",
    prefix: "",
  },
  en: {
    alternateName: "Rianex, AI automation agency",
    serviceType: "AI automation agency",
    description:
      "AI automation agency for B2B companies that sells the work done: it builds AI agents for operations and sales and then runs them for a monthly fee. It also builds custom software and audits AI systems before they scale. A free 30-minute consultation and fixed-price offers with published prices.",
    audienceType: "Companies that want to automate processes with AI",
    geographicArea: ["Spain", "Latin America"],
    place: "Rianex, Ávila (Spain)",
    catalog: "AI automation services",
    jobTitle: "Industrial engineer",
    inLanguage: "en",
    prefix: "/en",
  },
} as const;

const businessJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORGANIZATION_ID,
  name: "Rianex",
  alternateName: LD[lang].alternateName,
  url: SITE_URL,
  serviceType: LD[lang].serviceType,
  image: `${SITE_URL}/og/general/${lang}`,
  slogan: "AI Workflow & Business Automation",
  description: LD[lang].description,
  audience: {
    "@type": "BusinessAudience",
    audienceType: LD[lang].audienceType,
    geographicArea: [...LD[lang].geographicArea],
  },
  email: "hola@rianex.es",
  // Rango publicado: ofertas cerradas desde 1.500 € y proyectos hasta 25.000 € (+ IVA).
  priceRange: "€€",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "hola@rianex.es",
    url: `${SITE_URL}${LD[lang].prefix}/diagnostico`,
    availableLanguage: ["es", "en"],
  },
  sameAs: RIANEX_PERFILES,
  areaServed: [
    { "@type": "City", name: "Ávila" },
    { "@type": "AdministrativeArea", name: "Castilla y León" },
    "ES",
    "Latinoamérica",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ávila",
    addressRegion: "Castilla y León",
    addressCountry: "ES",
  },
  location: {
    "@type": "Place",
    name: LD[lang].place,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ávila",
      addressRegion: "Castilla y León",
      addressCountry: "ES",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: LD[lang].catalog,
    url: `${SITE_URL}${LD[lang].prefix}/servicios`,
  },
  logo: `${SITE_URL}/logos/rianex-mark.png`,
  knowsAbout: [
    "AI Workflow Automation",
    "Business Automation",
    "Service as Software",
    "Managed AI agents",
    "Operación gestionada de agentes de IA",
    "Automatización de flujos de trabajo con IA",
    "Automatización empresarial",
    "Agencia de automatización con IA",
    "Consultoría de IA",
    "Adopción de IA en la empresa",
    "Formación en IA para empresas",
    "Asesoramiento en IA",
    "Automatización de procesos con IA",
    "Automatización de procesos",
    "Agentes de IA",
    "Automatización comercial",
    "Outbound B2B",
    "Prospección B2B",
    "Go to Market",
    "Agentes de voz",
    "Meta Ads",
    "n8n",
    "Make",
    "Zapier",
    "Claude",
    "Clay",
    "Instantly",
    "Lemlist",
    "Vapi",
    "Inteligencia artificial",
    "GoHighLevel",
    "HubSpot",
    "Migración de CRM",
    "CRM",
    "Lead qualification",
    "Desarrollo de software a medida",
    "Auditoría de sistemas de IA",
    "Outbound en LinkedIn",
    "Cold calling",
    "Industria y logística",
  ],
  founder: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: RAMIRO.name,
    jobTitle: LD[lang].jobTitle,
    sameAs: [RAMIRO.linkedin],
    url: `${SITE_URL}${LD[lang].prefix}/sobre-mi`,
  },
});

const websiteJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Rianex",
  url: `${SITE_URL}${LD[lang].prefix}`,
  inLanguage: LD[lang].inLanguage,
  publisher: { "@id": ORGANIZATION_ID },
});

const faqJsonLd = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: LD[lang].inLanguage,
  // La FAQ local ES (consultoría en Ávila) vive en home.ts y se renderiza en
  // su sección; aquí entra en el mismo FAQPage para que visible y schema coincidan.
  mainEntity: [...content[lang].faq.items, ...(home[lang].localConsulting?.faq ?? [])].map((item: { q: string; a: string }) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

async function getTestimonials() {
  try {
    return await prisma.testimonial.findMany({
      where: testimoniosPublicos,
      orderBy: { createdAt: "desc" },
      take: 6,
      select: { id: true, name: true, company: true, role: true, quote: true, roleEn: true, quoteEn: true, imageUrl: true },
    });
  } catch {
    return [];
  }
}

/** Ofertas destacadas en la home: dos operativas y dos comerciales. */
const OFERTAS_DESTACADAS = [
  "recepcion-whatsapp-clinicas",
  "clasificador-correo-ia",
  "leads-portales-inmobiliarias",
  "outbound-linkedin-listas",
];

/** La home en un idioma: la usan / y /en, cada una con su JSON-LD. */
export async function HomeView({ lang }: { lang: Lang }) {
  const testimonials = await getTestimonials();

  return (
    <>
      <JsonLd data={businessJsonLd(lang)} />
      <JsonLd data={websiteJsonLd(lang)} />
      <JsonLd data={faqJsonLd(lang)} />
      {/* Qué hacemos → qué servicios damos → para quién → prueba → cierre */}
      <Hero />
      <WhatWeDo />
      <Services />
      {/* Ofertas cerradas: cuatro tarjetas con los datos ya publicados en
          /ofertas (dos del proceso operativo y dos del comercial). */}
      <section className="relative">
        <div className="tape" />
        <div className="section-wide">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
            <h2 className="section-title lg:col-span-5">{home[lang].offers.title}</h2>
            <p className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg lg:col-span-7 lg:self-end sm:leading-relaxed">
              {home[lang].offers.lead}
            </p>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {OFERTAS_DESTACADAS.map((slug) => {
              const oferta = OFERTAS.find((o) => o.slug === slug);
              if (!oferta) return null;
              const copy = oferta[lang];
              return (
                <li key={slug}>
                  <Link
                    href={`${localizePath("/ofertas", lang)}#${slug}`}
                    className="group flex h-full flex-col border-2 border-ink bg-white p-5 transition-colors hover:bg-background sm:p-6"
                  >
                    <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                      {oferta.linea === "captacion"
                        ? home[lang].offers.commercial
                        : home[lang].offers.operative}
                    </span>
                    <span className="mt-3 block font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground">
                      {copy.name}
                    </span>
                    <span className="mt-4 block text-sm font-semibold text-foreground">
                      {precioTexto(oferta, lang)}
                    </span>
                    <span className="mt-1 block text-sm text-foreground-muted">
                      {copy.timeline}
                    </span>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold underline decoration-accent decoration-[3px] underline-offset-4">
                      {home[lang].offers.see}
                      <ArrowRight
                        size={15}
                        aria-hidden
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={localizePath("/ofertas", lang)} className="btn-tape mt-8">
            {home[lang].offers.all}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
      <Audience />
      <Marquee />
      <Cases />
      <Testimonials items={testimonials} />
      <Founder />
      {/* Sección local ES «Consultoría de IA en Ávila» (home.ts): solo existe
          en español; en EN localConsulting es undefined y no se renderiza. */}
      {home[lang].localConsulting && (
        <section className="relative">
          <div className="tape" />
          <div className="section-wide">
            <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
              {home[lang].localConsulting.kicker}
            </p>
            <h2 className="section-title mt-2">{home[lang].localConsulting.title}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
              {home[lang].localConsulting.lead.map((p) => (
                <p key={p.slice(0, 32)} className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <h3 className="mt-10 font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground sm:mt-12">
              {home[lang].localConsulting.processTitle}
            </h3>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {home[lang].localConsulting.steps.map((step) => (
                <li key={step.name} className="border-2 border-ink bg-white p-5 sm:p-6">
                  <span className="block font-display text-base font-extrabold uppercase leading-[0.95] text-foreground">
                    {step.name}
                  </span>
                  <span className="mt-3 block text-sm leading-relaxed text-foreground-muted">{step.desc}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-2 lg:gap-10">
              <div>
                <h3 className="font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground">
                  {home[lang].localConsulting.includesTitle}
                </h3>
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-foreground-muted">
                  {home[lang].localConsulting.includes.map((item) => (
                    <li key={item} className="border-t-2 border-ink pt-2">{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground">
                  {home[lang].localConsulting.excludesTitle}
                </h3>
                <ul className="mt-4 space-y-2 text-base leading-relaxed text-foreground-muted">
                  {home[lang].localConsulting.excludes.map((item) => (
                    <li key={item} className="border-t-2 border-ink pt-2">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <h3 className="font-display text-xl font-extrabold uppercase leading-[0.95] text-foreground">
                  {home[lang].localConsulting.priceTitle}
                </h3>
                <p className="measure mt-4 text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
                  {home[lang].localConsulting.priceText}
                </p>
                <Link href={localizePath("/diagnostico", lang)} className="btn-tape mt-6">
                  {home[lang].localConsulting.cta.button}
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <p className="mt-3 text-sm text-foreground-muted">{home[lang].localConsulting.cta.note}</p>
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {home[lang].localConsulting.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={localizePath(link.href, lang)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
                      >
                        {link.label}
                        <ArrowRight size={15} aria-hidden />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-b-2 border-ink lg:col-span-5">
                {home[lang].localConsulting.faq.map((item) => (
                  <details key={item.q} className="group border-t-2 border-ink [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 text-base font-semibold text-foreground transition-colors hover:text-accent-text sm:py-5 sm:text-lg">
                      {item.q}
                      <Plus size={22} aria-hidden className="mt-0.5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="measure pb-6 text-[16px] leading-relaxed text-foreground-muted">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
      <Guias />
      <Faq />
      <Close />
    </>
  );
}
