import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { localizePath, type Lang } from "@/lib/i18n";
import { SERVICIO_VIDEO } from "@/lib/servicio-media";
import { PantallaServicio } from "@/components/ui/Fotograma";

// Lista de servicios dentro de un sector o de un caso (23-dic): los que tienen
// vídeo se ven con la pantalla del producto, como en /servicios; los demás,
// una fila de texto debajo.

type Servicio = { slug: string; title: string; tagline: string };

export function ServiciosPantalla({ servicios, lang }: { servicios: Servicio[]; lang: Lang }) {
  const href = (slug: string) => localizePath(`/servicios/${slug}`, lang);
  const con = servicios.filter((s) => SERVICIO_VIDEO[s.slug]);
  const sin = servicios.filter((s) => !SERVICIO_VIDEO[s.slug]);
  return (
    <>
      {con.length > 0 && (
        <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {con.map((s) => (
            <li key={s.slug}>
              <Link href={href(s.slug)} className="group block">
                <PantallaServicio
                  src={SERVICIO_VIDEO[s.slug].ui}
                  lang={lang}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                />
                <span className="mt-4 flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-foreground group-hover:text-accent-text">{s.title}</h3>
                  <ArrowUpRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-foreground-muted">{s.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {sin.length > 0 && (
        <ul className={`grid gap-x-10 border-t border-border md:grid-cols-2 ${con.length > 0 ? "mt-10" : "mt-6"}`}>
          {sin.map((s) => (
            <li key={s.slug} className="border-b border-border">
              <Link href={href(s.slug)} className="group flex h-full items-start justify-between gap-4 py-4">
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-accent-text">{s.title}</h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-foreground-muted">{s.tagline}</p>
                </div>
                <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-muted group-hover:text-accent-text" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
