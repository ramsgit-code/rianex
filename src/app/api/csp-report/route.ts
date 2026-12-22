import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/rate-limit";

// Recoge los informes de la CSP en modo Report-Only (la cabecera
// Content-Security-Policy-Report-Only de next.config.mjs). No bloquea nada: solo
// deja en los logs de Vercel lo que una CSP real frenaria, para afinar la
// politica antes de activarla de verdad. No guarda nada ni trata datos
// personales; el limite por IP evita que alguien llene los logs.
export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, 30, "csp-report");
  if (limited) return new NextResponse(null, { status: 204 });

  try {
    const text = await req.text();
    if (text && text.length <= 8192) {
      const data = JSON.parse(text);
      // Formato clasico (report-uri): { "csp-report": {...} }.
      // Formato nuevo (report-to): [{ body: {...} }, ...].
      const raw =
        data["csp-report"] ??
        (Array.isArray(data) ? data[0]?.body ?? data[0] : data);
      console.warn(
        "[csp-report]",
        JSON.stringify({
          directive:
            raw?.["violated-directive"] ??
            raw?.effectiveDirective ??
            raw?.violatedDirective,
          blocked: raw?.["blocked-uri"] ?? raw?.blockedURL,
          doc: raw?.["document-uri"] ?? raw?.documentURL,
        })
      );
    }
  } catch {
    // cuerpo mal formado: lo ignoramos
  }

  return new NextResponse(null, { status: 204 });
}
