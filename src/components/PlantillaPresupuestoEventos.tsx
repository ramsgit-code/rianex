"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Copy, Plus, Printer, RotateCcw, Trash2 } from "lucide-react";

// Generador de presupuesto para una empresa organizadora de eventos. Todo
// ocurre en el navegador: sin backend, sin registro y sin guardar datos.
//
// La distincion que estructura la herramienta: el resumen interno enseña
// coste y margen (solo para quien presupuesta), mientras que el documento
// copiable e imprimible para el cliente enseña precio de venta por partida,
// base imponible, IVA y total. El cliente nunca ve el coste ni el margen.
//
// Margen sobre venta (por defecto): precio = coste / (1 - margen).
// Margen sobre coste (recargo): precio = coste x (1 + margen).
// Con el mismo porcentaje no dan el mismo precio; la pagina lo explica con
// un ejemplo numerico en el HTML del servidor.

const CATEGORIAS = [
  "Espacio",
  "Catering",
  "Producción audiovisual",
  "Personal",
  "Decoración",
  "Transporte",
  "Otros",
] as const;

type TipoIva = 21 | 10;
type ModoMargen = "venta" | "coste";
type ModoIva = "partida" | "global";

type Partida = {
  id: number;
  categoria: string;
  concepto: string;
  cantidad: number;
  costeUnitario: number;
  iva: TipoIva;
};

type Datos = {
  empresa: string;
  cliente: string;
  evento: string;
  fecha: string;
  lugar: string;
  asistentes: string;
  referencia: string;
  validez: string;
  condiciones: string;
  notas: string;
};

const CONDICIONES_DEFECTO =
  "Anticipo del 40 % a la aceptación del presupuesto para reservar la fecha y los proveedores. El 60 % restante, 7 días antes del evento. Los importes de las partidas son sin IVA; el IVA se desglosa al final. Los cambios de asistentes, horarios o alcance pueden modificar el importe y se confirman por escrito antes del evento.";

const EJEMPLO_DATOS: Datos = {
  empresa: "Eventos Ejemplo S.L.",
  cliente: "Empresa cliente (ejemplo)",
  evento: "Convención anual de empresa",
  fecha: "",
  lugar: "Madrid",
  asistentes: "120",
  referencia: "EJ-001",
  validez: "15 días desde la fecha de emisión",
  condiciones: CONDICIONES_DEFECTO,
  notas: "",
};

const EJEMPLO_PARTIDAS: Omit<Partida, "id">[] = [
  { categoria: "Espacio", concepto: "Alquiler del espacio (jornada completa)", cantidad: 1, costeUnitario: 2800, iva: 21 },
  { categoria: "Catering", concepto: "Catering por asistente (coffee break y comida)", cantidad: 120, costeUnitario: 38, iva: 10 },
  { categoria: "Producción audiovisual", concepto: "Sonido, pantalla, iluminación y técnico", cantidad: 1, costeUnitario: 950, iva: 21 },
  { categoria: "Personal", concepto: "Coordinación y personal de sala (personas)", cantidad: 6, costeUnitario: 180, iva: 21 },
  { categoria: "Decoración", concepto: "Escenografía, señalética y centros de mesa", cantidad: 1, costeUnitario: 650, iva: 21 },
  { categoria: "Transporte", concepto: "Autobuses para traslados de invitados", cantidad: 2, costeUnitario: 220, iva: 21 },
  { categoria: "Otros", concepto: "Material, acreditaciones e imprevistos", cantidad: 1, costeUnitario: 300, iva: 21 },
];

const inputClass =
  "w-full border border-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-ink";
const labelClass = "block text-sm font-semibold text-foreground";
const helpClass = "mt-1 block text-xs leading-relaxed text-foreground-muted";

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const num = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 });

function parseNumero(raw: string): number {
  const n = Number(raw.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function clamp(n: number, max: number): number {
  return Math.min(Math.max(n, 0), max);
}

export function PlantillaPresupuestoEventos() {
  const siguienteId = useRef(EJEMPLO_PARTIDAS.length + 1);
  const tracked = useRef(false);
  const textoRef = useRef<HTMLTextAreaElement>(null);

  const [datos, setDatos] = useState<Datos>(EJEMPLO_DATOS);
  const [partidas, setPartidas] = useState<Partida[]>(() =>
    EJEMPLO_PARTIDAS.map((p, i) => ({ ...p, id: i + 1 }))
  );
  const [modoMargen, setModoMargen] = useState<ModoMargen>("venta");
  const [margenPct, setMargenPct] = useState(20);
  const [modoIva, setModoIva] = useState<ModoIva>("partida");
  const [ivaGlobal, setIvaGlobal] = useState<TipoIva>(21);
  const [descuentoPct, setDescuentoPct] = useState(0);
  const [esEjemplo, setEsEjemplo] = useState(true);
  const [estadoCopia, setEstadoCopia] = useState("");

  const tocar = () => {
    setEsEjemplo(false);
    if (!tracked.current) {
      tracked.current = true;
      const w = window as Window & { gtag?: (...args: unknown[]) => void };
      w.gtag?.("event", "plantilla_presupuesto_eventos_uso");
    }
  };

  const setDato = (key: keyof Datos, value: string) => {
    tocar();
    setDatos((d) => ({ ...d, [key]: value }));
  };

  const setPartida = (id: number, patch: Partial<Partida>) => {
    tocar();
    setPartidas((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const anadirPartida = () => {
    tocar();
    const id = siguienteId.current++;
    setPartidas((ps) => [
      ...ps,
      { id, categoria: "Otros", concepto: "", cantidad: 1, costeUnitario: 0, iva: 21 },
    ]);
  };

  const quitarPartida = (id: number) => {
    tocar();
    setPartidas((ps) => (ps.length > 1 ? ps.filter((p) => p.id !== id) : ps));
  };

  const restaurarEjemplo = () => {
    setDatos(EJEMPLO_DATOS);
    setPartidas(EJEMPLO_PARTIDAS.map((p, i) => ({ ...p, id: i + 1 })));
    siguienteId.current = EJEMPLO_PARTIDAS.length + 1;
    setModoMargen("venta");
    setMargenPct(20);
    setModoIva("partida");
    setIvaGlobal(21);
    setDescuentoPct(0);
    setEsEjemplo(true);
    setEstadoCopia("");
  };

  const empezarDeCero = () => {
    tocar();
    setDatos({
      empresa: "",
      cliente: "",
      evento: "",
      fecha: "",
      lugar: "",
      asistentes: "",
      referencia: "",
      validez: "15 días desde la fecha de emisión",
      condiciones: CONDICIONES_DEFECTO,
      notas: "",
    });
    const id = siguienteId.current++;
    setPartidas([{ id, categoria: "Espacio", concepto: "", cantidad: 1, costeUnitario: 0, iva: 21 }]);
    setDescuentoPct(0);
    setEstadoCopia("");
  };

  const r = useMemo(() => {
    const margen = clamp(margenPct, modoMargen === "venta" ? 90 : 300) / 100;
    const descuento = clamp(descuentoPct, 100) / 100;
    const precioVenta = (coste: number) =>
      modoMargen === "venta" ? coste / (1 - margen) : coste * (1 + margen);

    const lineas = partidas.map((p) => {
      const coste = p.cantidad * p.costeUnitario;
      const venta = precioVenta(coste);
      const base = venta * (1 - descuento);
      const tipoIva = modoIva === "global" ? ivaGlobal : p.iva;
      return {
        ...p,
        coste,
        venta,
        ventaUnitaria: p.cantidad > 0 ? venta / p.cantidad : 0,
        base,
        tipoIva,
        cuotaIva: base * (tipoIva / 100),
      };
    });

    const costeTotal = lineas.reduce((s, l) => s + l.coste, 0);
    const subtotalVenta = lineas.reduce((s, l) => s + l.venta, 0);
    const importeDescuento = subtotalVenta * descuento;
    const baseImponible = subtotalVenta - importeDescuento;
    const ivaPorTipo = ([10, 21] as TipoIva[])
      .map((tipo) => ({
        tipo,
        base: lineas.filter((l) => l.tipoIva === tipo).reduce((s, l) => s + l.base, 0),
        cuota: lineas.filter((l) => l.tipoIva === tipo).reduce((s, l) => s + l.cuotaIva, 0),
      }))
      .filter((x) => x.base > 0);
    const ivaTotal = ivaPorTipo.reduce((s, x) => s + x.cuota, 0);
    const total = baseImponible + ivaTotal;
    const margenEuros = baseImponible - costeTotal;
    const margenEfectivoPct = baseImponible > 0 ? (margenEuros / baseImponible) * 100 : 0;

    return {
      lineas,
      costeTotal,
      subtotalVenta,
      importeDescuento,
      baseImponible,
      ivaPorTipo,
      ivaTotal,
      total,
      margenEuros,
      margenEfectivoPct,
    };
  }, [partidas, modoMargen, margenPct, modoIva, ivaGlobal, descuentoPct]);

  const fechaTexto = datos.fecha
    ? new Date(`${datos.fecha}T00:00:00`).toLocaleDateString("es-ES", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  const textoPlano = useMemo(() => {
    const cabecera: string[] = [];
    cabecera.push(`PRESUPUESTO DE EVENTO${esEjemplo ? " (EJEMPLO ILUSTRATIVO)" : ""}`);
    if (datos.empresa) cabecera.push(`Organiza: ${datos.empresa}`);
    if (datos.cliente) cabecera.push(`Cliente: ${datos.cliente}`);
    if (datos.evento) cabecera.push(`Evento: ${datos.evento}`);
    if (fechaTexto) cabecera.push(`Fecha: ${fechaTexto}`);
    if (datos.lugar) cabecera.push(`Lugar: ${datos.lugar}`);
    if (datos.asistentes) cabecera.push(`Asistentes previstos: ${datos.asistentes}`);
    if (datos.referencia) cabecera.push(`Referencia: ${datos.referencia}`);

    const lineasTexto = r.lineas
      .filter((l) => l.concepto.trim() !== "" || l.venta > 0)
      .map(
        (l) =>
          `- ${l.concepto || l.categoria} (${l.categoria}): ${num.format(l.cantidad)} x ${eur.format(l.ventaUnitaria)} = ${eur.format(l.venta)}`
      );

    const totales: string[] = [`Subtotal (sin IVA): ${eur.format(r.subtotalVenta)}`];
    if (r.importeDescuento > 0) {
      totales.push(`Descuento (${num.format(clamp(descuentoPct, 100))} %): -${eur.format(r.importeDescuento)}`);
      totales.push(`Base imponible: ${eur.format(r.baseImponible)}`);
    }
    for (const x of r.ivaPorTipo) {
      totales.push(`IVA ${x.tipo} % sobre ${eur.format(x.base)}: ${eur.format(x.cuota)}`);
    }
    totales.push(`TOTAL: ${eur.format(r.total)}`);

    const cierre: string[] = [];
    if (datos.validez) cierre.push(`Validez: ${datos.validez}.`);
    if (datos.condiciones) cierre.push(`Condiciones: ${datos.condiciones}`);
    if (datos.notas) cierre.push(`Notas: ${datos.notas}`);

    return [
      cabecera.join("\n"),
      "",
      "PARTIDAS (importes sin IVA)",
      ...(lineasTexto.length > 0 ? lineasTexto : ["- (sin partidas)"]),
      "",
      ...totales,
      ...(cierre.length > 0 ? ["", ...cierre] : []),
    ].join("\n");
  }, [datos, esEjemplo, fechaTexto, r, descuentoPct]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(textoPlano);
      setEstadoCopia("Presupuesto copiado. Pégalo en tu correo o documento.");
    } catch {
      textoRef.current?.focus();
      textoRef.current?.select();
      setEstadoCopia("No se pudo copiar automáticamente: el texto queda seleccionado para copiarlo a mano.");
    }
  };

  const campoTexto = (
    key: keyof Datos,
    label: string,
    opts?: { type?: string; placeholder?: string; autoComplete?: string }
  ) => (
    <div>
      <label htmlFor={`dato-${key}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`dato-${key}`}
        type={opts?.type ?? "text"}
        value={datos[key]}
        placeholder={opts?.placeholder}
        autoComplete={opts?.autoComplete}
        onChange={(e) => setDato(key, e.target.value)}
        className={`${inputClass} mt-1.5`}
      />
    </div>
  );

  const campoNumero = (
    id: string,
    label: string,
    value: number,
    onChange: (n: number) => void,
    help?: string
  ) => (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        step="any"
        value={value === 0 ? "" : value}
        placeholder="0"
        onChange={(e) => {
          tocar();
          onChange(parseNumero(e.target.value));
        }}
        className={`${inputClass} mt-1.5`}
      />
      {help && <span className={helpClass}>{help}</span>}
    </div>
  );

  const resumenFila = (label: string, valor: string, fuerte = false, key?: string) => (
    <div key={key} className="flex items-baseline justify-between gap-4">
      <dt className="text-sm text-background/80">{label}</dt>
      <dd
        className={
          fuerte
            ? "font-display text-3xl font-extrabold leading-none tabular-nums text-accent"
            : "font-semibold tabular-nums text-background"
        }
      >
        {valor}
      </dd>
    </div>
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Impresion: solo el documento del cliente, sin menu, herramienta ni
          contenido de la pagina. :has() colapsa el resto; la visibilidad es
          el respaldo para navegadores sin :has(). */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #presupuesto-documento, #presupuesto-documento * { visibility: visible !important; }
          #presupuesto-documento { position: absolute; top: 0; left: 0; width: 100%; border: none !important; }
          body *:not(:has(#presupuesto-documento)):not(#presupuesto-documento):not(#presupuesto-documento *) { display: none !important; }
        }
      `}</style>

      <p className="border-l-4 border-accent bg-white px-4 py-3 text-sm leading-relaxed text-foreground-muted">
        {esEjemplo ? (
          <>
            <strong className="text-foreground">Ejemplo ilustrativo precargado.</strong> Las cifras son
            inventadas para que veas cómo funciona: cambia los datos, las partidas y el margen por los
            de tu evento. Nada se guarda ni sale de tu navegador.
          </>
        ) : (
          <>
            Estás trabajando con tus datos. Nada se guarda ni sale de tu navegador: si recargas la
            página, vuelves al ejemplo.
          </>
        )}
      </p>

      <div className="grid items-start gap-8 lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col gap-8">
          <section className="card" aria-labelledby="titulo-datos">
            <h2 id="titulo-datos" className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
              1 · Datos del evento y del cliente
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {campoTexto("empresa", "Tu empresa organizadora", { autoComplete: "organization" })}
              {campoTexto("cliente", "Cliente")}
              {campoTexto("evento", "Evento")}
              {campoTexto("fecha", "Fecha del evento", { type: "date" })}
              {campoTexto("lugar", "Lugar")}
              {campoTexto("asistentes", "Asistentes previstos", { placeholder: "120" })}
              {campoTexto("referencia", "Referencia del presupuesto", { placeholder: "PRES-001" })}
              {campoTexto("validez", "Validez del presupuesto")}
            </div>
          </section>

          <section className="card" aria-labelledby="titulo-partidas">
            <h2 id="titulo-partidas" className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
              2 · Partidas a coste
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
              Escribe lo que te cuesta cada partida (proveedores, personal, material), sin IVA. El
              precio de venta lo calcula la plantilla con tu margen; el cliente solo ve ese precio de
              venta, nunca tu coste.
            </p>
            <div className="mt-5 flex flex-col gap-4">
              {r.lineas.map((l, i) => (
                <fieldset key={l.id} className="border border-border bg-background p-4">
                  <legend className="px-1 text-xs font-bold uppercase tracking-[0.06em] text-muted">
                    Partida {i + 1} · {l.categoria}
                  </legend>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor={`concepto-${l.id}`} className={labelClass}>
                        Concepto
                      </label>
                      <input
                        id={`concepto-${l.id}`}
                        type="text"
                        value={l.concepto}
                        placeholder="Ej.: catering por asistente"
                        onChange={(e) => setPartida(l.id, { concepto: e.target.value })}
                        className={`${inputClass} mt-1.5 bg-white`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`categoria-${l.id}`} className={labelClass}>
                        Categoría
                      </label>
                      <select
                        id={`categoria-${l.id}`}
                        value={l.categoria}
                        onChange={(e) => setPartida(l.id, { categoria: e.target.value })}
                        className={`${inputClass} mt-1.5 bg-white`}
                      >
                        {CATEGORIAS.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`iva-${l.id}`} className={labelClass}>
                        IVA de la partida
                      </label>
                      <select
                        id={`iva-${l.id}`}
                        value={l.iva}
                        disabled={modoIva === "global"}
                        onChange={(e) => setPartida(l.id, { iva: Number(e.target.value) as TipoIva })}
                        className={`${inputClass} mt-1.5 bg-white disabled:opacity-50`}
                      >
                        <option value={21}>21 %</option>
                        <option value={10}>10 %</option>
                      </select>
                      {modoIva === "global" && (
                        <span className={helpClass}>Manda el IVA global de abajo.</span>
                      )}
                    </div>
                    <div>
                      <label htmlFor={`cantidad-${l.id}`} className={labelClass}>
                        Cantidad
                      </label>
                      <input
                        id={`cantidad-${l.id}`}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={l.cantidad === 0 ? "" : l.cantidad}
                        placeholder="0"
                        onChange={(e) => setPartida(l.id, { cantidad: parseNumero(e.target.value) })}
                        className={`${inputClass} mt-1.5 bg-white`}
                      />
                    </div>
                    <div>
                      <label htmlFor={`coste-${l.id}`} className={labelClass}>
                        Coste unitario (€, sin IVA)
                      </label>
                      <input
                        id={`coste-${l.id}`}
                        type="number"
                        inputMode="decimal"
                        min={0}
                        step="any"
                        value={l.costeUnitario === 0 ? "" : l.costeUnitario}
                        placeholder="0"
                        onChange={(e) =>
                          setPartida(l.id, { costeUnitario: parseNumero(e.target.value) })
                        }
                        className={`${inputClass} mt-1.5 bg-white`}
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3 text-sm">
                    <p className="tabular-nums text-foreground-muted">
                      Coste: <strong className="text-foreground">{eur.format(l.coste)}</strong>
                      {"  ·  "}Precio de venta:{" "}
                      <strong className="text-foreground">{eur.format(l.venta)}</strong>
                      {l.cantidad > 0 && (
                        <> ({eur.format(l.ventaUnitaria)} por unidad)</>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => quitarPartida(l.id)}
                      disabled={partidas.length <= 1}
                      className="inline-flex items-center gap-1.5 font-semibold text-foreground underline decoration-2 underline-offset-4 disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label={`Eliminar partida ${i + 1}${l.concepto ? `: ${l.concepto}` : ""}`}
                    >
                      <Trash2 size={15} aria-hidden />
                      Eliminar
                    </button>
                  </div>
                </fieldset>
              ))}
            </div>
            <button type="button" onClick={anadirPartida} className="btn-secondary mt-5">
              <Plus size={16} aria-hidden />
              Añadir partida
            </button>
          </section>

          <section className="card" aria-labelledby="titulo-margen">
            <h2 id="titulo-margen" className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
              3 · Margen, IVA y descuento
            </h2>

            <fieldset className="mt-5">
              <legend className={labelClass}>Cómo calculas tu margen</legend>
              <div className="mt-2 flex flex-col gap-2">
                <label className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <input
                    type="radio"
                    name="modo-margen"
                    value="venta"
                    checked={modoMargen === "venta"}
                    onChange={() => {
                      tocar();
                      setModoMargen("venta");
                    }}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#16181b]"
                  />
                  <span>
                    <strong>Margen sobre venta</strong> (recomendado): de cada 100 € que cobras sin
                    IVA, el porcentaje que pongas es tu margen. Precio = coste ÷ (1 − margen).
                  </span>
                </label>
                <label className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <input
                    type="radio"
                    name="modo-margen"
                    value="coste"
                    checked={modoMargen === "coste"}
                    onChange={() => {
                      tocar();
                      setModoMargen("coste");
                    }}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#16181b]"
                  />
                  <span>
                    <strong>Margen sobre coste</strong> (recargo): añades ese porcentaje sobre lo que
                    te cuesta. Precio = coste × (1 + margen). Con el mismo porcentaje, el precio y tu
                    margen real son menores que sobre venta.
                  </span>
                </label>
              </div>
            </fieldset>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {campoNumero(
                "margen-pct",
                modoMargen === "venta" ? "% de margen sobre venta" : "% de recargo sobre coste",
                margenPct,
                (n) => setMargenPct(clamp(n, modoMargen === "venta" ? 90 : 300)),
                modoMargen === "venta"
                  ? "Ejemplo: 20 % sobre venta convierte 8.000 € de coste en 10.000 € de precio."
                  : "Ejemplo: 20 % sobre coste convierte 8.000 € de coste en 9.600 € de precio."
              )}
              {campoNumero(
                "descuento-pct",
                "% de descuento (opcional)",
                descuentoPct,
                (n) => setDescuentoPct(clamp(n, 100)),
                "Se aplica sobre el subtotal de venta, antes del IVA, y se reparte entre las partidas."
              )}
            </div>

            <fieldset className="mt-6">
              <legend className={labelClass}>IVA</legend>
              <div className="mt-2 flex flex-col gap-2">
                <label className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <input
                    type="radio"
                    name="modo-iva"
                    value="partida"
                    checked={modoIva === "partida"}
                    onChange={() => {
                      tocar();
                      setModoIva("partida");
                    }}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#16181b]"
                  />
                  <span>
                    <strong>Por partida</strong>: cada partida lleva su tipo (21 % o 10 %) y el IVA se
                    desglosa por tipo al final.
                  </span>
                </label>
                <label className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground">
                  <input
                    type="radio"
                    name="modo-iva"
                    value="global"
                    checked={modoIva === "global"}
                    onChange={() => {
                      tocar();
                      setModoIva("global");
                    }}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#16181b]"
                  />
                  <span>
                    <strong>Un solo tipo para todo</strong> el presupuesto.
                  </span>
                </label>
              </div>
              {modoIva === "global" && (
                <div className="mt-4 max-w-xs">
                  <label htmlFor="iva-global" className={labelClass}>
                    Tipo de IVA global
                  </label>
                  <select
                    id="iva-global"
                    value={ivaGlobal}
                    onChange={(e) => {
                      tocar();
                      setIvaGlobal(Number(e.target.value) as TipoIva);
                    }}
                    className={`${inputClass} mt-1.5`}
                  >
                    <option value={21}>21 %</option>
                    <option value={10}>10 %</option>
                  </select>
                </div>
              )}
              <p className={`${helpClass} mt-3`}>
                El tipo aplicable depende del servicio concreto y de cómo se facture el conjunto; esta
                plantilla no es asesoría fiscal. Confirma el tipo de cada partida con tu gestoría
                antes de enviar el presupuesto.
              </p>
            </fieldset>
          </section>

          <section className="card" aria-labelledby="titulo-condiciones">
            <h2 id="titulo-condiciones" className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
              4 · Condiciones
            </h2>
            <div className="mt-5 flex flex-col gap-5">
              <div>
                <label htmlFor="dato-condiciones" className={labelClass}>
                  Condiciones de pago y cambios
                </label>
                <textarea
                  id="dato-condiciones"
                  rows={4}
                  value={datos.condiciones}
                  onChange={(e) => setDato("condiciones", e.target.value)}
                  className={`${inputClass} mt-1.5 leading-relaxed`}
                />
                <span className={helpClass}>
                  Texto por defecto prudente: adáptalo a tu contrato y a tu política de cancelación
                  antes de usarlo con un cliente.
                </span>
              </div>
              <div>
                <label htmlFor="dato-notas" className={labelClass}>
                  Notas para el cliente (opcional)
                </label>
                <textarea
                  id="dato-notas"
                  rows={2}
                  value={datos.notas}
                  placeholder="Ej.: no incluye alquiler de sala adicional ni horas extra de personal."
                  onChange={(e) => setDato("notas", e.target.value)}
                  className={`${inputClass} mt-1.5 leading-relaxed`}
                />
              </div>
            </div>
          </section>
        </div>

        <section
          className="bg-ink p-6 text-background sm:p-8 lg:sticky lg:top-24"
          aria-labelledby="titulo-resumen"
        >
          <span aria-hidden className={`block h-2 w-full ${r.margenEuros >= 0 ? "bg-go" : "bg-stop"}`} />
          <h2 id="titulo-resumen" className="mt-6 font-display text-2xl font-extrabold uppercase leading-none">
            Resumen en vivo
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-background/80">
            Coste y margen son solo para ti: no aparecen en el presupuesto que copias o imprimes para
            el cliente.
          </p>
          <dl className="mt-6 flex flex-col gap-3">
            {resumenFila("Coste total (sin IVA)", eur.format(r.costeTotal))}
            {resumenFila(
              modoMargen === "venta"
                ? `Margen (${num.format(clamp(margenPct, 90))} % sobre venta)`
                : `Margen (${num.format(clamp(margenPct, 300))} % sobre coste)`,
              eur.format(r.subtotalVenta - r.costeTotal)
            )}
            {resumenFila("Subtotal de venta (sin IVA)", eur.format(r.subtotalVenta))}
            {r.importeDescuento > 0 &&
              resumenFila(
                `Descuento (${num.format(clamp(descuentoPct, 100))} %)`,
                `−${eur.format(r.importeDescuento)}`
              )}
            {resumenFila("Base imponible", eur.format(r.baseImponible))}
            {r.ivaPorTipo.map((x) =>
              resumenFila(
                `IVA ${x.tipo} % (base ${eur.format(x.base)})`,
                eur.format(x.cuota),
                false,
                `iva-${x.tipo}`
              )
            )}
            <div className="border-t border-background/30 pt-4">
              {resumenFila("Total para el cliente", eur.format(r.total), true)}
            </div>
            {resumenFila(
              r.margenEuros >= 0 ? "Tu margen tras descuento" : "Tu margen tras descuento (negativo)",
              `${eur.format(r.margenEuros)} · ${num.format(r.margenEfectivoPct)} % sobre venta`
            )}
          </dl>

          <div className="mt-8 flex flex-col gap-3">
            <button type="button" onClick={copiar} className="btn-tape w-full">
              <Copy size={16} aria-hidden />
              Copiar presupuesto como texto
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[3rem] w-full items-center justify-center gap-2.5 border-2 border-background px-6 py-3 text-[15px] font-semibold text-background transition-colors hover:bg-background hover:text-ink"
            >
              <Printer size={16} aria-hidden />
              Imprimir o guardar en PDF
            </button>
            <p aria-live="polite" className="min-h-5 text-sm text-background/80">
              {estadoCopia}
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <button
                type="button"
                onClick={empezarDeCero}
                className="font-semibold text-background underline decoration-2 underline-offset-4"
              >
                Vaciar y empezar de cero
              </button>
              <button
                type="button"
                onClick={restaurarEjemplo}
                className="inline-flex items-center gap-1.5 font-semibold text-background underline decoration-2 underline-offset-4"
              >
                <RotateCcw size={14} aria-hidden />
                Restaurar el ejemplo
              </button>
            </div>
          </div>

          <h3 className="mt-10 font-display text-xl font-extrabold uppercase leading-none">
            ¿Presupuestas eventos cada semana?
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-background/80">
            Esta plantilla resuelve un presupuesto. Si tu equipo prepara propuestas a diario, el salto
            es generarlas desde un formulario con tus tarifas y tu margen, como en Eventos Barcelona:
            de 1–3 días a 8 minutos por propuesta.
          </p>
          <Link href="/blog/propuestas-comerciales-automaticas" className="btn-tape mt-5 inline-flex">
            Cómo se automatizan las propuestas
            <ArrowRight size={16} aria-hidden />
          </Link>
        </section>
      </div>

      <section aria-labelledby="titulo-documento">
        <h2 id="titulo-documento" className="font-display text-3xl font-extrabold uppercase leading-none text-foreground">
          El presupuesto que ve tu cliente
        </h2>
        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-foreground-muted">
          Esto es lo que se imprime (o se guarda en PDF desde el diálogo de impresión) y lo que copia
          el botón de texto plano: precios de venta, base imponible, IVA desglosado y total. Sin tu
          coste ni tu margen.
        </p>

        <article id="presupuesto-documento" className="card mt-5">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-ink pb-5">
            <div>
              <p className="font-display text-3xl font-extrabold uppercase leading-none text-foreground">
                Presupuesto de evento
              </p>
              {esEjemplo && <p className="tag mt-3">Ejemplo ilustrativo</p>}
              {datos.empresa && <p className="mt-2 font-semibold text-foreground">{datos.empresa}</p>}
            </div>
            <dl className="text-sm leading-relaxed text-foreground-muted">
              {datos.referencia && (
                <div>
                  <dt className="inline font-semibold text-foreground">Referencia: </dt>
                  <dd className="inline">{datos.referencia}</dd>
                </div>
              )}
              {datos.validez && (
                <div>
                  <dt className="inline font-semibold text-foreground">Validez: </dt>
                  <dd className="inline">{datos.validez}</dd>
                </div>
              )}
            </dl>
          </div>

          <dl className="mt-5 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {datos.cliente && (
              <div>
                <dt className="inline font-semibold text-foreground">Cliente: </dt>
                <dd className="inline text-foreground-muted">{datos.cliente}</dd>
              </div>
            )}
            {datos.evento && (
              <div>
                <dt className="inline font-semibold text-foreground">Evento: </dt>
                <dd className="inline text-foreground-muted">{datos.evento}</dd>
              </div>
            )}
            {fechaTexto && (
              <div>
                <dt className="inline font-semibold text-foreground">Fecha: </dt>
                <dd className="inline text-foreground-muted">{fechaTexto}</dd>
              </div>
            )}
            {datos.lugar && (
              <div>
                <dt className="inline font-semibold text-foreground">Lugar: </dt>
                <dd className="inline text-foreground-muted">{datos.lugar}</dd>
              </div>
            )}
            {datos.asistentes && (
              <div>
                <dt className="inline font-semibold text-foreground">Asistentes previstos: </dt>
                <dd className="inline text-foreground-muted">{datos.asistentes}</dd>
              </div>
            )}
          </dl>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-sm">
              <caption className="sr-only">Partidas del presupuesto, importes sin IVA</caption>
              <thead>
                <tr className="border-b-2 border-ink text-left">
                  <th scope="col" className="py-2 pr-4 font-bold text-foreground">Concepto</th>
                  <th scope="col" className="py-2 pr-4 text-right font-bold text-foreground">Cantidad</th>
                  <th scope="col" className="py-2 pr-4 text-right font-bold text-foreground">Precio unitario</th>
                  <th scope="col" className="py-2 text-right font-bold text-foreground">Importe</th>
                </tr>
              </thead>
              <tbody>
                {r.lineas
                  .filter((l) => l.concepto.trim() !== "" || l.venta > 0)
                  .map((l) => (
                    <tr key={l.id} className="border-b border-border">
                      <td className="py-2.5 pr-4 text-foreground">
                        {l.concepto || l.categoria}
                        <span className="block text-xs text-muted">{l.categoria}</span>
                      </td>
                      <td className="py-2.5 pr-4 text-right tabular-nums text-foreground-muted">
                        {num.format(l.cantidad)}
                      </td>
                      <td className="py-2.5 pr-4 text-right tabular-nums text-foreground-muted">
                        {eur.format(l.ventaUnitaria)}
                      </td>
                      <td className="py-2.5 text-right font-semibold tabular-nums text-foreground">
                        {eur.format(l.venta)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs text-muted">Importes de las partidas sin IVA.</p>

          <dl className="ml-auto mt-6 flex max-w-sm flex-col gap-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-foreground-muted">Subtotal (sin IVA)</dt>
              <dd className="tabular-nums text-foreground">{eur.format(r.subtotalVenta)}</dd>
            </div>
            {r.importeDescuento > 0 && (
              <>
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground-muted">
                    Descuento ({num.format(clamp(descuentoPct, 100))} %)
                  </dt>
                  <dd className="tabular-nums text-foreground">−{eur.format(r.importeDescuento)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-foreground-muted">Base imponible</dt>
                  <dd className="tabular-nums text-foreground">{eur.format(r.baseImponible)}</dd>
                </div>
              </>
            )}
            {r.ivaPorTipo.map((x) => (
              <div key={x.tipo} className="flex justify-between gap-4">
                <dt className="text-foreground-muted">
                  IVA {x.tipo} % sobre {eur.format(x.base)}
                </dt>
                <dd className="tabular-nums text-foreground">{eur.format(x.cuota)}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3">
              <dt className="font-bold text-foreground">Total</dt>
              <dd className="font-display text-3xl font-extrabold leading-none tabular-nums text-foreground">
                {eur.format(r.total)}
              </dd>
            </div>
          </dl>

          {(datos.condiciones || datos.notas) && (
            <div className="mt-8 border-t border-border pt-5 text-sm leading-relaxed text-foreground-muted">
              {datos.condiciones && (
                <p>
                  <strong className="text-foreground">Condiciones.</strong> {datos.condiciones}
                </p>
              )}
              {datos.notas && (
                <p className="mt-3">
                  <strong className="text-foreground">Notas.</strong> {datos.notas}
                </p>
              )}
            </div>
          )}
        </article>

        <div className="mt-6">
          <label htmlFor="presupuesto-texto" className={labelClass}>
            El mismo presupuesto en texto plano (para pegar en un correo)
          </label>
          <textarea
            id="presupuesto-texto"
            ref={textoRef}
            readOnly
            rows={14}
            value={textoPlano}
            className="mt-1.5 w-full border border-border bg-white px-4 py-3 font-mono text-[13px] leading-relaxed text-foreground"
          />
        </div>
      </section>
    </div>
  );
}
