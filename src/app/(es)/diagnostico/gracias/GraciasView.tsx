"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { SolicitudAcciones } from "@/components/SolicitudAcciones";
import { getForm } from "@/lib/formContent";
import { guardarSolicitud, leerSolicitud, type Solicitud } from "@/lib/solicitud";

/**
 * Página a la que llega quien acaba de enviar el formulario de consultoría.
 * Es la que Google Ads cuenta como conversión, así que solo se enseña con una
 * solicitud recién enviada en esta pestaña (ver @/lib/solicitud).
 */
export function GraciasView() {
  const { lang, localize } = useLang();
  const f = getForm(lang);
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);

  useEffect(() => {
    const s = leerSolicitud();
    if (!s) {
      // Entrada directa por una navegación de cliente. En una carga normal ya
      // lo ha resuelto el script en línea del <head> antes de pintar nada.
      window.location.replace(localize("/diagnostico"));
      return;
    }
    setSolicitud(s);
    if (!s.contada) {
      // Conversión principal de la web (evento recomendado de GA4, marcado
      // como evento clave). Sin datos personales: solo sector e idioma. Si el
      // visitante no aceptó cookies, Consent Mode lo manda sin identificador.
      window.gtag?.("event", "generate_lead", {
        sector: s.sector,
        idioma: lang,
        ...(s.landing ? { landing: s.landing } : {}),
      });
      guardarSolicitud({ ...s, contada: true });
    }
    // Solo al entrar: el idioma y las rutas no cambian sin cambiar de página.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageShell tag="" title={f.success.title} description={f.success.body}>
      <SolicitudAcciones solicitud={solicitud} lang={lang} />
    </PageShell>
  );
}
