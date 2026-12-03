"use client";

import { usePathname } from "next/navigation";

/**
 * Ruta actual, igual en el servidor y en el navegador.
 *
 * Cuando Vercel regenera la portada (ISR), `usePathname` devuelve "/index" en
 * vez de "/". Todo lo que decidia algo por la ruta salia distinto en el HTML
 * que al hidratar: el selector de idioma apuntaba a /en/index (404) y el pie
 * pintaba en la home un bloque de consultoria que no le toca, con un error de
 * hidratacion (React #418). Los componentes publicos usan este hook en vez de
 * `usePathname`.
 */
export function usePath(): string {
  const pathname = usePathname();
  return pathname === "/index" ? "/" : pathname;
}
