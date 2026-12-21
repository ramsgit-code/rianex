"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { ErrorBoundary } from "@/components/ErrorBoundary";

const HeroFondo3D = dynamic(
  () => import("@/components/HeroFondo3D").then((m) => m.HeroFondo3D),
  { ssr: false },
);

// El fondo 3D (three, drei y postprocessing) pesa: solo en escritorio con
// ratón, sin movimiento reducido, y se baja con el primer gesto del visitante
// (mover el ratón, hacer scroll o pulsar una tecla), nunca en la carga inicial.
const FONDO_3D_MQ = "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function useFondo3D() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(FONDO_3D_MQ);
    const gestos = ["pointermove", "scroll", "keydown"] as const;
    const arrancar = () => {
      quitar();
      if (mq.matches) setOn(true);
    };
    const quitar = () => gestos.forEach((g) => window.removeEventListener(g, arrancar));
    const onChange = () => {
      if (!mq.matches) setOn(false);
    };
    gestos.forEach((g) => window.addEventListener(g, arrancar, { passive: true, once: true }));
    mq.addEventListener("change", onChange);
    return () => {
      quitar();
      mq.removeEventListener("change", onChange);
    };
  }, []);
  return on;
}

// Hero desde el 16-dic-2026 (portada sobria): una frase, dos botones y, debajo,
// un panel con las cuatro cifras de casos publicados y los logos. Las cifras
// hacen de credenciales: cada una lleva a su caso. Solo casos propios de
// Rianex en los logos: Hospital Capilar es de Growth4U y no va aquí.
const clientLogos = [
  { src: "/logos/eventos-barcelona.png", alt: "Eventos Barcelona", h: "h-7 sm:h-8", w: 435, height: 117, href: "https://www.eventosbarcelona.com" },
  { src: "/logos/tribeca.png", alt: "Tribeca Media", h: "h-9 sm:h-10", w: 800, height: 800, href: "https://www.tribecamedia.com" },
  { src: "/logos/growth4u.png", alt: "Growth4U", h: "h-4 sm:h-[18px]", w: 339, height: 64, href: "https://growth4u.io" },
];

export function Hero() {
  const { lang, localize } = useLang();
  const h = portada[lang].hero;
  const fondo3D = useFondo3D();

  return (
    <section className="relative pt-[4.5rem] sm:pt-20">
      {fondo3D && (
        <ErrorBoundary>
          <HeroFondo3D />
        </ErrorBoundary>
      )}
      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pt-24">
        <p className="flex items-center gap-3 font-display text-[13px] font-bold uppercase tracking-[0.14em] text-paper/70">
          <span aria-hidden className="h-2.5 w-2.5 bg-accent" />
          {h.eyebrow}
        </p>
        <h1 className="mt-6 text-[clamp(2.4rem,6vw,5.25rem)] font-extrabold leading-[1.02] tracking-[-0.035em]">
          <span className="block max-w-[18ch] text-balance">{h.title}</span>{" "}
          <span className="block text-accent">{h.highlight}</span>
        </h1>
        <p className="mt-7 max-w-[40rem] text-pretty text-lg leading-relaxed text-paper/75 sm:text-xl sm:leading-relaxed">
          {h.lead}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={localize("/diagnostico")} className="btn-tape">
            {h.cta}
            <ArrowRight size={17} aria-hidden />
          </Link>
          <Link
            href={localize("/casos-de-exito")}
            className="inline-flex min-h-[3rem] items-center justify-center gap-2.5 border border-paper/30 px-6 py-3 text-[15px] font-semibold transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            {h.secondary}
          </Link>
        </div>
        <p className="mt-4 text-sm text-paper/60">{h.note}</p>

        <div className="mt-14 border border-paper/15 sm:mt-20">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {h.proofs.map((p, i) => (
              <li
                key={p.metric}
                className={`border-paper/15 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
              >
                <Link href={localize(p.href)} className="group flex h-full flex-col p-5 sm:p-7">
                  <span aria-hidden className="h-0.5 w-7 bg-accent" />
                  <span className="mt-4 whitespace-nowrap font-display text-[clamp(2.25rem,4.6vw,3.75rem)] font-extrabold leading-none tabular-nums">
                    {p.metric}
                  </span>
                  <span className="mt-3 text-sm leading-snug text-paper/70">{p.label}</span>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold group-hover:text-accent">
                    {p.client}
                    <ArrowUpRight size={14} aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-paper/15 px-5 py-5 sm:px-7">
            <span className="font-display text-[12px] font-bold uppercase tracking-[0.14em] text-paper/50">{h.logosLabel}</span>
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
      </div>
    </section>
  );
}
