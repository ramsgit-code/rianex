// Página de «solicitud enviada» (/diagnostico/gracias, 18-dic-2026).
//
// Al enviarse bien, el formulario de consultoría lleva al visitante a una URL
// propia en vez de enseñar la confirmación en la misma página. Así Google Ads
// puede contar como conversión la visita a esa URL, que solo ocurre cuando hay
// un formulario enviado.
//
// Lo que la página necesita (el nombre y el contacto para rellenar la reserva
// de la cita, y el token del chat) viaja en el almacenamiento de sesión del
// navegador, nunca en la URL: se queda en el dispositivo del visitante y se
// borra al cerrar la pestaña. Sin ese dato la página no se enseña: quien entra
// escribiendo la dirección vuelve al formulario y no cuenta como solicitud
// (lo decide el script en línea de RootDocument, antes de cargar Analytics).

export const SOLICITUD_KEY = "rianex-solicitud";
export const GRACIAS_PATH = "/diagnostico/gracias";

export type Solicitud = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** Chat de precualificación: solo si /api/leads devolvió token. */
  chatToken?: string;
  /** Para el evento generate_lead (sin datos personales). */
  sector?: string;
  landing?: string;
  /** El evento generate_lead ya se mandó: no repetirlo al recargar. */
  contada?: boolean;
};

/** Devuelve false si el navegador no deja escribir (almacenamiento bloqueado). */
export function guardarSolicitud(s: Solicitud): boolean {
  try {
    window.sessionStorage.setItem(SOLICITUD_KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

export function leerSolicitud(): Solicitud | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(SOLICITUD_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Partial<Solicitud> | null;
    if (!s || typeof s.email !== "string") return null;
    return {
      firstName: typeof s.firstName === "string" ? s.firstName : "",
      lastName: typeof s.lastName === "string" ? s.lastName : "",
      email: s.email,
      phone: typeof s.phone === "string" ? s.phone : "",
      chatToken: typeof s.chatToken === "string" ? s.chatToken : undefined,
      sector: typeof s.sector === "string" ? s.sector : undefined,
      landing: typeof s.landing === "string" ? s.landing : undefined,
      contada: s.contada === true,
    };
  } catch {
    return null;
  }
}
