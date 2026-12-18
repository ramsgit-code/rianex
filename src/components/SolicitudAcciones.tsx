"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { ChatPrecualificacion } from "@/components/ChatPrecualificacion";
import { getForm } from "@/lib/formContent";
import type { Lang } from "@/lib/i18n";
import type { Solicitud } from "@/lib/solicitud";

/**
 * Enlace al calendario de GHL con los datos del lead como parámetros, para
 * que su formulario de reserva salga ya relleno (solo confirmar).
 */
function calendarUrl(s: Solicitud | null): string {
  const base = process.env.NEXT_PUBLIC_CALENDAR_URL || "#";
  if (!s || base === "#") return base;
  const params = new URLSearchParams({
    first_name: s.firstName,
    last_name: s.lastName,
    email: s.email,
    phone: s.phone,
  });
  return `${base}${base.includes("?") ? "&" : "?"}${params.toString()}`;
}

/**
 * Lo que se ofrece después de enviar la consultoría: reservar el hueco en el
 * calendario y, si hay token, adelantar el caso por chat. Lo usan la página de
 * «solicitud enviada» y la confirmación en línea del formulario, que solo
 * aparece si el navegador no deja guardar los datos para esa página.
 */
export function SolicitudAcciones({
  solicitud,
  lang,
  centrado = false,
}: {
  solicitud: Solicitud | null;
  lang: Lang;
  centrado?: boolean;
}) {
  const f = getForm(lang);
  const [chatOpen, setChatOpen] = useState(false);
  const chatToken = solicitud?.chatToken;

  return (
    <>
      <a
        href={calendarUrl(solicitud)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => window.gtag?.("event", "diagnostico_agendar", { idioma: lang })}
        className="btn-primary px-8 py-3 text-base"
      >
        {f.success.button} <ArrowRight size={16} />
      </a>
      <p className={centrado ? "mt-4 text-xs text-muted" : "mt-4 text-sm text-muted"}>{f.success.note}</p>
      {chatToken && (
        <div className={`mt-10 max-w-xl border-t border-border pt-8 ${centrado ? "mx-auto" : ""}`}>
          {chatOpen ? (
            <ChatPrecualificacion token={chatToken} lang={lang} name={solicitud?.firstName ?? ""} />
          ) : (
            <>
              <p className="text-foreground-muted">{f.success.chatBody}</p>
              <button type="button" onClick={() => setChatOpen(true)} className="btn-secondary mt-5">
                {f.success.chatButton}
              </button>
              <p className="mt-3 text-xs text-muted">{f.success.chatHint}</p>
            </>
          )}
        </div>
      )}
    </>
  );
}
