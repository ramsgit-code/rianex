import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { content } from "@/lib/content";
import { PRODUCTOS_POR_IDIOMA, AGENTES_PATH } from "@/lib/agentes";
import { NUEVE_PROVINCIAS, CYL_PATH } from "@/lib/provincias";
import { fichaMarkdown, rutaASeccion } from "@/lib/fichas-md";
import { getPost } from "@/lib/blog";
import { portada } from "@/lib/portada";
import { LINEAS, OFERTAS, precioTexto } from "@/lib/ofertas";
import { localizePath, type Lang } from "@/lib/i18n";
import { SITE_URL } from "@/lib/seo";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { PRIVACY_POLICY_VERSION } from "@/lib/legal";
import { buildOpportunityFields, createOpportunity, freeSlots, removeContactTags, upsertContact } from "@/lib/ghl";

// ──────────────────────────────────────────────────────────────────────────
// Servidor MCP de rianex.es (18-dic-2026).
//
// Para que el asistente de IA de una persona pueda, sin abrir la web,
// consultar lo que hace Rianex y cuánto cuesta, ver huecos para la
// consultoría y pedirla en su nombre. Transporte Streamable HTTP sin estado:
// cada POST es un mensaje JSON-RPC y la respuesta va en JSON, sin sesión ni
// SSE. GET devuelve 405, que es lo que la especificación prevé cuando el
// servidor no abre un canal de eventos.
//
// La solicitud entra por el mismo camino que el formulario (base de datos,
// contacto con «lead-completo» y oportunidad en el pipeline), así que dispara
// la automatización «New lead» del CRM: aviso a Ramiro y correo de
// bienvenida a la persona. Para que nadie lo use para mandar correos a
// terceros: límite por IP y una sola solicitud por correo cada 24 horas.
// ──────────────────────────────────────────────────────────────────────────

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const VERSIONES = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const CALENDARIO = "oBa8mgNeR49XOsAYvAX5";
const RESERVA = `https://api.leadconnectorhq.com/widget/booking/${CALENDARIO}`;
const ORIGEN = "Agente de IA (MCP)";

const CABECERAS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
  "X-Robots-Tag": "noindex",
};

const url = (path: string, lang: Lang) => `${SITE_URL}${localizePath(path, lang)}`;

function reservaUrl(datos?: { nombre?: string; email?: string }) {
  if (!datos?.email) return RESERVA;
  const [first, ...rest] = (datos.nombre ?? "").trim().split(/\s+/);
  const qs = new URLSearchParams({ first_name: first ?? "", last_name: rest.join(" "), email: datos.email });
  return `${RESERVA}?${qs}`;
}

// ─── Herramientas ────────────────────────────────────────────────────────────

const idioma = {
  type: "string",
  enum: ["es", "en"],
  description: "Idioma de la respuesta: es (español, por defecto) o en (inglés).",
};

const HERRAMIENTAS = [
  {
    name: "consultar_servicios",
    title: "Consultar servicios, ofertas y precios",
    description:
      "Devuelve lo que hace Rianex (agencia de automatización con IA, Ávila, España) en datos estructurados: los cuatro trabajos que hace por sus clientes, cómo trabaja (consultoría gratuita, implantación a precio cerrado y operación mensual), las ofertas con precio cerrado y los rangos de precio de referencia. Precios en euros, sin IVA.",
    inputSchema: { type: "object", properties: { idioma }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "ver_huecos_consultoria",
    title: "Ver huecos para la consultoría gratuita",
    description:
      "Huecos libres en los próximos días para la consultoría gratuita de 30 minutos con Rianex (videollamada), con el enlace para reservar. Las horas van en la zona horaria pedida.",
    inputSchema: {
      type: "object",
      properties: {
        dias: { type: "integer", minimum: 1, maximum: 14, description: "Cuántos días mirar desde hoy (1-14, por defecto 7)." },
        zona_horaria: { type: "string", description: "Zona horaria IANA, por ejemplo Europe/Madrid (por defecto) o America/Mexico_City." },
      },
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "pedir_consultoria",
    title: "Pedir la consultoría gratuita",
    description:
      "Pide la consultoría gratuita de 30 minutos en nombre de una persona. Úsala solo si esa persona te lo ha pedido y ha aceptado la política de privacidad de Rianex (https://www.rianex.es/privacidad). Rianex recibe la solicitud y a la persona le llega un correo de confirmación con el enlace para elegir hora. Una sola solicitud por correo cada 24 horas.",
    inputSchema: {
      type: "object",
      properties: {
        nombre: { type: "string", description: "Nombre y apellidos de la persona." },
        email: { type: "string", format: "email", description: "Su correo de trabajo." },
        telefono: { type: "string", description: "Su teléfono, con prefijo de país si no es de España." },
        empresa: { type: "string", description: "Nombre de su empresa." },
        que_quiere_automatizar: {
          type: "string",
          description: "Qué proceso o tarea quiere automatizar, con sus palabras: qué se hace hoy a mano y qué le cuesta.",
        },
        web: { type: "string", description: "Web de la empresa (opcional)." },
        pais: { type: "string", description: "País (opcional)." },
        acepta_privacidad: {
          type: "boolean",
          const: true,
          description: "true si la persona ha leído y aceptado la política de privacidad de Rianex.",
        },
      },
      required: ["nombre", "email", "telefono", "empresa", "que_quiere_automatizar", "acepta_privacidad"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true },
  },
  {
    name: "listar_casos",
    title: "Listar los casos publicados",
    description:
      "Los casos reales publicados en rianex.es, con cliente, sector, qué se hizo, el resultado publicado y la URL. Los marcados «con Growth4U» son clientes de Growth4U en los que Rianex trabajó dentro de su equipo. Para el detalle completo de un caso, usa leer_pagina con su URL.",
    inputSchema: { type: "object", properties: { idioma }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "listar_agentes_ia",
    title: "Listar los agentes de IA por producto",
    description:
      "Los seis agentes de IA con nombre de Rianex (Growth, Ops, Care, Industry, Resto y Legal): para quién es cada uno, qué consigue y qué servicios lleva dentro, con sus URL.",
    inputSchema: { type: "object", properties: { idioma }, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "listar_provincias",
    title: "Listar las páginas de Castilla y León",
    description:
      "Las páginas de automatización con IA por provincia de Castilla y León (solo en castellano), con su URL. Para el contenido de una, usa leer_pagina.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  {
    name: "leer_pagina",
    title: "Leer una página en Markdown",
    description:
      "Devuelve en Markdown el contenido de una página de rianex.es: la portada (/), /ofertas, /servicios, /soluciones, /casos-de-exito, /blog, /agentes-ia, una ficha (/servicios/<slug>, /soluciones/<slug>, /casos-de-exito/<slug>), un artículo (/blog/<slug>) o una provincia (/automatizacion-ia-<provincia>). Pasa la ruta sin idioma; con idioma en, devuelve la versión inglesa si existe.",
    inputSchema: {
      type: "object",
      properties: {
        ruta: { type: "string", description: "Ruta de la página, por ejemplo /casos-de-exito/kintai o /agentes-ia." },
        idioma,
      },
      required: ["ruta"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
];

type Resultado = { content: { type: "text"; text: string }[]; structuredContent?: unknown; isError?: boolean };

const ok = (datos: Record<string, unknown>): Resultado => ({
  content: [{ type: "text", text: JSON.stringify(datos, null, 2) }],
  structuredContent: datos,
});
const fallo = (texto: string): Resultado => ({ content: [{ type: "text", text: texto }], isError: true });

function consultarServicios(args: unknown): Resultado {
  const lang: Lang = (args as { idioma?: string })?.idioma === "en" ? "en" : "es";
  const c = content[lang];
  const k = portada[lang];
  return ok({
    empresa: "Rianex",
    web: url("/", lang),
    que_es: k.hero.lead,
    trabajos: c.servicios.groups
      .filter((g) => !g.extra)
      .map((g) => ({
        id: g.id,
        nombre: g.title,
        resultado: g.result,
        descripcion: g.desc,
        informe_mensual: g.outcome,
        piezas: (k.jobs.pieces[g.id] ?? []).map((p) => ({ nombre: p.label, url: url(p.href, lang) })),
      })),
    como_trabajamos: k.steps.items.map((s) => ({ paso: s.name, detalle: s.chip, descripcion: s.desc })),
    herramientas: k.steps.tools.split(" · "),
    precios_de_referencia: c.pricing.tiers.map((t) => ({ nombre: t.name, rango: t.range, descripcion: t.desc })),
    ofertas: OFERTAS.map((o) => ({
      nombre: o[lang].name,
      trabajo: LINEAS.find((l) => l.id === o.linea)?.[lang].name ?? o.linea,
      precio: precioTexto(o, lang),
      plazo: o[lang].timeline,
      para_quien: o[lang].forWho,
      problema: o[lang].problem,
      incluye: o[lang].deliverables,
      url: `${url("/ofertas", lang)}#${o.slug}`,
    })),
    iva: lang === "es" ? "Precios sin IVA." : "Prices exclude VAT.",
    todos_los_servicios:
      lang === "es"
        ? `Las piezas de arriba son las destacadas; los 18 servicios están en ${url("/servicios", lang)}.md`
        : `The pieces above are the highlights; all 18 services are at ${url("/servicios", lang)}.md`,
    consultoria: {
      descripcion: k.close.lead,
      duracion_minutos: 30,
      precio: 0,
      pedir: url("/diagnostico", lang),
      reservar: RESERVA,
    },
    contacto: { email: "hola@rianex.es", telefono: "+34 614 694 802" },
  });
}

async function verHuecos(args: unknown): Promise<Resultado> {
  const a = (args ?? {}) as { dias?: unknown; zona_horaria?: unknown };
  const dias = Math.min(14, Math.max(1, Number.isInteger(a.dias) ? (a.dias as number) : 7));
  const zona = typeof a.zona_horaria === "string" && a.zona_horaria ? a.zona_horaria : "Europe/Madrid";
  try {
    new Intl.DateTimeFormat("es", { timeZone: zona });
  } catch {
    return fallo(`Zona horaria no válida: ${zona}. Usa un nombre IANA, por ejemplo Europe/Madrid.`);
  }
  const inicio = new Date();
  const fin = new Date(inicio.getTime() + dias * 24 * 60 * 60 * 1000);
  try {
    const porDia = await freeSlots(CALENDARIO, inicio, fin, zona);
    const huecos = Object.entries(porDia)
      .sort(([x], [y]) => x.localeCompare(y))
      .map(([fecha, horas]) => ({ fecha, horas }))
      .filter((d) => d.horas.length);
    return ok({
      zona_horaria: zona,
      duracion_minutos: 30,
      huecos,
      reservar: RESERVA,
      nota: huecos.length
        ? "Para reservar uno, abre el enlace y elige la hora, o pide la consultoría con pedir_consultoria y la persona recibirá el enlace por correo."
        : "No quedan huecos libres en esos días. Prueba con más días o pide la consultoría con pedir_consultoria.",
    });
  } catch (err) {
    console.error("[mcp] free-slots", err);
    return ok({
      zona_horaria: zona,
      huecos: null,
      reservar: RESERVA,
      nota: "Ahora mismo no puedo leer el calendario. En el enlace de reserva se ven los huecos libres.",
    });
  }
}

const solicitudSchema = z.object({
  nombre: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(200),
  telefono: z.string().trim().min(7).max(30),
  empresa: z.string().trim().min(2).max(160),
  que_quiere_automatizar: z.string().trim().min(5).max(2000),
  web: z.string().trim().max(200).optional(),
  pais: z.string().trim().max(80).optional(),
  acepta_privacidad: z.literal(true),
});

async function pedirConsultoria(args: unknown, req: NextRequest): Promise<Resultado> {
  const parsed = solicitudSchema.safeParse(args);
  if (!parsed.success) {
    const campos = Object.keys(parsed.error.flatten().fieldErrors).join(", ");
    return fallo(
      `Faltan datos o no son válidos: ${campos}. acepta_privacidad tiene que ser true, y solo si la persona ha aceptado la política de privacidad.`
    );
  }
  const d = parsed.data;

  const limitado = await rateLimit(req, 3, "mcp-solicitud");
  if (limitado) return fallo("Demasiadas solicitudes seguidas. Espera un minuto.");

  // Una por correo cada 24 h, venga del formulario o de aquí: evita que alguien
  // haga llegar el correo de bienvenida una y otra vez a un tercero.
  const desde = new Date(Date.now() - 24 * 60 * 60 * 1000);
  try {
    const previa = await prisma.leadSubmission.findFirst({
      where: { createdAt: { gte: desde }, payload: { path: ["email"], equals: d.email } },
      select: { id: true },
    });
    if (previa) {
      return ok({
        recibida: true,
        nueva: false,
        mensaje:
          "Ya hay una solicitud con este correo en las últimas 24 horas, así que no se ha creado otra. Ramiro la tiene y responderá por correo.",
        reservar: reservaUrl(d),
      });
    }
  } catch (err) {
    console.error("[mcp] comprobación de duplicados", err);
    return fallo("Ahora mismo no se puede registrar la solicitud. Prueba en unos minutos o escribe a hola@rianex.es.");
  }

  const payload = {
    nombre: d.nombre,
    empresa: d.empresa,
    email: d.email,
    telefono: d.telefono,
    web: d.web,
    pais: d.pais,
    problema_principal: d.que_quiere_automatizar,
    como_conociste: ORIGEN,
    canal: "mcp",
    consent: true,
    consent_at: new Date().toISOString(),
    consent_version: PRIVACY_POLICY_VERSION,
  };

  let id: string;
  try {
    id = (await prisma.leadSubmission.create({ data: { payload, score: 0, tier: "sin-puntuar", ghlSynced: false } })).id;
  } catch (err) {
    console.error("[mcp] guardar solicitud", err);
    return fallo("Ahora mismo no se puede registrar la solicitud. Prueba en unos minutos o escribe a hola@rianex.es.");
  }

  let ghlSynced = false;
  let ghlContactId: string | null = null;
  try {
    const [firstName, ...rest] = d.nombre.split(/\s+/);
    const contacto = await upsertContact(
      {
        firstName,
        lastName: rest.join(" "),
        email: d.email,
        phone: d.telefono,
        companyName: d.empresa,
        website: d.web,
        source: ORIGEN,
        tags: ["lead-completo", "origen-agente-ia"],
      },
      ["lead-incompleto"]
    );
    const contactId: string | undefined = contacto?.contact?.id;
    if (contactId) {
      ghlContactId = contactId;
      await removeContactTags(contactId, ["lead-incompleto"]).catch(() => {});
      await createOpportunity({
        name: `${d.nombre} — ${d.empresa}`,
        pipelineId: process.env.GHL_PIPELINE_ID!,
        pipelineStageId: process.env.GHL_STAGE_NUEVO_LEAD!,
        contactId,
        status: "open",
        customFields: buildOpportunityFields(
          {
            ...payload,
            notas: "Pedida desde un asistente de IA por el servidor MCP de la web. Sin el cuestionario del formulario: no hay puntuación.",
          },
          null,
          ""
        ),
      });
      ghlSynced = true;
    }
  } catch (err) {
    console.error("[mcp] CRM", err);
  }

  await prisma.leadSubmission.update({ where: { id }, data: { ghlSynced, ghlContactId } }).catch(() => {});

  return ok({
    recibida: true,
    nueva: true,
    mensaje: `Solicitud recibida. A ${d.email} le llegará un correo de confirmación con el enlace para elegir hora. Si prefiere reservarla ya, puede hacerlo en el enlace.`,
    reservar: reservaUrl(d),
  });
}

// ─── JSON-RPC ────────────────────────────────────────────────────────────────

type Mensaje = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> };

const respuesta = (id: Mensaje["id"], result: unknown) => ({ jsonrpc: "2.0", id, result });
const error = (id: Mensaje["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

const CON_G4U = ["Hospital Capilar", "Monzo", "Kintai", "Teros", "Hulahoop", "Dozen"];

function listarCasos(args: unknown): Resultado {
  const lang: Lang = (args as { idioma?: string })?.idioma === "en" ? "en" : "es";
  const c = content[lang];
  return ok({
    nota:
      lang === "es"
        ? "Los casos «con Growth4U» son clientes de Growth4U en los que Rianex trabajó dentro de su equipo; no son clientes directos de Rianex."
        : "Cases marked “with Growth4U” are Growth4U clients Rianex worked on inside its team; they are not direct Rianex clients.",
    casos: c.cases.items.map((i) => ({
      cliente: i.client,
      sector: i.sector,
      que_se_hizo: i.tag,
      resultado: `${i.metric} ${i.metricLabel}`,
      con_growth4u: CON_G4U.includes(i.client),
      url: url(`/casos-de-exito/${i.slug}`, lang),
      markdown: `${url(`/casos-de-exito/${i.slug}`, lang)}.md`,
    })),
  });
}

function listarAgentes(args: unknown): Resultado {
  const lang: Lang = (args as { idioma?: string })?.idioma === "en" ? "en" : "es";
  return ok({
    url: url(AGENTES_PATH, lang),
    agentes: PRODUCTOS_POR_IDIOMA[lang].map((p) => ({
      nombre: p.nombre,
      para_quien: p.para,
      que_consigue: p.tagline,
      resumen: p.resumen,
      url: `${url(AGENTES_PATH, lang)}#${p.slug}`,
      servicios: p.piezas.map((x) => ({ nombre: x.nombre, url: url(x.href, lang) })),
    })),
  });
}

function listarProvincias(): Resultado {
  return ok({
    nota: "Páginas solo en castellano. Rianex está en Ávila y trabaja con empresas de toda España y Latinoamérica.",
    indice: `${SITE_URL}${CYL_PATH}`,
    provincias: NUEVE_PROVINCIAS.map((x) => ({ nombre: x.nombre, url: `${SITE_URL}${x.href}` })),
  });
}

function leerPagina(args: unknown): Resultado {
  const { ruta, idioma } = (args ?? {}) as { ruta?: string; idioma?: string };
  const lang: Lang = idioma === "en" ? "en" : "es";
  if (!ruta || !ruta.startsWith("/")) return fallo("Pasa la ruta de la página, empezando por /.");
  const path = ruta.replace(/^\/en(?=\/|$)/, "") || "/";
  const blog = path.match(/^\/blog\/([a-z0-9-]+)$/);
  if (blog) {
    const post = getPost(blog[1], lang) ?? getPost(blog[1]);
    if (!post) return fallo(`No hay ningún artículo en ${ruta}.`);
    const base = getPost(blog[1], lang) ? lang : "es";
    return {
      content: [
        {
          type: "text",
          text: `# ${post.title}\n\n> ${post.description}\n\n- URL: ${url(`/blog/${post.slug}`, base as Lang)}\n\n${post.content}`,
        },
      ],
    };
  }
  const destino = rutaASeccion(path);
  const md = destino ? fichaMarkdown(lang, destino.seccion, destino.slug) : null;
  if (!md)
    return fallo(
      `No hay versión Markdown de ${ruta}. Rutas válidas: /, /ofertas, /servicios[/slug], /soluciones[/slug], /casos-de-exito[/slug], /blog[/slug], /agentes-ia, /automatizacion-ia-<provincia>.`
    );
  return { content: [{ type: "text", text: md }] };
}

async function atender(m: Mensaje, req: NextRequest) {
  if (!m || m.jsonrpc !== "2.0" || typeof m.method !== "string") return error(m?.id, -32600, "Invalid Request");
  const esNotificacion = m.id === undefined;
  if (esNotificacion) return null;

  switch (m.method) {
    case "initialize": {
      const pedida = String(m.params?.protocolVersion ?? "");
      return respuesta(m.id, {
        protocolVersion: VERSIONES.includes(pedida) ? pedida : VERSIONES[1],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: "rianex", title: "Rianex", version: "1.0.0", websiteUrl: SITE_URL },
        instructions:
          "Rianex es una agencia de automatización con IA de Ávila (España). Con consultar_servicios sabes qué hace y cuánto cuesta; listar_casos, listar_agentes_ia y listar_provincias dan los casos de éxito, los productos de agentes y las páginas de Castilla y León; leer_pagina devuelve cualquier página de la web en Markdown; con ver_huecos_consultoria ves cuándo hay hueco para la consultoría gratuita de 30 minutos, y con pedir_consultoria la pides en nombre de la persona, solo si ella te lo pide y acepta la política de privacidad.",
      });
    }
    case "ping":
      return respuesta(m.id, {});
    case "tools/list":
      return respuesta(m.id, { tools: HERRAMIENTAS });
    case "tools/call": {
      const nombre = m.params?.name;
      const args = m.params?.arguments ?? {};
      if (nombre === "consultar_servicios") return respuesta(m.id, consultarServicios(args));
      if (nombre === "ver_huecos_consultoria") return respuesta(m.id, await verHuecos(args));
      if (nombre === "pedir_consultoria") return respuesta(m.id, await pedirConsultoria(args, req));
      if (nombre === "listar_casos") return respuesta(m.id, listarCasos(args));
      if (nombre === "listar_agentes_ia") return respuesta(m.id, listarAgentes(args));
      if (nombre === "listar_provincias") return respuesta(m.id, listarProvincias());
      if (nombre === "leer_pagina") return respuesta(m.id, leerPagina(args));
      return error(m.id, -32602, `Unknown tool: ${String(nombre)}`);
    }
    case "resources/list":
      return respuesta(m.id, { resources: [] });
    case "prompts/list":
      return respuesta(m.id, { prompts: [] });
    default:
      return error(m.id, -32601, `Method not found: ${m.method}`);
  }
}

export async function POST(req: NextRequest) {
  const limitado = await rateLimit(req, 60, "mcp");
  if (limitado) return limitado;

  let cuerpo: unknown;
  try {
    cuerpo = await req.json();
  } catch {
    return NextResponse.json(error(null, -32700, "Parse error"), { status: 400, headers: CABECERAS });
  }

  if (Array.isArray(cuerpo)) {
    const salidas = (await Promise.all(cuerpo.map((m) => atender(m as Mensaje, req)))).filter(Boolean);
    if (!salidas.length) return new NextResponse(null, { status: 202, headers: CABECERAS });
    return NextResponse.json(salidas, { headers: CABECERAS });
  }

  const salida = await atender(cuerpo as Mensaje, req);
  if (!salida) return new NextResponse(null, { status: 202, headers: CABECERAS });
  return NextResponse.json(salida, { headers: CABECERAS });
}

export function GET() {
  return new NextResponse(
    "Servidor MCP de Rianex (Streamable HTTP). Usa POST con mensajes JSON-RPC. Descripción: https://www.rianex.es/.well-known/mcp.json\n",
    { status: 405, headers: { ...CABECERAS, Allow: "POST, OPTIONS", "Content-Type": "text/plain; charset=utf-8" } }
  );
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CABECERAS });
}
