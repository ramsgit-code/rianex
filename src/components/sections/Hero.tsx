"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";
import { EmailCta } from "@/components/EmailCta";

// Hero desde el 16-dic-2026: grafito a sangre, una sola idea en el titular y
// los cuatro resultados que ofrecemos a la vista (antes, un tablero animado y
// una banda de cifras que ahora van en cada resultado, más abajo). Solo casos propios de Rianex en los logos: Hospital
// Capilar es de Growth4U y no va aquí.
const clientLogos = [
  { src: "/logos/eventos-barcelona.png", alt: "Eventos Barcelona", h: "h-7 sm:h-8", w: 435, height: 117, href: "https://www.eventosbarcelona.com" },
  { src: "/logos/tribeca.png", alt: "Tribeca Media", h: "h-9 sm:h-10", w: 800, height: 800, href: "https://www.tribecamedia.com" },
  { src: "/logos/growth4u.png", alt: "Growth4U", h: "h-4 sm:h-[18px]", w: 339, height: 64, href: "https://growth4u.io" },
];

export function Hero() {
  const { lang, c } = useLang();
  const h = home[lang].hero;
  const jobs = c.servicios.groups.filter((g) => !g.extra);

  return (
    <section className="relative overflow-hidden bg-ink pt-[4.5rem] text-background sm:pt-20">
      {/* Retícula de fondo, muy tenue: textura sin imagen que pesar. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:56px_56px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-10 sm:px-8 sm:pb-12 sm:pt-14 lg:px-12 lg:pt-16">
        <h1 className="font-display font-extrabold uppercase">
          <span className="block text-[clamp(1rem,2.4vw,1.5rem)] tracking-[0.02em] text-accent">{h.title[0]}</span>{" "}
          <span className="mt-3 block text-balance text-[clamp(3rem,9.6vw,8.75rem)] leading-[0.84] tracking-[-0.02em]">
            {h.title[1]} <span className="whitespace-nowrap text-accent">{h.title[2]}</span>
          </span>
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <p className="measure text-pretty text-lg leading-relaxed text-background/80 sm:text-xl sm:leading-relaxed lg:col-span-6">
            {h.lead}
          </p>
          <div className="lg:col-span-6">
            {/* Captura progresiva: el email llega ya escrito al paso 1 del diagnóstico */}
            <EmailCta
              button={h.ctaPrimary}
              placeholder={h.emailPlaceholder}
              label={h.emailLabel}
              origin="hero"
              tone="dark"
            />
            <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-background/60">
              <span>{h.note}</span>
              <Link href="#servicios" className="inline-flex items-center gap-1 font-semibold text-background underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
                {h.ctaSecondary}
                <ArrowDown size={14} aria-hidden />
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Los cuatro resultados que ofrecemos, a la vista en la primera pantalla.
          Cada uno baja a su fila en «Servicios por resultados», donde está la
          cifra de su caso. */}
      <div className="relative border-t border-background/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="pt-6 font-display text-[12px] font-bold uppercase tracking-[0.08em] text-background/50 sm:pt-8">
            {h.jobsLabel}
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {jobs.map((job, n) => (
              <li key={job.id} className={`border-background/15 ${n > 0 ? "border-t sm:border-t-0" : ""} ${n >= 2 ? "sm:border-t lg:border-t-0" : ""} ${n % 2 === 1 ? "sm:border-l" : ""} ${n === 2 ? "lg:border-l" : ""}`}>
                <Link
                  href={`#r-${job.id}`}
                  className={`group flex h-full flex-col gap-2 py-5 sm:py-7 ${n % 2 === 1 ? "sm:pl-6" : ""} ${n === 2 ? "lg:pl-6" : ""} sm:pr-4`}
                >
                  <span className="flex items-center justify-between font-display text-[13px] font-bold tabular-nums text-accent">
                    {String(n + 1).padStart(2, "0")}
                    <ArrowDown size={16} aria-hidden className="text-background/40 transition-transform group-hover:translate-y-0.5 group-hover:text-accent" />
                  </span>
                  <span className="font-display text-2xl font-extrabold uppercase leading-[0.95] group-hover:text-accent">
                    {job.title}
                  </span>
                  <span className="text-sm leading-snug text-background/70">{job.result}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="relative border-t border-background/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-10 gap-y-4 px-5 py-6 sm:px-8 lg:px-12">
          <span className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-background/50">{h.logosLabel}</span>
          {clientLogos.map((logo) => (
            <a
              key={logo.alt}
              href={logo.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={logo.alt}
              className="opacity-70 transition-opacity hover:opacity-100"
            >
              <Image
                src={logo.src}
                alt={`Logotipo de ${logo.alt}`}
                width={logo.w}
                height={logo.height}
                // Se ven a 32-40 px de alto (unos 120 px de ancho como mucho).
                sizes="120px"
                loading="eager"
                className={`${logo.h} w-auto object-contain`}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
