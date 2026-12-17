// Rótulo de dato del sistema "Planta Lean": condensada, mayúsculas, pequeña.
export function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      {children}
    </p>
  );
}
