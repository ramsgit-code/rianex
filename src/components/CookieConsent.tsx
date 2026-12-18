"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { setConsent, getConsent, COOKIE_OPEN_EVENT, type Consent } from "@/lib/consent";

// Se reexportan porque los importaba media web antes de que el estado del
// aviso viviera en @/lib/consent.
export { COOKIE_CONSENT_KEY, COOKIE_CONSENT_EVENT } from "@/lib/consent";

const copy = {
  es: {
    label: "Aviso de cookies",
    text: "Usamos cookies técnicas. Si aceptas, también las de Google: Analytics, para medir las visitas, y Ads, para saber si nuestros anuncios traen solicitudes.",
    link: "Más info",
    choose: "Elegir",
    analytics: "Analítica: medir las visitas (Google Analytics)",
    ads: "Publicidad: medir nuestros anuncios (Google Ads)",
    accept: "Aceptar",
    reject: "Rechazar",
    save: "Guardar",
  },
  en: {
    label: "Cookie notice",
    text: "We use technical cookies. If you accept, we also use Google's: Analytics, to measure visits, and Ads, to see whether our ads bring in requests.",
    link: "Learn more",
    choose: "Choose",
    analytics: "Analytics: measure visits (Google Analytics)",
    ads: "Advertising: measure our ads (Google Ads)",
    accept: "Accept",
    reject: "Reject",
    save: "Save",
  },
} as const;

// Aviso pequeño abajo a la derecha (en móvil, barra abajo): a la izquierda
// tapaba el email del hero. No bloquea el scroll ni roba el foco. Mientras
// el visitante no elige, Google sigue denegado (Consent Mode en RootDocument).
//
// Dos finalidades desde el 18-dic-2026 (analítica y medición de anuncios):
// «Aceptar» concede las dos, «Rechazar» ninguna y «Elegir» despliega una
// casilla por finalidad, sin marcar. El botón de la política de cookies
// (CambiarCookies) lo vuelve a abrir con lo que el visitante tenía elegido.
export function CookieConsent() {
  const { lang } = useLang();
  const t = copy[lang];
  const [visible, setVisible] = useState(false);
  const [eligiendo, setEligiendo] = useState(false);
  const [elegido, setElegido] = useState<Consent>({ analitica: false, publicidad: false });

  useEffect(() => {
    if (!getConsent()) setVisible(true);
    const reabrir = () => {
      setElegido(getConsent() ?? { analitica: false, publicidad: false });
      setEligiendo(true);
      setVisible(true);
    };
    window.addEventListener(COOKIE_OPEN_EVENT, reabrir);
    return () => window.removeEventListener(COOKIE_OPEN_EVENT, reabrir);
  }, []);

  // globals.css reserva al final de la página la altura del aviso para que no
  // tape el pie mientras está abierto.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.setAttribute("data-cookie-banner", eligiendo ? "eligiendo" : "visible");
    else root.removeAttribute("data-cookie-banner");
    return () => root.removeAttribute("data-cookie-banner");
  }, [visible, eligiendo]);

  const decide = (c: Consent) => {
    setConsent(c);
    setVisible(false);
    setEligiendo(false);
  };

  if (!visible) return null;

  const casilla = "mt-0.5 h-4 w-4 shrink-0 accent-accent";

  // La entrada es una animacion CSS (.cookie-in, en globals.css).
  return (
    <div
      role="region"
      aria-label={t.label}
      className="cookie-in fixed inset-x-2 bottom-2 z-[70] border border-foreground/25 border-t-2 border-t-accent bg-surface p-3 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[22rem] sm:p-4"
    >
      <p className="text-[13px] leading-snug text-foreground-muted sm:text-sm">
        {t.text}{" "}
        <Link href={lang === "en" ? "/en/cookies" : "/cookies"} className="text-accent-text underline underline-offset-2">
          {t.link}
        </Link>
        {!eligiendo && (
          <>
            {" · "}
            <button
              type="button"
              onClick={() => setEligiendo(true)}
              className="text-accent-text underline underline-offset-2"
            >
              {t.choose}
            </button>
          </>
        )}
      </p>
      {eligiendo && (
        <fieldset className="mt-3 flex flex-col gap-2 border-t border-border pt-3 text-[13px] leading-snug text-foreground sm:text-sm">
          <legend className="sr-only">{t.choose}</legend>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={elegido.analitica}
              onChange={(e) => setElegido((v) => ({ ...v, analitica: e.target.checked }))}
              className={casilla}
            />
            <span>{t.analytics}</span>
          </label>
          <label className="flex items-start gap-2">
            <input
              type="checkbox"
              checked={elegido.publicidad}
              onChange={(e) => setElegido((v) => ({ ...v, publicidad: e.target.checked }))}
              className={casilla}
            />
            <span>{t.ads}</span>
          </label>
        </fieldset>
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => decide({ analitica: false, publicidad: false })}
          className="btn-secondary min-h-[2.5rem] w-full px-3 py-2 text-sm"
        >
          {t.reject}
        </button>
        <button
          type="button"
          onClick={() => decide(eligiendo ? elegido : { analitica: true, publicidad: true })}
          className="btn-primary min-h-[2.5rem] w-full px-3 py-2 text-sm"
        >
          {eligiendo ? t.save : t.accept}
        </button>
      </div>
    </div>
  );
}
