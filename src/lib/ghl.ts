// GoHighLevel API v2
// https://highlevel.stoplight.io/docs/integrations

const GHL_API_KEY = process.env.GHL_API_KEY!;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID!;
const GHL_BASE_URL = "https://services.leadconnectorhq.com";

// ─── Opportunity custom field IDs (created once, stable forever) ──────────────
const OPP_FIELDS = {
  sector:             "ILDbsVEh6od6MJVII6oW",
  tipo_negocio:       "A2UjVb5Kt7HhGcwhCIHW",
  tamano_equipo:      "MVzlQ8W1TZQ2ksXMvVtp",
  volumen_leads:      "zoxT5vU9qQmpKOVXEfV7",
  crm_actual:         "spOahcIeVsvlqtG96tfC",
  usa_whatsapp:       "8KG5VT0jhrY6JYUHpGys",
  tiempo_propuesta:   "w6ejaMdnWvV7Yz03HAFO",
  problema_principal: "79KsdRBBvQjVBSjr6lj2",
  objetivos:          "Rnfk0yksNzmWdAEVDLfx",
  urgencia:           "BkqOkyDhjvKFs7NQ0FL7",
  presupuesto:        "cUKhFWVjHjLzFkGDq8l5",
  pais:               "72EfbndFsWh6EIUB5VGe",
  como_conociste:     "fbPfyHZH4dmRmSvana5P",
  notas:              "Po2l4Wy3YHbiIGJXgill",
  lead_score:         "fNL28BSYx01ywetdxnNu",
  lead_tier:          "j94ZI6j12pGLi2EGwKJY",
};

export interface GHLContactPayload {
  firstName: string;
  lastName?: string;
  email: string;
  phone: string;
  companyName?: string;
  website?: string;
  source?: string;
  tags?: string[];
  customField?: { id: string; field_value: string }[];
}

export interface GHLOpportunityPayload {
  name: string;
  pipelineId: string;
  pipelineStageId: string;
  contactId: string;
  status: "open" | "won" | "lost" | "abandoned";
  customFields?: { id: string; field_value: string }[];
}

async function ghlFetch(path: string, options: RequestInit) {
  if (!GHL_API_KEY || !GHL_LOCATION_ID) {
    throw new Error("GHL env vars missing: GHL_API_KEY or GHL_LOCATION_ID not set");
  }

  const res = await fetch(`${GHL_BASE_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${GHL_API_KEY}`,
      "Content-Type": "application/json",
      Version: "2021-07-28",
      ...options.headers,
    },
  });

  const body = await res.text();

  if (!res.ok) {
    throw new Error(`GHL ${res.status} ${path}: ${body}`);
  }

  return JSON.parse(body);
}

// Etiquetas del contacto que /contacts/upsert va a actualizar, buscándolo con
// su mismo criterio: primero por email y, si no, por teléfono. Devuelve null si
// no existe o si la consulta falla (entonces el upsert se comporta como antes).
async function existingTags(email: string, phone: string): Promise<string[] | null> {
  const buscar = async (q: Record<string, string>) => {
    const params = new URLSearchParams({ locationId: GHL_LOCATION_ID, ...q });
    const json = await ghlFetch(`/contacts/search/duplicate?${params.toString()}`, { method: "GET" });
    return json?.contact ?? null;
  };
  try {
    const numero = phone.replace(/[^\d+]/g, "");
    const contact =
      (await buscar({ email })) ?? (numero.startsWith("+") ? await buscar({ number: numero }) : null);
    return contact && Array.isArray(contact.tags) ? (contact.tags as string[]) : null;
  } catch (err) {
    console.error("[ghl] no se pudieron leer las etiquetas del contacto", err);
    return null;
  }
}

// Upsert: crea o ACTUALIZA el contacto haciendo match por email/teléfono.
// Evita duplicados aunque el contacto ya exista (p. ej. de la captura parcial).
//
// Ojo con las etiquetas: /contacts/upsert SUSTITUYE todas las del contacto por
// las que recibe. Si el contacto ya estaba en el CRM (un cliente, alguien con
// una propuesta, un lead de la prospección), perdería las suyas al rellenar el
// formulario. Por eso antes se leen las que tiene y se mandan todas juntas.
// `sustituye` son las etiquetas de estado a las que la nueva reemplaza
// ("lead-incompleto" y "lead-completo" no conviven).
export async function upsertContact(payload: GHLContactPayload, sustituye: string[] = []) {
  if (!GHL_API_KEY || !GHL_LOCATION_ID) {
    throw new Error("GHL env vars missing: GHL_API_KEY or GHL_LOCATION_ID not set");
  }

  let tags = payload.tags;
  if (tags?.length) {
    const previas = await existingTags(payload.email, payload.phone);
    if (previas) {
      const fuera = new Set(sustituye);
      tags = Array.from(new Set([...previas.filter((t) => !fuera.has(t)), ...tags]));
    }
  }

  const res = await fetch(`${GHL_BASE_URL}/contacts/upsert`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GHL_API_KEY}`,
      "Content-Type": "application/json",
      Version: "2021-07-28",
    },
    body: JSON.stringify({ locationId: GHL_LOCATION_ID, ...payload, tags }),
  });

  const body = await res.text();
  if (!res.ok) {
    throw new Error(`GHL ${res.status} /contacts/upsert: ${body}`);
  }
  return JSON.parse(body);
}

// Quita tags de un contacto (p. ej. "lead-incompleto" al completar el form).
export async function removeContactTags(contactId: string, tags: string[]) {
  return ghlFetch(`/contacts/${contactId}/tags`, {
    method: "DELETE",
    body: JSON.stringify({ tags }),
  });
}

// Añade tags a un contacto (p. ej. "chat-ia" tras el chat de precualificación).
export async function addContactTags(contactId: string, tags: string[]) {
  return ghlFetch(`/contacts/${contactId}/tags`, {
    method: "POST",
    body: JSON.stringify({ tags }),
  });
}

// Deja una nota en la ficha del contacto (resumen del chat de precualificación).
export async function addContactNote(contactId: string, body: string) {
  return ghlFetch(`/contacts/${contactId}/notes`, {
    method: "POST",
    body: JSON.stringify({ body }),
  });
}

// Deja una única nota por conversación, reconocible por `marca`: la crea la
// primera vez y la reescribe después. Si ya lleva `cierre`, no la toca.
export async function guardarNotaUnica(contactId: string, marca: string, body: string, cierre: string) {
  const json = await ghlFetch(`/contacts/${contactId}/notes`, { method: "GET" });
  const notas: { id: string; body?: string }[] = Array.isArray(json?.notes) ? json.notes : [];
  const previa = notas.find((n) => n.body?.includes(marca));
  if (!previa) return addContactNote(contactId, body);
  if (previa.body?.includes(cierre)) return null;
  return ghlFetch(`/contacts/${contactId}/notes/${previa.id}`, {
    method: "PUT",
    body: JSON.stringify({ body }),
  });
}

// ¿Ha entrado una solicitud con este correo desde `desde`? Mira las
// oportunidades del contacto en el pipeline de la web. Si GHL falla, lanza.
export async function solicitudReciente(email: string, desde: Date): Promise<boolean> {
  const dup = await ghlFetch(
    `/contacts/search/duplicate?${new URLSearchParams({ locationId: GHL_LOCATION_ID, email })}`,
    { method: "GET" }
  );
  const contactId: string | undefined = dup?.contact?.id;
  if (!contactId) return false;
  const json = await ghlFetch(
    `/opportunities/search?${new URLSearchParams({ location_id: GHL_LOCATION_ID, contact_id: contactId, limit: "100" })}`,
    { method: "GET" }
  );
  const ops: { pipelineId?: string; createdAt?: string }[] = json?.opportunities ?? [];
  return ops.some(
    (o) => o.pipelineId === process.env.GHL_PIPELINE_ID && Date.parse(o.createdAt ?? "") >= desde.getTime()
  );
}

// Contact: creates or returns existing if email already in GHL
export async function createOrUpdateContact(payload: GHLContactPayload) {
  if (!GHL_API_KEY || !GHL_LOCATION_ID) {
    throw new Error("GHL env vars missing: GHL_API_KEY or GHL_LOCATION_ID not set");
  }

  const res = await fetch(`${GHL_BASE_URL}/contacts/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${GHL_API_KEY}`,
      "Content-Type": "application/json",
      Version: "2021-07-28",
    },
    body: JSON.stringify({ locationId: GHL_LOCATION_ID, ...payload }),
  });

  const body = await res.text();
  const json = JSON.parse(body);

  // GHL returns 400 when the contact already exists — extract the existing ID
  if (!res.ok) {
    if (res.status === 400 && json?.meta?.contactId) {
      return { contact: { id: json.meta.contactId } };
    }
    throw new Error(`GHL ${res.status} /contacts/: ${body}`);
  }

  return json;
}

// Update contact general info (name, phone, website, tags).
// Se usa al completar el formulario para refrescar los datos del contacto
// creado en la captura parcial y sustituir el tag "lead-incompleto".
export async function updateContact(
  contactId: string,
  payload: Partial<GHLContactPayload>
) {
  return ghlFetch(`/contacts/${contactId}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

// Opportunity: includes all form fields as custom fields
export async function createOpportunity(payload: GHLOpportunityPayload) {
  return ghlFetch("/opportunities/", {
    method: "POST",
    body: JSON.stringify({
      locationId: GHL_LOCATION_ID,
      ...payload,
    }),
  });
}

// Builds the customFields array for the opportunity from form data
export function buildOpportunityFields(
  data: Record<string, unknown>,
  /** null: sin puntuar (las solicitudes que llegan por MCP no traen los datos de la puntuación). */
  score: number | null,
  tier: string
): { id: string; field_value: string }[] {
  const str = (v: unknown) => String(v ?? "").trim();

  return [
    { id: OPP_FIELDS.sector,             field_value: str(data.sector) },
    { id: OPP_FIELDS.tipo_negocio,       field_value: str(data.tipo_negocio) },
    { id: OPP_FIELDS.tamano_equipo,      field_value: str(data.tamano_equipo) },
    { id: OPP_FIELDS.volumen_leads,      field_value: str(data.volumen_leads) },
    { id: OPP_FIELDS.crm_actual,         field_value: str(data.crm_actual) },
    { id: OPP_FIELDS.usa_whatsapp,       field_value: str(data.usa_whatsapp) },
    { id: OPP_FIELDS.tiempo_propuesta,   field_value: str(data.tiempo_propuesta) },
    { id: OPP_FIELDS.problema_principal, field_value: str(data.problema_principal) },
    { id: OPP_FIELDS.objetivos,          field_value: Array.isArray(data.objetivo) ? (data.objetivo as string[]).join(", ") : str(data.objetivo) },
    { id: OPP_FIELDS.urgencia,           field_value: str(data.urgencia) },
    { id: OPP_FIELDS.presupuesto,        field_value: str(data.presupuesto) },
    { id: OPP_FIELDS.pais,               field_value: str(data.pais) },
    { id: OPP_FIELDS.como_conociste,     field_value: str(data.como_conociste) },
    { id: OPP_FIELDS.notas,              field_value: str(data.notas) },
    { id: OPP_FIELDS.lead_score,         field_value: score === null ? "" : String(score) },
    { id: OPP_FIELDS.lead_tier,          field_value: tier.toUpperCase() },
  ].filter((f) => f.field_value !== "");
}

export function buildCustomFields(data: Record<string, unknown>) {
  return buildOpportunityFields(data, data.lead_score as number, data.lead_tier as string);
}

// Huecos libres de un calendario (API v2, «Get Free Slots»). Devuelve, por
// día (AAAA-MM-DD), las horas de inicio libres en la zona horaria pedida.
// Lo usa el servidor MCP (src/app/mcp/route.ts) para la consultoría.
export async function freeSlots(
  calendarId: string,
  start: Date,
  end: Date,
  timezone: string
): Promise<Record<string, string[]>> {
  const qs = new URLSearchParams({
    startDate: String(start.getTime()),
    endDate: String(end.getTime()),
    timezone,
  });
  const body = (await ghlFetch(`/calendars/${calendarId}/free-slots?${qs}`, {
    method: "GET",
    headers: { Version: "2021-04-15" },
  })) as Record<string, unknown>;
  const dias: Record<string, string[]> = {};
  for (const [dia, valor] of Object.entries(body ?? {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) continue;
    const slots = (valor as { slots?: unknown })?.slots;
    if (Array.isArray(slots)) dias[dia] = slots.filter((x): x is string => typeof x === "string");
  }
  return dias;
}
