import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  /** Retardo en segundos, para escalonar los elementos de una lista. */
  delay?: number;
  y?: number;
  className?: string;
  /** etiqueta HTML a renderizar (por defecto div) */
  as?: "div" | "li" | "section" | "span";
  /**
   * Contenido visible al cargar (hero, titulares de cabecera): se sirve tal
   * cual, sin animacion. El elemento mas grande del primer viewport es lo que
   * Google mide como LCP y no se puede esconder.
   */
  priority?: boolean;
};

/**
 * Aparicion suave al entrar en pantalla.
 *
 * Hasta el 18-dic-2026 esto era `motion.div` con `whileInView`: 43 KB de
 * libreria en todas las paginas y 63 componentes de cliente que hidratar. Ahora
 * es HTML normal con `data-reveal`: el estilo vive en globals.css y quien marca
 * `data-in` cuando el bloque entra en pantalla es el script en linea de
 * RootDocument, que no depende de React. Sin JavaScript el contenido se ve
 * entero, porque el CSS solo lo esconde cuando ese script ha arrancado.
 *
 * No lleva "use client": sirve igual en componentes de servidor y de cliente.
 */
export function Reveal({ children, delay = 0, y = 24, className, as: Tag = "div", priority = false }: RevealProps) {
  if (priority) return <Tag className={className}>{children}</Tag>;

  const vars: Record<string, string> = {};
  if (delay) vars["--reveal-delay"] = `${delay}s`;
  if (y !== 24) vars["--reveal-y"] = `${y}px`;

  return (
    <Tag
      data-reveal=""
      className={className}
      style={Object.keys(vars).length ? (vars as CSSProperties) : undefined}
      // El script en linea añade data-in antes de que React hidrate.
      suppressHydrationWarning
    >
      {children}
    </Tag>
  );
}
