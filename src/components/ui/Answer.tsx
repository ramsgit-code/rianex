// Respuesta directa al principio de una ficha: lo primero que extrae un
// buscador o un asistente. Línea amarilla a la izquierda y texto grande, sin
// caja: el único bloque amarillo de la página es la llamada del pie.
export function Answer({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-l-2 border-accent pl-5 sm:pl-7">
      <p className="eyebrow">{label}</p>
      <p className="mt-3 max-w-[46rem] text-pretty text-lg leading-relaxed text-foreground sm:text-xl sm:leading-relaxed">
        {children}
      </p>
    </section>
  );
}
