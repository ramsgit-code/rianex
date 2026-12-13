"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { home } from "@/lib/home";
import { RAMIRO } from "@/lib/seo";

// Bloque de confianza: la persona detrás de Rianex. Foto, nombre y datos
// salen de /sobre-mi (RAMIRO en seo.ts y la copia de home.ts); no se
// inventa equipo ni credenciales.
export function Founder() {
  const { lang, localize } = useLang();
  const f = home[lang].founder;

  return (
    <section className="relative bg-white">
      <div className="tape" />
      <div className="section-wide">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex items-center gap-5 lg:col-span-5">
            <Image
              src={RAMIRO.photo}
              alt={f.name}
              width={200}
              height={200}
              sizes="128px"
              className="h-24 w-24 shrink-0 border-2 border-ink object-cover sm:h-32 sm:w-32"
            />
            <div>
              <p className="font-display text-[12px] font-bold uppercase tracking-[0.08em] text-accent-text">
                {f.kicker}
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-[0.95] text-foreground sm:text-4xl">
                {f.name}
              </h2>
              <p className="mt-2 text-sm font-semibold text-foreground-muted">{f.role}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="measure text-pretty text-base leading-relaxed text-foreground-muted sm:text-lg sm:leading-relaxed">
              {f.text}
            </p>
            <Link
              href={localize("/sobre-mi")}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline decoration-accent decoration-[3px] underline-offset-4 hover:text-accent-text"
            >
              {f.cta}
              <ArrowRight size={15} aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
