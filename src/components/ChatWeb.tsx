"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { usePath } from "@/components/use-path";

// Chat de la web: el bot de Go High Level («Asistente de Rianex», 28-dic-2026).
//
// El widget es de un tercero y pesa, así que no se pide nada hasta que el
// visitante lo abre: primero ve este botón, que es nuestro; al pulsarlo, una
// tarjeta le dice que habla con una IA y que GoHighLevel guarda datos en su
// navegador; y solo si pulsa «Abrir el chat» se carga. Ese clic, con el aviso
// delante, es el permiso: no depende del aviso de cookies. Una vez cargado, el botón del
// propio widget ocupa el sitio del nuestro.

const WIDGET_ID = "6a61153502d958a92e448ae7";
const LOADER = "https://widgets.leadconnectorhq.com/loader.js";
const RESOURCES = "https://widgets.leadconnectorhq.com/chat-widget/loader.js";
const ESPERA_MS = 15000;

type Estado = "cerrado" | "aviso" | "cargando" | "error" | "abierto";
type LeadConnector = { chatWidget?: { openWidget?: () => void } };

const T = {
  es: {
    boton: "Pregunta a la IA",
    titulo: "Asistente de IA de Rianex",
    texto: "Resuelve dudas sobre servicios y precios y te da cita. Es una IA, no una persona. El chat es de GoHighLevel, que guarda la conversación y pone sus propias cookies.",
    info: "Más info",
    abrir: "Abrir el chat",
    cargando: "Abriendo…",
    error: "No se ha podido abrir el chat. Escríbenos a hola@rianex.es.",
    cerrar: "Cerrar",
  },
  en: {
    boton: "Ask our AI",
    titulo: "Rianex AI assistant",
    texto: "It answers questions about services and pricing and books your call. It is an AI, not a person. The chat runs on GoHighLevel, which stores the conversation and sets its own cookies.",
    info: "Learn more",
    abrir: "Open the chat",
    cargando: "Opening…",
    error: "The chat could not be opened. Write to us at hola@rianex.es.",
    cerrar: "Close",
  },
} as const;

/** En el formulario no sale: ahí solo competiría con él. */
function sinChat(path: string): boolean {
  return /^(\/en)?\/diagnostico(\/|$)/.test(path);
}

export function ChatWeb() {
  const { lang } = useLang();
  const t = T[lang];
  const oculto = sinChat(usePath());
  const [estado, setEstado] = useState<Estado>("cerrado");

  // El widget cuelga del <body>, fuera de React: al navegar al formulario se
  // esconde con CSS (globals.css) y vuelve al salir.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-sin-chat", oculto);
  }, [oculto]);

  const abrir = () => {
    setEstado("cargando");
    const plazo = window.setTimeout(() => setEstado("error"), ESPERA_MS);
    window.addEventListener(
      "LC_chatWidgetLoaded",
      () => {
        window.clearTimeout(plazo);
        (window as typeof window & { leadConnector?: LeadConnector }).leadConnector?.chatWidget?.openWidget?.();
        setEstado("abierto");
      },
      { once: true }
    );
    const script = document.createElement("script");
    script.src = LOADER;
    script.async = true;
    script.dataset.resourcesUrl = RESOURCES;
    script.dataset.widgetId = WIDGET_ID;
    script.onerror = () => {
      window.clearTimeout(plazo);
      setEstado("error");
    };
    document.body.appendChild(script);
    window.gtag?.("event", "chat_web_abrir", { idioma: lang });
  };

  if (oculto || estado === "abierto") return null;

  if (estado === "cerrado") {
    return (
      <button
        type="button"
        onClick={() => setEstado("aviso")}
        className="chat-web fixed bottom-4 right-4 z-40 flex h-12 items-center gap-2 border border-foreground/40 bg-surface px-3.5 text-sm font-semibold text-foreground transition-colors hover:border-accent"
      >
        <MessageCircle size={18} aria-hidden className="text-accent-text" />
        <span className="sr-only sm:not-sr-only">{t.boton}</span>
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label={t.titulo}
      className="chat-web fixed bottom-4 right-4 z-40 w-[calc(100vw-2rem)] max-w-[20rem] border border-foreground/25 border-t-2 border-t-accent bg-surface p-4"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="font-semibold text-foreground">{t.titulo}</p>
        {estado !== "cargando" && (
          <button
            type="button"
            onClick={() => setEstado("cerrado")}
            aria-label={t.cerrar}
            className="-mr-2 -mt-2 flex h-9 w-9 shrink-0 items-center justify-center text-foreground-muted hover:text-foreground"
          >
            <X size={18} aria-hidden />
          </button>
        )}
      </div>
      <p role="status" className="mt-1 text-sm leading-snug text-foreground-muted">
        {estado === "error" ? (
          t.error
        ) : (
          <>
            {t.texto}{" "}
            <Link href={lang === "en" ? "/en/cookies" : "/cookies"} className="text-accent-text underline underline-offset-2">
              {t.info}
            </Link>
          </>
        )}
      </p>
      {estado !== "error" && (
        <button
          type="button"
          autoFocus
          onClick={abrir}
          disabled={estado === "cargando"}
          className="btn-primary mt-3 min-h-[2.5rem] w-full px-3 py-2 text-sm"
        >
          {estado === "cargando" ? t.cargando : t.abrir}
        </button>
      )}
    </div>
  );
}
