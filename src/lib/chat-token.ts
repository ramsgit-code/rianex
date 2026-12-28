import { createHmac, randomUUID, timingSafeEqual } from "crypto";

// Token del chat de precualificación. Lo emite /api/leads al registrar una
// solicitud y lo exige /api/chat: sin una solicitud enviada no hay chat, así
// que el endpoint no sirve de ChatGPT gratis ni para crear notas en contactos
// ajenos. Va firmado, no cifrado, y lleva lo que el chat necesita (no hay base
// de datos donde buscarlo): el contacto de GHL y las respuestas que la propia
// persona acaba de escribir, sin email ni teléfono.

const TTL_MS = 2 * 60 * 60 * 1000; // 2 horas

export type ChatSesion = {
  /** Id del contacto en GHL. */
  contactId: string;
  /** Respuestas del formulario, ya en texto (leadContext). */
  contexto: string;
  /** Identifica esta conversación en las notas del contacto. */
  ref: string;
};

function secret(): string | null {
  return process.env.CHAT_TOKEN_SECRET || null;
}

/** El chat solo existe si hay clave de Anthropic y secreto para firmar. */
export function chatEnabled(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY && secret());
}

function sign(data: string, key: string): string {
  return createHmac("sha256", key).update(data).digest("base64url");
}

export function createChatToken(contactId: string, contexto: string): string | null {
  const key = secret();
  if (!key) return null;
  const data = Buffer.from(
    JSON.stringify({ contactId, contexto, ref: randomUUID(), exp: Date.now() + TTL_MS })
  ).toString("base64url");
  return `${data}.${sign(data, key)}`;
}

/** Devuelve la sesión si el token es válido y no ha caducado. */
export function verifyChatToken(token: unknown): ChatSesion | null {
  const key = secret();
  if (!key || typeof token !== "string") return null;
  const [data, sig] = token.split(".");
  if (!data || !sig) return null;
  const expected = Buffer.from(sign(data, key));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const { contactId, contexto, ref, exp } = JSON.parse(Buffer.from(data, "base64url").toString());
    if (typeof exp !== "number" || exp < Date.now()) return null;
    if (typeof contactId !== "string" || typeof contexto !== "string" || typeof ref !== "string") return null;
    return { contactId, contexto, ref };
  } catch {
    return null;
  }
}
