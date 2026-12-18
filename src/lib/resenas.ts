import type { Lang } from "@/lib/i18n";
import { RIANEX_PERFILES } from "@/lib/seo";

// Reseñas de clientes publicadas en Sortlist (perfil de Rianex). Desde el
// 18-dic-2026 la web no guarda testimonios en la base de datos ni tiene
// formulario ni panel para aprobarlos: las reseñas se copian aquí tal cual
// están en Sortlist (solo con tildes y puntuación corregidas) y una nueva se
// añade con un PR. En inglés van traducidas.
//
// Sin datos estructurados de Review ni AggregateRating: son reseñas de un
// tercero sobre la propia empresa, y Google no las admite como fragmento
// enriquecido en la web del negocio reseñado.

export const SORTLIST = RIANEX_PERFILES.find((u) => u.includes("sortlist.com"))!;

type Texto = { proyecto: string; cita: string; cargo: string };

export type Resena = {
  id: string;
  nombre: string;
  empresa: string;
  nota: number;
  fecha: string; // AAAA-MM-DD, la que pone Sortlist
  es: Texto;
  en: Texto;
};

export const RESENAS: Resena[] = [
  {
    id: "tribeca-media",
    nombre: "Antonio",
    empresa: "Tribeca Media",
    nota: 5,
    fecha: "2026-11-25",
    es: {
      cargo: "Country Manager",
      proyecto: "Creación de agentes de performance y contenido.",
      cita: "La colaboración de Ramiro es espectacular.",
    },
    en: {
      cargo: "Country Manager",
      proyecto: "Building performance and content agents.",
      cita: "Working with Ramiro is outstanding.",
    },
  },
  {
    id: "growth4u",
    nombre: "Alfonso",
    empresa: "Growth4U",
    nota: 5,
    fecha: "2026-11-25",
    es: {
      cargo: "Fundador",
      proyecto: "Go to market y automatización de proyectos de Growth4U.",
      cita: "Ramiro es muy eficaz y rápido en cualquier resolución.",
    },
    en: {
      cargo: "Founder",
      proyecto: "Go-to-market and automation of Growth4U's projects.",
      cita: "Ramiro is very effective and quick at solving anything.",
    },
  },
  {
    id: "eventos-barcelona",
    nombre: "Cavi",
    empresa: "Eventos Barcelona",
    nota: 5,
    fecha: "2026-11-25",
    es: {
      cargo: "CEO",
      proyecto: "Digitalizar Eventos Barcelona para la creación de propuestas y gestión de artistas.",
      cita: "Ramiro es un crack como persona y profesional. Muy contento.",
    },
    en: {
      cargo: "CEO",
      proyecto: "Digitising Eventos Barcelona to create proposals and manage artists.",
      cita: "Ramiro is brilliant, both as a person and as a professional. Very happy.",
    },
  },
];

/** Media de las reseñas, con un decimal si hace falta («5» o «4,8»). */
export function notaMedia(lang: Lang): string {
  const media = RESENAS.reduce((s, r) => s + r.nota, 0) / RESENAS.length;
  return media.toLocaleString(lang === "en" ? "en-GB" : "es-ES", { maximumFractionDigits: 1 });
}
