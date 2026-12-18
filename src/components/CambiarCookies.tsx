"use client";

import { COOKIE_OPEN_EVENT } from "@/lib/consent";

/**
 * Botón de la política de cookies para cambiar la elección o retirar el
 * permiso: vuelve a abrir el aviso con lo que el visitante tenía elegido.
 */
export function CambiarCookies({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(COOKIE_OPEN_EVENT))}
      className="btn-secondary mb-3 mt-1"
    >
      {label}
    </button>
  );
}
