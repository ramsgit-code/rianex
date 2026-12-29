import type { Lang } from "@/lib/i18n";

/**
 * Fecha del ultimo cambio real de contenido de cada seccion. La usan el
 * sitemap (lastmod), el JSON-LD (dateModified) y la linea «Actualizado el…»
 * de las fichas: las tres tienen que decir lo mismo.
 *
 * Antes todas las paginas salian con la fecha del despliegue: cada build
 * marcaba la web entera como modificada, y Google deja de fiarse del lastmod
 * cuando no coincide con cambios de verdad (tambien del de los articulos, que
 * si es bueno).
 *
 * Se actualiza a mano, en el mismo PR que cambia el contenido de la seccion.
 * Las fichas de una seccion comparten fecha: es menos fino que una por pagina,
 * pero no miente.
 */
export const LASTMOD = {
  home: "2026-12-23",
  servicios: "2026-12-29",
  soluciones: "2026-12-29",
  ofertas: "2026-12-23",
  casos: "2026-12-23",
  diagnostico: "2026-12-17",
  testimonios: "2026-12-18",
  sobreMi: "2026-12-16",
  calculadora: "2026-12-13",
  clasificador: "2026-12-21",
  legal: "2026-12-18",
  paginasClave: "2026-12-28",
} as const;

/** «25 de noviembre de 2026» / «25 November 2026». */
export function formatDate(iso: string, lang: Lang): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(lang === "es" ? "es-ES" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
