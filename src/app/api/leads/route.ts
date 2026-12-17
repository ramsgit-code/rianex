import { NextRequest, NextResponse } from "next/server";
import { calculateScore, getTier } from "@/lib/lead-scoring";
import { upsertContact, removeContactTags, createOpportunity, buildCustomFields } from "@/lib/ghl";
import { leadFormSchema, HONEYPOT_FIELD } from "@/lib/lead-schema";
import { origenTags } from "@/lib/origen";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { chatEnabled, createChatToken } from "@/lib/chat-token";
import { PRIVACY_POLICY_VERSION } from "@/lib/legal";

export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, 5, "leads");
  if (limited) return limited;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Campo trampa relleno: es un bot. Respondemos 200 como si hubiera ido bien
  // para no darle pistas, pero no guardamos nada ni tocamos el CRM.
  if (typeof body === "object" && body !== null) {
    const trap = (body as Record<string, unknown>)[HONEYPOT_FIELD];
    if (typeof trap === "string" && trap.trim() !== "") {
      return NextResponse.json({ ok: true });
    }
  }

  const parsed = leadFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const data = parsed.data;

  const score = calculateScore({
    presupuesto: data.presupuesto,
    urgencia: data.urgencia,
    volumen_leads: data.volumen_leads,
    tamano_equipo: data.tamano_equipo,
    crm_actual: data.crm_actual,
    sector: data.sector,
    objetivo: data.objetivo,
  });

  const tier = getTier(score);

  // El art. 7.1 RGPD exige poder acreditar el consentimiento, no solo pedirlo:
  // guardamos cuando se dio y contra que version de la politica, que es lo que
  // permite reconstruirlo despues sin anadir ningun dato personal nuevo.
  const enriched = {
    ...data,
    lead_score: score,
    lead_tier: tier,
    consent_at: new Date().toISOString(),
    consent_version: PRIVACY_POLICY_VERSION,
  };

  let submissionId: string | null = null;

  try {
    const submission = await prisma.leadSubmission.create({
      data: {
        payload: enriched,
        score,
        tier,
        ghlSynced: false,
      },
    });
    submissionId = submission.id;
  } catch (err) {
    console.error("[leads API] DB save failed", err);
    return NextResponse.json(
      { ok: false, error: "Database unavailable" },
      { status: 503 }
    );
  }

  let ghlSynced = false;
  let ghlContactId: string | null = null;

  try {
    const [firstName, ...rest] = data.nombre.split(" ");
    const lastName = rest.join(" ");

    // Upsert: actualiza el MISMO contacto creado en la captura parcial
    // (match por email/teléfono), sin crear duplicados, y fija "lead-completo"
    // conservando las etiquetas que el contacto ya tuviera.
    // La empresa va también al contacto: antes solo quedaba en el nombre de la
    // oportunidad y la ficha del contacto salía sin ella.
    const contact = await upsertContact(
      {
        firstName,
        lastName,
        email: data.email,
        phone: data.telefono,
        companyName: data.empresa,
        website: data.web,
        source: data.como_conociste,
        tags: ["lead-completo", ...origenTags(data.origen)],
      },
      ["lead-incompleto"]
    );

    if (contact?.contact?.id) {
      const contactId: string = contact.contact.id;
      ghlContactId = contactId;

      // Quitamos el tag "lead-incompleto" ahora que el formulario está completo.
      await removeContactTags(contactId, ["lead-incompleto"]).catch(() => {});

      await createOpportunity({
        name: `${data.nombre} — ${data.empresa}`,
        pipelineId: process.env.GHL_PIPELINE_ID!,
        pipelineStageId: process.env.GHL_STAGE_NUEVO_LEAD!,
        contactId,
        status: "open",
        customFields: buildCustomFields(enriched),
      });
      ghlSynced = true;
    }
  } catch (err) {
    console.error("[leads API] GHL sync failed", err);
  }

  if (submissionId) {
    try {
      await prisma.leadSubmission.update({
        where: { id: submissionId },
        data: { ghlSynced, ghlContactId },
      });
    } catch {
      // non-blocking
    }
  }

  return NextResponse.json({
    ok: true,
    id: submissionId,
    score,
    tier,
    ghlSynced,
    // Chat de precualificación en la pantalla de gracias (solo si está activo).
    chatToken: submissionId && chatEnabled() ? createChatToken(submissionId) : null,
  });
}
