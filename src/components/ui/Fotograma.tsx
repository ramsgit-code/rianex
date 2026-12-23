import Image from "next/image";
import { Play } from "lucide-react";

// Servicios y casos no enseñan la misma imagen (23-dic, Ramiro: «que se
// diferencie bien»). Antes las dos eran la carátula del vídeo, con la misma
// plantilla oscura, y no se distinguía un servicio de un caso.
//
// Servicio: la pantalla del producto (el chat, el CRM, la propuesta...),
// recortada del vídeo, en 4:3 y con rótulo neutro «Así funciona».
// Caso: la carátula del vídeo con el logo del cliente, en 16:9 y con el
// rótulo amarillo «Caso real». El amarillo queda para lo que es prueba.

type Idioma = "es" | "en";

const ROTULO = {
  es: { servicio: "Así funciona", caso: "Caso real" },
  en: { servicio: "How it works", caso: "Real case" },
} as const;

type Props = {
  src: string;
  lang: Idioma;
  sizes: string;
  eager?: boolean;
  className?: string;
};

type PropsPantalla = Props & {
  /** Rótulo propio (la ficha pone «Ver el vídeo · 0:56»); sin él, «Así funciona». */
  label?: React.ReactNode;
};

export function PantallaServicio({ src, lang, sizes, eager = false, className = "", label }: PropsPantalla) {
  return (
    <span className={`media aspect-[4/3] w-full ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-ink/85 px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-paper">
        <Play size={10} aria-hidden className="fill-current" />
        {label ?? ROTULO[lang].servicio}
      </span>
    </span>
  );
}

export function FotogramaCaso({ src, lang, sizes, eager = false, className = "" }: Props) {
  return (
    <span className={`media aspect-video w-full ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-accent px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-[0.12em] text-ink">
        <Play size={10} aria-hidden className="fill-current" />
        {ROTULO[lang].caso}
      </span>
    </span>
  );
}

// Rótulo de tipo sobre el titular de una ficha y donde un caso aparece dentro
// de una página de servicio o de sector.
export function RotuloCaso({ lang, children }: { lang: Idioma; children?: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="text-accent-text">{ROTULO[lang].caso}</span>
      {children ? <> · {children}</> : null}
    </span>
  );
}
