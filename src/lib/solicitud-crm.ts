import {
  addContactNote,
  createOpportunity,
  removeContactTags,
  upsertContact,
  type GHLContactPayload,
} from "@/lib/ghl";

// Registro de una solicitud de consultoría en Go High Level (28-dic-2026).
//
// GHL es el único sitio donde se guardan: la base de datos propia (Supabase)
// se quitó porque solo tenía una copia y, al pausarse, tumbaba el formulario.
// Por eso, si el contacto o la oportunidad no entran, esto lanza un error y
// quien llama se lo dice a la persona: nunca se confirma algo que no ha llegado.

const CAMPOS: [string, string][] = [
  ["nombre", "Nombre"],
  ["empresa", "Empresa"],
  ["email", "Email"],
  ["telefono", "Teléfono"],
  ["web", "Web"],
  ["pais", "País"],
  ["sector", "Sector"],
  ["tipo_negocio", "Tipo de negocio"],
  ["tamano_equipo", "Tamaño del equipo"],
  ["volumen_leads", "Leads al mes"],
  ["crm_actual", "CRM actual"],
  ["usa_whatsapp", "WhatsApp para ventas"],
  ["tiempo_propuesta", "Tiempo en enviar una propuesta"],
  ["problema_principal", "Problema principal"],
  ["objetivo", "Objetivos"],
  ["urgencia", "Urgencia"],
  ["presupuesto", "Presupuesto"],
  ["como_conociste", "Cómo nos conoció"],
  ["notas", "Notas"],
];

/**
 * Nota con la solicitud tal y como se envió y la prueba del consentimiento.
 * El art. 7.1 RGPD exige poder acreditarlo: cuándo se dio y contra qué versión
 * de la política.
 */
export function notaSolicitud(datos: Record<string, unknown>): string {
  const lineas = CAMPOS.map(([clave, etiqueta]) => {
    const v = datos[clave];
    const texto = Array.isArray(v) ? v.join(", ") : typeof v === "string" ? v.trim() : "";
    return texto ? `${etiqueta}: ${texto}` : null;
  }).filter(Boolean);
  return [
    "Solicitud de consultoría (web)",
    "",
    ...lineas,
    "",
    `Consentimiento: aceptó la política de privacidad (versión ${datos.consent_version}) el ${datos.consent_at}.`,
  ].join("\n");
}

/** Un reintento si GHL responde con límite de peticiones o error suyo. */
async function conReintento<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (!/^GHL (429|5\d\d) /.test(err instanceof Error ? err.message : "")) throw err;
    await new Promise((r) => setTimeout(r, 800));
    return fn();
  }
}

/** Contacto, nota y oportunidad. Devuelve el id del contacto. */
export async function registrarSolicitud(s: {
  contacto: GHLContactPayload;
  datos: Record<string, unknown>;
  camposOportunidad: { id: string; field_value: string }[];
}): Promise<string> {
  // Upsert: actualiza el MISMO contacto creado en la captura parcial (match por
  // email/teléfono), sin duplicarlo y conservando las etiquetas que tuviera.
  const res = await conReintento(() => upsertContact(s.contacto, ["lead-incompleto"]));
  const contactId: string | undefined = res?.contact?.id;
  if (!contactId) throw new Error("GHL no devolvió el id del contacto");

  await removeContactTags(contactId, ["lead-incompleto"]).catch(() => {});

  // La nota va antes que la oportunidad: si esta falla, las respuestas ya están
  // en la ficha. Que falle la nota no impide registrar la solicitud.
  await conReintento(() => addContactNote(contactId, notaSolicitud(s.datos))).catch((err) =>
    console.error("[solicitud] nota", err)
  );

  // Crear la oportunidad es lo que dispara «New lead»: el aviso a Ramiro y el
  // correo de bienvenida.
  await conReintento(() =>
    createOpportunity({
      name: `${s.datos.nombre} — ${s.datos.empresa}`,
      pipelineId: process.env.GHL_PIPELINE_ID!,
      pipelineStageId: process.env.GHL_STAGE_NUEVO_LEAD!,
      contactId,
      status: "open",
      customFields: s.camposOportunidad,
    })
  );
  return contactId;
}
