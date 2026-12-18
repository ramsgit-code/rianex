// Decisión del aviso de cookies tal como se guarda en el navegador.
//
// Módulo sin "use client" a propósito: lo leen el aviso (@/lib/consent) y el
// script en línea de RootDocument, que aplica la decisión antes de que cargue
// la etiqueta de Google. Así la correspondencia entre lo guardado y lo
// permitido está escrita una sola vez.

export const COOKIE_CONSENT_KEY = "rianex-cookie-consent";

/** Lo que el visitante ha permitido, por finalidad. */
export type Consent = {
  /** Google Analytics: medir las visitas. */
  analitica: boolean;
  /** Google Ads: saber si un anuncio trae una solicitud. Nunca publicidad personalizada. */
  publicidad: boolean;
};

export const CONSENT_VALORES: Record<string, Consent> = {
  all: { analitica: true, publicidad: true },
  analytics: { analitica: true, publicidad: false },
  ads: { analitica: false, publicidad: true },
  rejected: { analitica: false, publicidad: false },
  // Decisiones anteriores al 18-dic-2026, cuando «Aceptar» solo hablaba de
  // Google Analytics: siguen valiendo para la analítica y no se extienden a la
  // publicidad, que no se les llegó a preguntar.
  accepted: { analitica: true, publicidad: false },
};

export function consentAValor(c: Consent): string {
  if (c.analitica && c.publicidad) return "all";
  if (c.analitica) return "analytics";
  if (c.publicidad) return "ads";
  return "rejected";
}
