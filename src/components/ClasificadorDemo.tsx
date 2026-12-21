"use client";

import { useRef, useState } from "react";
import { Check, X } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { CORREOS, DESTINOS, type DestinoId } from "@/lib/clasificador-demo";

// Prueba del clasificador con diez correos ficticios. Sin IA y sin enviar nada:
// el lector elige adónde mandaría cada correo y después ve lo que haría el
// clasificador. Todo pasa en el navegador.

const T = {
  es: {
    inbox: "Bandeja de entrada",
    guess: "¿Adónde lo mandarías tú?",
    show: "Ver qué haría el clasificador",
    result: "Lo que hace el clasificador",
    also: "y también",
    review: "Lo revisa una persona antes de que cambie nada",
    noReview: "Pasa sin revisión",
    data: "Datos que saca",
    yours: "Tu respuesta",
    match: "Coincide",
    noMatch: "No coincide",
    score: (ok: number, n: number) => `Llevas ${n} de 10 · coincides en ${ok}`,
    next: "Siguiente correo",
  },
  en: {
    inbox: "Inbox",
    guess: "Where would you send it?",
    show: "See what the classifier would do",
    result: "What the classifier does",
    also: "and also",
    review: "A person reviews it before anything changes",
    noReview: "Goes through without review",
    data: "Data it extracts",
    yours: "Your answer",
    match: "Match",
    noMatch: "No match",
    score: (ok: number, n: number) => `${n} of 10 done · ${ok} match`,
    next: "Next email",
  },
} as const;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const OPCIONES = Object.keys(DESTINOS) as DestinoId[];

export function ClasificadorDemo({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [sel, setSel] = useState(0);
  const [respuestas, setRespuestas] = useState<Record<string, DestinoId | "ver">>({});
  const tracked = useRef(false);

  const correo = CORREOS[sel];
  const copy = correo[lang];
  const respuesta = respuestas[correo.id];
  const visto = respuesta !== undefined;
  const acierta = (id: string, r: DestinoId | "ver" | undefined) => {
    const c = CORREOS.find((x) => x.id === id)!;
    return r === c.destino || (c.tambien !== undefined && r === c.tambien);
  };
  const hechos = Object.keys(respuestas).length;
  const aciertos = Object.entries(respuestas).filter(([id, r]) => acierta(id, r)).length;

  const responder = (r: DestinoId | "ver") => {
    setRespuestas((prev) => ({ ...prev, [correo.id]: r }));
    if (!tracked.current) {
      tracked.current = true;
      window.gtag?.("event", "clasificador_demo_uso", { idioma: lang });
    }
  };

  return (
    <div className="grid border border-border bg-card lg:grid-cols-[18rem_1fr]">
      <div className="border-b border-border lg:border-b-0 lg:border-r">
        <p className="eyebrow px-4 pt-4">{t.inbox}</p>
        <ol className="mt-2 flex flex-col">
          {CORREOS.map((c, i) => {
            const r = respuestas[c.id];
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => setSel(i)}
                  aria-current={i === sel ? "true" : undefined}
                  className={`flex w-full items-start gap-3 border-l-2 px-4 py-2.5 text-left text-sm transition-colors ${
                    i === sel ? "border-accent bg-background" : "border-transparent hover:bg-background/60"
                  }`}
                >
                  <span className="mt-0.5 w-5 shrink-0 font-display text-[12px] font-bold tabular-nums text-foreground-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-semibold text-foreground">{c[lang].subject}</span>
                    <span className="block truncate text-xs text-foreground-muted">{c[lang].from}</span>
                  </span>
                  {r !== undefined &&
                    (r === "ver" ? null : acierta(c.id, r) ? (
                      <Check size={15} className="mt-0.5 shrink-0 text-accent-text" aria-label={t.match} />
                    ) : (
                      <X size={15} className="mt-0.5 shrink-0 text-foreground-muted" aria-label={t.noMatch} />
                    ))}
                </button>
              </li>
            );
          })}
        </ol>
        <p className="border-t border-border px-4 py-3 text-xs text-foreground-muted" aria-live="polite">
          {t.score(aciertos, hechos)}
        </p>
      </div>

      <div className="flex flex-col p-5 sm:p-8">
        <p className="text-xs text-foreground-muted">{copy.from}</p>
        <h3 className="mt-1 h-card text-foreground">{copy.subject}</h3>
        <p className="mt-4 whitespace-pre-line border-l-2 border-border pl-4 leading-relaxed text-foreground">{copy.body}</p>

        {!visto ? (
          <div className="mt-8">
            <p className="font-semibold text-foreground">{t.guess}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {OPCIONES.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => responder(d)}
                  className="border border-border px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-accent hover:text-accent-text"
                >
                  {DESTINOS[d][lang]}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => responder("ver")}
              className="mt-4 text-sm font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text"
            >
              {t.show}
            </button>
          </div>
        ) : (
          <div className="mt-8" aria-live="polite">
            {respuesta !== "ver" && (
              <p className="text-sm text-foreground-muted">
                {t.yours}: <span className="font-semibold text-foreground">{DESTINOS[respuesta][lang]}</span>{" "}
                · {acierta(correo.id, respuesta) ? t.match : t.noMatch}
              </p>
            )}
            <p className="eyebrow mt-4">{t.result}</p>
            <p className="mt-2 font-display text-lg font-bold text-accent-text">
              {DESTINOS[correo.destino][lang]}
              {correo.tambien && (
                <span className="text-foreground">
                  {" "}
                  {t.also} {DESTINOS[correo.tambien][lang]}
                </span>
              )}
            </p>
            <p className="mt-2 leading-relaxed text-foreground">{copy.action}</p>
            <p className="mt-3 text-sm text-foreground-muted">{correo.revision ? t.review : t.noReview}</p>
            <p className="eyebrow mt-5">{t.data}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {copy.data.map((x) => (
                <li key={x} className="border border-border bg-background px-2.5 py-1 font-mono text-[12px] text-foreground">
                  {x}
                </li>
              ))}
            </ul>
            {sel < CORREOS.length - 1 && (
              <button type="button" onClick={() => setSel(sel + 1)} className="btn-secondary mt-6">
                {t.next}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
