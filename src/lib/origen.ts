import { z } from "zod";

// De dónde viene un lead: la landing en la que rellenó el formulario (si fue
// en una de /l/<servicio>) y los parámetros UTM de la campaña. Viaja con el
// formulario, se guarda en el payload del lead y se convierte en etiquetas de
// GoHighLevel ("landing-<servicio>", "utm-<fuente>") para filtrar sin crear
// campos personalizados nuevos.

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const utm = z.string().trim().max(100).optional();

export const origenSchema = z
  .object({
    landing: z
      .string()
      .regex(/^[a-z0-9-]{1,60}$/)
      .optional(),
    utm_source: utm,
    utm_medium: utm,
    utm_campaign: utm,
    utm_content: utm,
    utm_term: utm,
  })
  .optional();

export type Origen = z.infer<typeof origenSchema>;

/** Origen del navegador: la landing (si la hay) y las UTM de la URL actual. */
export function leerOrigen(landing?: string): Origen {
  if (typeof window === "undefined") return landing ? { landing } : undefined;
  const q = new URLSearchParams(window.location.search);
  const o: Record<string, string> = {};
  if (landing) o.landing = landing;
  for (const k of UTM_KEYS) {
    const v = q.get(k);
    if (v) o[k] = v.slice(0, 100);
  }
  return Object.keys(o).length ? (o as Origen) : undefined;
}

const limpia = (v: string) =>
  v
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

// Grupo de interés de cada landing. Elige el primer correo de seguimiento en
// GoHighLevel («RX · Seguimiento 1 según el servicio»): allí una condición con
// varias etiquetas las exige todas, así que cada rama mira una sola. Una landing
// sin grupo recibe el correo general.
export const INTERES: Record<string, string> = {
  "agente-ia-whatsapp": "atencion",
  "embudo-de-captacion": "atencion",
  clinicas: "atencion",
  inmobiliarias: "atencion",
  "negocios-con-cita": "atencion",
  "outbound-b2b": "prospeccion",
  "outbound-linkedin": "prospeccion",
  "cold-calling": "prospeccion",
  "implementacion-crm-gohighlevel": "crm",
  "integracion-gohighlevel-hubspot": "crm",
  "migracion-a-gohighlevel": "crm",
  "email-marketing": "crm",
  "automatizacion-procesos-ia": "procesos",
  "generador-de-propuestas": "procesos",
  "desarrollo-software-a-medida": "procesos",
  "ia-selectiva": "procesos",
  "agencias-de-marketing": "procesos",
  "empresas-de-eventos": "procesos",
  "kit-ia": "equipo",
  "formacion-ia-empresas": "equipo",
  "asesoramiento-ia": "equipo",
  "creacion-de-webs": "web",
  "agencia-geo": "web",
  "control-con-camaras-ia": "camaras",
  "camaras-ia-restaurantes": "camaras",
  "camaras-ia-parkings": "camaras",
  "camaras-ia-tiendas": "camaras",
  "camaras-ia-supermercados": "camaras",
  "camaras-ia-limpieza": "camaras",
  "camaras-ia-almacenes": "camaras",
  "camaras-ia-talleres": "camaras",
};

/** Etiquetas de GoHighLevel para el origen. Vacío si no hay origen. */
export function origenTags(o: Origen): string[] {
  if (!o) return [];
  const tags: string[] = [];
  if (o.landing) {
    tags.push(`landing-${o.landing}`);
    const interes = INTERES[o.landing];
    if (interes) tags.push(`interes-${interes}`);
  }
  if (o.utm_source) {
    const s = limpia(o.utm_source);
    if (s) tags.push(`utm-${s}`);
  }
  return tags;
}
