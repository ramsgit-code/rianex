"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePath } from "@/components/use-path";
import { Menu, X, ArrowRight, Languages } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePath();
  const { c, lang, otherLangHref, localize } = useLang();
  const otherLang = lang === "es" ? "en" : "es";
  const links = c.nav.links;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-border bg-background/95 backdrop-blur-sm" : "border-transparent bg-background"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[4.5rem] sm:px-8 lg:px-12">
        <Link href={localize("/")} className="flex items-center" aria-label="Rianex">
          <Image
            src="/logos/rianex-mark.png"
            alt="Rianex"
            width={1145}
            height={253}
            sizes="130px"
            priority
            className="h-5 w-auto sm:h-[22px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === localize(l.href);
            return (
              <Link
                key={l.href}
                href={localize(l.href)}
                aria-current={active ? "page" : undefined}
                className={`px-3 py-2 text-[15px] font-medium transition-colors ${
                  active
                    ? "text-foreground underline decoration-accent decoration-2 underline-offset-[10px]"
                    : "text-foreground-muted hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          {/* Enlace y no botón: los rastreadores no siguen un <button>, y sin
              <a> las páginas inglesas no recibían ningún enlace interno. */}
          <Link
            href={otherLangHref}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={`${c.nav.switchTo}: ${c.nav.switchLabel}`}
            className="ml-2 inline-flex h-10 items-center gap-1.5 border border-foreground/30 px-2.5 text-xs font-bold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <Languages size={14} aria-hidden />
            {c.nav.switchTo}
          </Link>
          <Link href={localize("/diagnostico")} className="btn-tape ml-3 min-h-[2.5rem] px-4 py-2 text-sm">
            {c.nav.cta}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <Link
            href={otherLangHref}
            hrefLang={otherLang}
            lang={otherLang}
            aria-label={`${c.nav.switchTo}: ${c.nav.switchLabel}`}
            className="inline-flex h-11 items-center gap-1 border border-foreground/30 px-2 text-xs font-bold text-foreground"
          >
            <Languages size={13} aria-hidden />
            {c.nav.switchTo}
          </Link>
          <button
            className="inline-flex h-11 w-11 items-center justify-center border border-foreground/30 text-foreground"
            onClick={() => setOpen(!open)}
            aria-label={lang === "en" ? (open ? "Close menu" : "Open menu") : open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border px-5 pb-6 pt-2 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={localize(l.href)}
              className="block border-b border-border py-4 text-2xl font-bold tracking-[-0.02em] text-foreground"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={localize("/diagnostico")}
            className="btn-tape mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            {c.nav.cta}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      )}
    </header>
  );
}
