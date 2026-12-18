"use client";

import { useEffect, useState } from "react";
import { COOKIE_CONSENT_KEY, CONSENT_VALORES, consentAValor, type Consent } from "@/lib/consent-valores";

// Estado del aviso de cookies, compartido por todo lo que solo puede arrancar
// con permiso: Google Analytics y la medición de anuncios de Google Ads.

export { COOKIE_CONSENT_KEY };
export type { Consent };
export const COOKIE_CONSENT_EVENT = "rianex:cookie-consent";
/** Pide que el aviso vuelva a abrirse (botón de la política de cookies). */
export const COOKIE_OPEN_EVENT = "rianex:cookie-open";

/** null: el visitante todavía no ha elegido. */
export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    return raw && Object.prototype.hasOwnProperty.call(CONSENT_VALORES, raw) ? CONSENT_VALORES[raw] : null;
  } catch {
    // modo privado o almacenamiento bloqueado: sin permiso explicito
    return null;
  }
}

/** Borra las cookies propias cuyo nombre empieza por el prefijo (al retirar un permiso). */
function borrarCookies(prefijo: string) {
  try {
    const host = window.location.hostname;
    const dominios = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
    for (const par of document.cookie.split(";")) {
      const nombre = par.split("=")[0].trim();
      if (!nombre.startsWith(prefijo)) continue;
      for (const d of dominios) {
        document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? `; domain=${d}` : ""}`;
      }
    }
  } catch {
    /* noop */
  }
}

export function setConsent(c: Consent) {
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, consentAValor(c));
  } catch {
    /* noop */
  }

  // La etiqueta de Google (RootDocument) arranca con todo denegado; aqui se
  // levanta o se confirma la denegacion. Va en este modulo, y no en el
  // componente del aviso, para que quede un unico punto desde el que se propaga
  // la decision a todo lo que depende de ella.
  //
  // Publicidad son dos permisos de Consent Mode: guardar cookies de anuncios
  // (ad_storage) y mandar a Google el dato de la conversion (ad_user_data), que
  // es lo que hace falta para medir. ad_personalization (publicidad
  // personalizada, remarketing) no se concede nunca: no se le pide al visitante.
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
  w.gtag?.("consent", "update", {
    analytics_storage: c.analitica ? "granted" : "denied",
    ad_storage: c.publicidad ? "granted" : "denied",
    ad_user_data: c.publicidad ? "granted" : "denied",
  });

  // Quien retira un permiso se queda sin las cookies que se pusieron con él.
  if (!c.analitica) borrarCookies("_ga");
  if (!c.publicidad) {
    borrarCookies("_gcl_");
    borrarCookies("_gac_");
  }

  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: c }));
}

/**
 * Consentimiento actual, reactivo. Arranca en null tanto en el servidor como en
 * el primer render del cliente para que la hidratacion cuadre, y se rellena en
 * el efecto.
 */
export function useConsent(): Consent | null {
  const [consent, setConsentState] = useState<Consent | null>(null);

  useEffect(() => {
    setConsentState(getConsent());

    const onChange = (e: Event) => {
      setConsentState((e as CustomEvent<Consent>).detail);
    };

    window.addEventListener(COOKIE_CONSENT_EVENT, onChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onChange);
  }, []);

  return consent;
}
