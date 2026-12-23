"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { PantallaServicio } from "@/components/ui/Fotograma";

// Ficha de servicio (23-dic, Ramiro: «pon también las pantallas de producto en
// las fichas de servicio»). Antes del clic se ve la pantalla del producto,
// como en las listas; al pulsar se cambia por el vídeo, que arranca solo.
// El <video> está en el HTML desde el principio (oculto y sin precargar) y
// play() se llama dentro del clic, para que Safari deje arrancarlo con sonido.

type Props = {
  src: string;
  ui: string;
  poster: string;
  /** ISO 8601, p. ej. PT1M6S */
  duration: string;
  title: string;
  lang: "es" | "en";
};

function mmss(iso: string) {
  const m = /PT(?:(\d+)M)?(?:(\d+)S)?/.exec(iso);
  const s = Number(m?.[1] ?? 0) * 60 + Number(m?.[2] ?? 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function VideoProducto({ src, ui, poster, duration, title, lang }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  const ver = lang === "en" ? "Watch the video" : "Ver el vídeo";

  return (
    <div className="mt-3">
      <video
        ref={ref}
        controls
        playsInline
        preload="none"
        poster={poster}
        className={`aspect-video w-full rounded-lg bg-ink ${play ? "" : "hidden"}`}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!play && (
        <button
          type="button"
          onClick={() => {
            setPlay(true);
            ref.current?.play().catch(() => {});
          }}
          aria-label={`${ver}: ${title} (${mmss(duration)})`}
          className="group relative block w-full text-left"
        >
          <PantallaServicio
            src={ui}
            lang={lang}
            sizes="(min-width: 1024px) 560px, (min-width: 768px) 55vw, 100vw"
            eager
            label={`${ver} · ${mmss(duration)}`}
          />
          <span aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink/80 text-paper ring-1 ring-paper/25 backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
              <Play size={24} className="ml-1 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
