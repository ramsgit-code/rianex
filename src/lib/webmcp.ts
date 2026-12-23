// WebMCP (borrador del W3C Web Machine Learning CG, comprobado 23-dic-2026):
// deja que la página registre herramientas que un agente del navegador puede
// llamar en vez de manejar la interfaz. Hoy lo usan el navegador de ChatGPT
// de escritorio y Chrome/Edge en origin trial o con flag; en el resto,
// registrarTool no existe y esto no hace nada.
//
// La herramienta está atada al MISMO endpoint que el formulario (/api/leads,
// misma validación y mismo consentimiento RGPD en el servidor) y no toca el
// campo trampa antispam, que un agente que rellene el DOM a ciegas sí caería.

import { leerOrigen } from "@/lib/origen";
import type { Lang } from "@/lib/i18n";

type ToolResult = { content: { type: "text"; text: string }[] };

type ModelContext = {
  registerTool?: (
    tool: {
      name: string;
      description: string;
      inputSchema: Record<string, unknown>;
      annotations?: Record<string, boolean>;
      execute: (input: Record<string, unknown>) => Promise<ToolResult>;
    },
    opts?: { signal?: AbortSignal }
  ) => Promise<void> | void;
};

const texto = (t: string): ToolResult => ({ content: [{ type: "text", text: t }] });

const str = (description: string) => ({ type: "string", description });

/**
 * Registra la herramienta `solicitar_consultoria_rianex` mientras el
 * formulario de diagnóstico está montado. Devuelve la limpieza para useEffect.
 */
export function registrarWebMcpDiagnostico(lang: Lang, landing?: string): () => void {
  const doc = document as Document & { modelContext?: ModelContext };
  const nav = navigator as Navigator & { modelContext?: ModelContext };
  const mc = doc.modelContext ?? nav.modelContext; // navigator: motores antiguos
  if (!mc?.registerTool) return () => {};

  const es = lang === "es";
  const controller = new AbortController();
  try {
    void mc.registerTool(
      {
        name: "solicitar_consultoria_rianex",
        description: es
          ? "Envía el formulario de diagnóstico de Rianex para pedir la consultoría gratuita de 30 minutos. Crea una solicitud real que atiende una persona. Antes de llamarla, confirma los datos con el usuario; consentimiento_privacidad solo puede ser true si el usuario ha aceptado la política de privacidad (https://www.rianex.es/privacidad)."
          : "Submits Rianex's diagnostic form to request the free 30-minute consultancy. Creates a real request handled by a person. Confirm the details with the user before calling it; consentimiento_privacidad may only be true if the user accepted the privacy policy (https://www.rianex.es/privacidad).",
        inputSchema: {
          type: "object",
          properties: {
            nombre: str(es ? "Nombre y apellidos" : "Full name"),
            empresa: str(es ? "Nombre de la empresa" : "Company name"),
            web: str(es ? "Web de la empresa (opcional)" : "Company website (optional)"),
            pais: str(es ? "País" : "Country"),
            sector: str(es ? "Sector de la empresa" : "Company sector"),
            tipo_negocio: str(es ? "Tipo de negocio (B2B, B2C…)" : "Business type (B2B, B2C…)"),
            tamano_equipo: str(es ? "Tamaño del equipo" : "Team size"),
            volumen_leads: str(es ? "Leads o consultas al mes" : "Leads or enquiries per month"),
            crm_actual: str(es ? "CRM actual, o 'ninguno'" : "Current CRM, or 'none'"),
            usa_whatsapp: str(es ? "¿Atienden clientes por WhatsApp? (sí/no)" : "Do they serve clients on WhatsApp? (yes/no)"),
            tiempo_propuesta: str(es ? "Cuánto tardan hoy en enviar una propuesta" : "How long a proposal takes today"),
            problema_principal: str(es ? "El problema principal, en una o dos frases" : "The main problem, in one or two sentences"),
            objetivo: {
              type: "array",
              items: { type: "string" },
              description: es ? "Objetivos que busca (uno o más)" : "Goals (one or more)",
            },
            urgencia: str(es ? "Urgencia (ya / este trimestre / explorando)" : "Urgency (now / this quarter / exploring)"),
            presupuesto: str(es ? "Rango de presupuesto" : "Budget range"),
            email: str(es ? "Email de contacto" : "Contact email"),
            telefono: str(es ? "Teléfono de contacto" : "Contact phone"),
            como_conociste: str(es ? "Cómo ha conocido Rianex" : "How they found Rianex"),
            notas: str(es ? "Notas adicionales (opcional)" : "Extra notes (optional)"),
            consentimiento_privacidad: {
              type: "boolean",
              description: es
                ? "true solo si el usuario ha leído y aceptado la política de privacidad"
                : "true only if the user has read and accepted the privacy policy",
            },
          },
          required: [
            "nombre", "empresa", "pais", "sector", "tipo_negocio", "tamano_equipo",
            "volumen_leads", "crm_actual", "usa_whatsapp", "tiempo_propuesta",
            "problema_principal", "objetivo", "urgencia", "presupuesto",
            "email", "telefono", "como_conociste", "consentimiento_privacidad",
          ],
        },
        annotations: { consequentialHint: true },
        async execute(input) {
          if (input.consentimiento_privacidad !== true) {
            return texto(
              es
                ? "No enviado: falta el consentimiento. Pide al usuario que acepte la política de privacidad (https://www.rianex.es/privacidad) y vuelve a llamar con consentimiento_privacidad=true."
                : "Not sent: consent missing. Ask the user to accept the privacy policy (https://www.rianex.es/privacidad) and call again with consentimiento_privacidad=true."
            );
          }
          const { consentimiento_privacidad: _c, ...resto } = input;
          const res = await fetch("/api/leads", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...resto,
              email: String(resto.email ?? "").trim().toLowerCase(),
              consent: true,
              origen: leerOrigen(landing),
            }),
          });
          if (!res.ok) {
            const detalle = await res.text().catch(() => "");
            return texto(
              (es
                ? `No se pudo enviar (HTTP ${res.status}). Revisa los campos con el usuario.`
                : `Could not send (HTTP ${res.status}). Review the fields with the user.`) +
                (detalle ? ` ${detalle.slice(0, 300)}` : "")
            );
          }
          return texto(
            es
              ? "Solicitud enviada. Rianex contactará en menos de 24 h laborables con los primeros pasos; la confirmación para la persona está en https://www.rianex.es/diagnostico/gracias."
              : "Request sent. Rianex will reply within one business day; the confirmation page for the person is https://www.rianex.es/en/diagnostico/gracias."
          );
        },
      },
      { signal: controller.signal }
    );
  } catch {
    // Un fallo al registrar no debe romper el formulario.
  }
  return () => controller.abort();
}
