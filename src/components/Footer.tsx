"use client";

import Link from "next/link";
import Image from "next/image";
import { usePath } from "@/components/use-path";
import { ArrowUpRight, Linkedin, Mail } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { RIANEX_LINKEDIN } from "@/lib/seo";

const EMAIL = "hola@rianex.es";

export function Footer() {
  const { c, lang, localize } = useLang();
  const pathname = usePath();
  const year = new Date().getFullYear();
  // ni en /diagnostico ni en la home (que ya cierra con su propio bloque)
  // repetimos la llamada a la consultoría
  const showCta = !["/diagnostico", "/en/diagnostico", "/", "/en"].includes(pathname);

  return (
    <footer className="relative bg-ink text-background">
      {showCta && (
        <div className="bg-accent text-ink">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
            <p className="max-w-2xl text-balance font-display text-4xl font-extrabold uppercase leading-[0.92] md:text-5xl">
              {c.pageCta.title}
            </p>
            <Link href={localize("/diagnostico")} className="btn-primary shrink-0">
              {c.footer.cta}
              <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-7xl px-5 pb-28 pt-12 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/logos/rianex-mark.png"
              alt="Rianex"
              width={1145}
              height={253}
              // 28 px de alto, unos 127 de ancho: sin sizes se bajaba la
              // version de 1200 px (3840 en pantallas retina) en cada pagina.
              sizes="130px"
              className="h-7 w-auto"
            />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-background/70">{c.footer.tagline}</p>
            <div className="mt-6 flex flex-col gap-3 text-[15px]">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2.5 text-background hover:text-accent">
                <Mail size={16} aria-hidden className="text-accent" />
                {EMAIL}
              </a>
              <a
                href={RIANEX_LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-background hover:text-accent"
              >
                <Linkedin size={16} aria-hidden className="text-accent" />
                {lang === "en" ? "Follow Rianex on LinkedIn" : "Sigue a Rianex en LinkedIn"}
              </a>
            </div>
          </div>

          {/* Mapa de la web en el pie: cada servicio a un clic desde cualquier
              pagina, para la gente y para los rastreadores. */}
          <nav className="grid grid-cols-1 gap-10 text-[15px] sm:grid-cols-[2fr_1fr] lg:col-span-8">
            <div>
              <p className="border-b-2 border-accent pb-2 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-background">
                {c.footer.servicesLabel}
              </p>
              {/* En móvil la lista entera eran 19 líneas: se ve desde sm y en
                  móvil queda un enlace a /servicios. */}
              <Link
                href={localize("/servicios")}
                className="mt-4 inline-flex items-center gap-1.5 font-semibold text-background hover:text-accent sm:hidden"
              >
                {lang === "en" ? `See all ${c.servicios.items.length} services` : `Ver los ${c.servicios.items.length} servicios`}
                <ArrowUpRight size={15} aria-hidden />
              </Link>
              <ul className="mt-4 hidden grid-cols-1 gap-2.5 sm:grid sm:grid-cols-2">
                {c.servicios.items.map((s) => (
                  <li key={s.slug}>
                    <Link href={localize(`/servicios/${s.slug}`)} className="text-background/70 transition-colors hover:text-accent">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="border-b-2 border-accent pb-2 font-display text-[13px] font-bold uppercase tracking-[0.08em] text-background">
                {c.footer.pagesLabel}
              </p>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:flex sm:flex-col">
                {c.footer.links.map((l) => (
                  <li key={l.href}>
                    <Link href={localize(l.href)} className="text-background/70 transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t sm:mt-14 border-background/15 pt-6 text-xs text-background/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Rianex · {c.footer.rights}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href={lang === "en" ? "/en/aviso-legal" : "/aviso-legal"} className="hover:text-accent">
              {lang === "en" ? "Legal notice" : "Aviso legal"}
            </Link>
            <Link href={lang === "en" ? "/en/privacidad" : "/privacidad"} className="hover:text-accent">
              {lang === "en" ? "Privacy policy" : "Política de privacidad"}
            </Link>
            <Link href={lang === "en" ? "/en/cookies" : "/cookies"} className="hover:text-accent">
              {lang === "en" ? "Cookie policy" : "Política de cookies"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
