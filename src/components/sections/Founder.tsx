"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";
import { RAMIRO } from "@/lib/seo";
import { SectionLabel } from "@/components/sections/SectionLabel";

// «04 | Quién está detrás»: la persona, en dos frases. Foto y nombre salen de
// /sobre-mi (RAMIRO en seo.ts); no se inventa equipo ni credenciales. En
// español lleva también el enlace a la consultoría de IA en Ávila, que antes
// tenía una banda propia en la portada.
export function Founder() {
  const { lang, localize } = useLang();
  const f = portada[lang].founder;
  const links = [{ href: "/sobre-mi", label: f.cta }, ...(f.local ? [f.local] : [])];

  return (
    <section className="border-t border-background/15">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <SectionLabel n="04">{f.label}</SectionLabel>
        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex items-center gap-5 lg:col-span-5">
            <Image
              src={RAMIRO.photo}
              alt={f.name}
              width={200}
              height={200}
              sizes="112px"
              className="h-24 w-24 shrink-0 object-cover sm:h-28 sm:w-28"
            />
            <div>
              <h2 className="text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-3xl">{f.name}</h2>
              <p className="mt-2 text-sm text-background/65">{f.role}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-[40rem] text-pretty text-lg leading-relaxed text-background/80">{f.text}</p>
            <p className="mt-5 flex flex-col gap-x-7 gap-y-2 text-[15px] sm:flex-row sm:flex-wrap">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={localize(l.href)}
                  className="inline-flex items-center gap-1.5 font-semibold underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                >
                  {l.label}
                  <ArrowRight size={15} aria-hidden />
                </Link>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
