import { OFERTAS, type Oferta } from "@/lib/ofertas";

// Qué oferta cerrada (con precio publicado en /ofertas) corresponde a cada
// sector y a cada servicio. Sirve para que la página del sector o del
// servicio enseñe precio y enlace a la oferta, en vez de dejar /ofertas
// aislada: es el dato que comparan Google y los asistentes de IA.
//
// Solo se enlaza cuando la oferta es de verdad ese trabajo. Donde no hay
// oferta cerrada equivalente (eventos, academias, negocios con cita,
// generador de propuestas…) no se inventa una: la vista enseña el precio
// de partida general y enlaza a /ofertas.

export const OFERTAS_POR_SECTOR: Record<string, string[]> = {
  "agencias-de-marketing": ["auditoria-agentes-ia", "auditoria-gasto-ia", "revision-independiente-ia", "outbound-linkedin-listas"],
  clinicas: ["recepcion-whatsapp-clinicas"],
  inmobiliarias: ["leads-portales-inmobiliarias"],
  "asesorias-gestorias": ["clasificador-correo-ia"],
  "industria-logistica": ["app-interna-hoja-de-calculo", "clasificador-correo-ia"],
};

export const OFERTAS_POR_SERVICIO: Record<string, string[]> = {
  "agente-ia-whatsapp": ["recepcion-whatsapp-clinicas"],
  "automatizacion-procesos-ia": ["clasificador-correo-ia"],
  "outbound-linkedin": ["outbound-linkedin-listas"],
  "embudo-de-captacion": ["leads-portales-inmobiliarias"],
  "ia-selectiva": ["auditoria-gasto-ia"],
  "asesoramiento-ia": ["revision-independiente-ia"],
  "desarrollo-software-a-medida": ["app-interna-hoja-de-calculo"],
};

export function ofertasDe(slugs: string[] | undefined): Oferta[] {
  if (!slugs?.length) return [];
  return slugs
    .map((slug) => OFERTAS.find((o) => o.slug === slug))
    .filter((o): o is Oferta => o !== undefined);
}
