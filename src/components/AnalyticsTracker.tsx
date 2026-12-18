"use client";

import { useEffect } from "react";
import { usePath } from "@/components/use-path";
import { aiSource, visitReferrer } from "@/lib/ai-sources";

// La visita que llega desde un asistente de IA se avisa a GA4 una sola vez
// por carga de la pagina. Va en memoria y no en sessionStorage para no
// escribir nada en el navegador antes del consentimiento.
//
// Hasta el 18-dic-2026 este componente tambien guardaba cada visita en la
// base de datos para el panel de admin; el panel se quito y la analitica es
// solo GA4.
let aiReferralSent = false;

export function AnalyticsTracker() {
  const pathname = usePath();

  useEffect(() => {
    if (aiReferralSent) return;
    const referrer = visitReferrer(document.referrer, window.location.search);

    // GA4 respeta el Consent Mode por su cuenta: sin permiso manda un ping
    // sin cookies, asi que el evento no espera al consentimiento.
    const ai = aiSource(referrer);
    if (ai) {
      aiReferralSent = true;
      const w = window as typeof window & { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "ai_referral", { ai_source: ai });
    }
  }, [pathname]);

  return null;
}
