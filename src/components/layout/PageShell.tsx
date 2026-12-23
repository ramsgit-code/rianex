import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

type PageShellProps = {
  tag: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  wide?: boolean;
  /** Botón bajo el titular (fichas de servicio, sector y caso). */
  cta?: { href: string; label: string };
  /** Titular algo más pequeño, para H1 largos (fichas de caso): en el móvil
   *  ocupaban seis líneas. */
  compact?: boolean;
  /** Rótulo sobre el titular que dice qué tipo de página es (fichas de
   *  servicio y de caso): sin él, las dos empezaban igual. */
  kicker?: React.ReactNode;
};

export function PageShell({
  title,
  description,
  children,
  wide = false,
  cta,
  compact = false,
  kicker,
}: PageShellProps) {
  const widthClass = wide ? "section-wide" : "section";

  return (
    <div className="relative pt-16 sm:pt-24 md:pt-28">
      <header className={`${widthClass} relative !pb-0`}>
        {/* priority: el titular es lo primero que se ve y lo que Google mide
            como LCP; sin ella se servia con opacity:0 hasta hidratar. */}
        <Reveal priority>
          {/* el rótulo de sección (tag) ya no se pinta encima del titular: lo
              dice el propio H1 y el menú. Se conserva la prop por compatibilidad. */}
          {kicker && <div className="mb-5 sm:mb-6">{kicker}</div>}
          <h1
            className={`${compact ? "text-balance text-[clamp(1.85rem,4.4vw,3.5rem)] font-extrabold leading-[1.06] tracking-[-0.03em] max-w-[24ch]" : "h-page max-w-[20ch]"} text-foreground`}
          >
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-[42rem] text-pretty text-lg leading-relaxed text-foreground-muted sm:text-xl sm:leading-relaxed">
              {description}
            </p>
          )}
          {cta && (
            <Link href={cta.href} className="btn-primary mt-8">
              {cta.label}
              <ArrowRight size={16} aria-hidden />
            </Link>
          )}
        </Reveal>
      </header>

      <div className={`${widthClass} relative !pt-10`}>{children}</div>
    </div>
  );
}
