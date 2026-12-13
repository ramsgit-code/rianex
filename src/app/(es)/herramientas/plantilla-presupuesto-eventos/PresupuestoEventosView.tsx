import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { PlantillaPresupuestoEventos } from "@/components/PlantillaPresupuestoEventos";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";

// Plantilla interactiva de presupuesto para una empresa organizadora de
// eventos. Solo en espanol: el hueco de busqueda («plantilla presupuesto
// eventos empresa organizadora») es espanol, con margen sobre venta e IVA
// 21/10 %; no hay version EN y el metadata no debe anunciar hreflang hacia
// una ruta inexistente (ver page.tsx).
//
// La herramienta es interactiva, pero la estructura del presupuesto, la
// formula del margen con ejemplo numerico, los errores frecuentes y las
// preguntas van en el HTML del servidor: es lo que leen Google y los
// asistentes de IA. El caso de Eventos Barcelona usa solo cifras del repo
// (propuestas de 1-3 dias a 8 minutos; -85 % de tiempo de respuesta).

export const PRESUPUESTO_EVENTOS_PATH = "/herramientas/plantilla-presupuesto-eventos";

export const PRESUPUESTO_EVENTOS_COPY = {
  seoTitle: "Plantilla presupuesto eventos empresa organizadora",
  metaDescription:
    "Plantilla interactiva y gratuita de presupuesto para empresas organizadoras de eventos: partidas a coste, margen sobre venta o sobre coste, IVA 21 % o 10 %, descuento y documento listo para copiar o imprimir. Sin registro.",
  tag: "Herramienta gratuita",
  h1: "Plantilla de presupuesto para una empresa organizadora de eventos",
  description:
    "Mete tus partidas a coste —espacio, catering, producción audiovisual, personal, decoración, transporte—, aplica tu margen sobre venta o sobre coste y el IVA que corresponda a cada partida, y sal con un presupuesto listo para copiar como texto o imprimir en PDF. Sin registro: todo se calcula en tu navegador y el cliente nunca ve tu coste ni tu margen.",
};

const ESTRUCTURA: { bloque: string; incluye: string; error: string }[] = [
  {
    bloque: "Cabecera",
    incluye:
      "Tu empresa, el cliente, el evento, la fecha, el lugar, los asistentes previstos y una referencia. Es lo que permite identificar el presupuesto meses después y lo primero que comprueba el cliente: que es su evento y no una plantilla genérica.",
    error: "Enviar el presupuesto sin fecha ni asistentes: cualquier cambio posterior se convierte en una discusión sin punto de partida.",
  },
  {
    bloque: "Partidas con precio de venta",
    incluye:
      "Cada concepto con cantidad, precio unitario e importe, agrupado por categoría (espacio, catering, producción audiovisual, personal, decoración, transporte, otros). Precio de venta, nunca tu coste ni tu margen.",
    error: "Un único importe global («organización del evento: 15.000 €»): el cliente no puede comparar, pide el desglose y la negociación se hace sobre el total, no sobre partidas.",
  },
  {
    bloque: "Subtotal, descuento y base imponible",
    incluye:
      "El subtotal sin IVA, el descuento si lo hay (en porcentaje y en euros) y la base imponible resultante. El descuento se aplica antes del IVA y queda visible como gesto comercial, no escondido en los precios.",
    error: "Bajar el precio retocando partidas a mano: se pierde el margen real de cada una y el siguiente presupuesto parte de precios ya rebajados.",
  },
  {
    bloque: "IVA desglosado y total",
    incluye:
      "La cuota de IVA separada por tipo (por ejemplo, base al 10 % y base al 21 %) y el total final. El cliente empresa necesita el desglose para su contabilidad; el particular, el total claro.",
    error: "Dar solo el total con IVA incluido a una empresa, o solo la base a un particular que luego se sorprende con el total.",
  },
  {
    bloque: "Condiciones y validez",
    incluye:
      "Anticipo para reservar fecha y proveedores, cuándo se paga el resto, qué pasa si cambian asistentes u horarios, y hasta cuándo vale el presupuesto. Por escrito y en el mismo documento que el precio.",
    error: "Presupuesto sin validez: el cliente lo acepta tres meses después, con los proveedores ya más caros, y el margen se lo come la diferencia.",
  },
  {
    bloque: "Siguiente paso",
    incluye:
      "Qué tiene que hacer el cliente para aceptar (responder al correo, firmar, pagar el anticipo) y qué ocurre después. Un presupuesto sin siguiente paso se queda en la bandeja de entrada.",
    error: "Cerrar con «quedamos a su disposición»: nadie sabe si la fecha está reservada o no.",
  },
];

const ERRORES: string[] = [
  "Confundir margen sobre venta con recargo sobre coste. Es el error más caro y el más silencioso: con un 20 % «de margen» aplicado sobre coste, tu margen real sobre venta es del 16,7 %, y en un evento de 10.000 € son 400 € que creías ganar y no ganas.",
  "Presupuestar el catering por asistente sin fijar un mínimo de comensales ni una fecha de cierre de asistentes: si vienen 90 en vez de 120, el espacio y el personal ya están contratados igual.",
  "Olvidar partidas que no factura un proveedor pero cuestan dinero: horas de coordinación previas, montaje y desmontaje, horas extra de personal, material fungible, desplazamientos del equipo y un colchón de imprevistos.",
  "Aplicar un único tipo de IVA a todo sin comprobarlo. En un evento conviven servicios con tipos distintos y el tipo aplicable depende del servicio y de cómo se facture el conjunto: confírmalo con tu gestoría, no con una plantilla.",
  "No poner validez ni anticipo. Sin anticipo no hay reserva de proveedores; sin validez, el precio queda abierto mientras los costes se mueven.",
  "Enviar el Excel de costes o una captura de la hoja interna. El cliente ve tu margen, negocia sobre él y, de paso, ve los nombres y precios de tus proveedores.",
  "Copiar el presupuesto del evento anterior y cambiar solo el nombre: quedan la fecha, los asistentes o una partida que ya no aplica, y el error lo descubre el cliente.",
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "¿Qué IVA lleva el presupuesto de un evento, 21 % o 10 %?",
    a: "Depende del servicio concreto y de cómo se facture el conjunto, así que esta plantilla te deja elegir 21 % o 10 % por partida o un solo tipo global, pero no decide por ti: no es asesoría fiscal. En la práctica, en un mismo evento pueden convivir partidas con tipos distintos (por eso el documento desglosa la base y la cuota de cada tipo). Confirma el tipo de cada partida con tu gestoría antes de enviar el presupuesto, sobre todo si facturas un paquete cerrado en una sola línea.",
  },
  {
    q: "¿Margen sobre venta o margen sobre coste: cuál uso?",
    a: "Si tu objetivo es quedarte un porcentaje de lo que cobras, margen sobre venta: precio = coste ÷ (1 − margen). Con un coste de 8.000 € y un 20 % sobre venta, el precio es 10.000 € y tu margen, 2.000 €. Si aplicas ese mismo 20 % sobre coste (recargo), el precio es 9.600 € y tu margen real sobre venta baja al 16,7 %. Ninguno es «el correcto» en abstracto, pero hay que saber cuál estás usando: la mayoría de empresas que dicen trabajar «con un 20 % de margen» quieren decir sobre venta y calculan sobre coste.",
  },
  {
    q: "¿Cuánto anticipo pido al aceptar el presupuesto?",
    a: "Lo habitual en organización de eventos es pedir un anticipo que cubra lo que tienes que reservar y pagar por adelantado a proveedores (espacio, catering, producción), y el resto antes del evento o a su finalización según tu contrato. La plantilla trae por defecto un 40 % a la aceptación y el 60 % restante 7 días antes, como texto prudente y editable: adáptalo a tus costes de reserva y a tu política de cancelación, que debe estar en tu contrato, no solo en el presupuesto.",
  },
  {
    q: "¿Qué validez pongo en el presupuesto?",
    a: "La que puedas sostener con tus proveedores: si el espacio y el catering te mantienen precio dos semanas, una validez de 15 días es razonable. Pasada la validez, el presupuesto se revisa antes de aceptar, no se honra automáticamente. La plantilla trae 15 días por defecto y es editable; lo importante es que la validez exista y esté en el documento, junto a la fecha de emisión o la referencia.",
  },
  {
    q: "¿Qué pasa si el cliente pide cambios después de aceptar?",
    a: "Que el presupuesto original es el punto de partida: cambios de asistentes, horarios, menú o producción se presupuestan como diferencia sobre las partidas afectadas y se confirman por escrito antes del evento, con el mismo margen y el IVA que corresponda. Por eso conviene que las partidas estén desglosadas y que las condiciones digan expresamente que los cambios pueden modificar el importe. Si cada cambio se negocia de memoria, el margen se escapa en «pequeños ajustes» que nadie factura.",
  },
  {
    q: "¿El cliente ve mi coste y mi margen?",
    a: "No. En la herramienta, el coste y el margen solo aparecen en tu resumen interno. El documento que copias como texto o imprimes para el cliente lleva precio de venta por partida, subtotal, descuento si lo hay, base imponible, IVA desglosado y total. Es la diferencia entre una hoja de costes interna y un presupuesto profesional: el cliente compara precios de venta, no tu estructura de costes.",
  },
  {
    q: "¿Se guardan los datos que meto en la plantilla?",
    a: "No. El cálculo se hace en tu navegador, sin registro y sin enviar los datos a ningún servidor. Si recargas la página, vuelves al ejemplo precargado, así que copia o imprime tu presupuesto antes de cerrarla. Solo se registra, si aceptas la analítica, que alguien usó la herramienta.",
  },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: PRESUPUESTO_EVENTOS_COPY.h1,
    description: PRESUPUESTO_EVENTOS_COPY.metaDescription,
    url: `${SITE_URL}${PRESUPUESTO_EVENTOS_PATH}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    inLanguage: "es-ES",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    creator: { "@type": "Person", name: RAMIRO.name, sameAs: [RAMIRO.linkedin] },
    provider: {
      "@type": "ProfessionalService",
      "@id": ORGANIZATION_ID,
      name: "Rianex",
      url: SITE_URL,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: PRESUPUESTO_EVENTOS_COPY.h1,
        item: `${SITE_URL}${PRESUPUESTO_EVENTOS_PATH}`,
      },
    ],
  },
];

function TituloSeccion({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">
      {children}
    </h2>
  );
}

export function PresupuestoEventosView() {
  const t = PRESUPUESTO_EVENTOS_COPY;

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={t.tag} title={t.h1} description={t.description} wide>
        <div className="flex flex-col gap-16">
          <PlantillaPresupuestoEventos />

          <Reveal>
            <section>
              <TituloSeccion>Cómo se estructura un presupuesto de evento profesional</TituloSeccion>
              <p className="measure mt-4 leading-relaxed text-foreground-muted">
                Un presupuesto de evento que se acepta sin idas y vueltas tiene seis bloques, siempre
                en el mismo orden. La plantilla de arriba los genera todos; esta tabla es la lista de
                comprobación para revisar cualquier presupuesto antes de enviarlo, lo hagas con esta
                herramienta o con tu hoja de cálculo.
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b-2 border-ink">
                      <th scope="col" className="py-3 pr-4 font-bold text-foreground">Bloque</th>
                      <th scope="col" className="py-3 pr-4 font-bold text-foreground">Qué incluye</th>
                      <th scope="col" className="py-3 font-bold text-foreground">Error que evita</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ESTRUCTURA.map((fila) => (
                      <tr key={fila.bloque} className="border-b border-border align-top">
                        <th scope="row" className="py-3 pr-4 font-semibold text-foreground">
                          {fila.bloque}
                        </th>
                        <td className="py-3 pr-4 leading-relaxed text-foreground-muted">{fila.incluye}</td>
                        <td className="py-3 leading-relaxed text-foreground-muted">{fila.error}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-8 md:grid-cols-2">
              <div>
                <TituloSeccion>Margen sobre venta o sobre coste</TituloSeccion>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Son dos cuentas distintas que comparten nombre, y confundirlas es la forma más
                  silenciosa de ganar menos en cada evento. El{" "}
                  <strong className="text-foreground">margen sobre venta</strong> es el porcentaje del
                  precio final (sin IVA) que te quedas. El{" "}
                  <strong className="text-foreground">margen sobre coste</strong> —en realidad un
                  recargo— es el porcentaje que añades sobre lo que te cuesta. Con el mismo
                  porcentaje, el recargo siempre da un precio menor.
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  <li className="font-mono text-[13px] leading-relaxed text-foreground-muted">
                    Precio con margen sobre venta = coste ÷ (1 − margen)
                  </li>
                  <li className="font-mono text-[13px] leading-relaxed text-foreground-muted">
                    Precio con recargo sobre coste = coste × (1 + recargo)
                  </li>
                  <li className="font-mono text-[13px] leading-relaxed text-foreground-muted">
                    Margen real sobre venta = (precio − coste) ÷ precio
                  </li>
                </ul>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Por eso la plantilla calcula por defecto con margen sobre venta y te enseña, en el
                  resumen interno, tu margen en euros y tu margen efectivo sobre venta después del
                  descuento: si concedes un 10 % de descuento sobre un margen del 20 %, tu margen
                  real ya no es del 20 %, y conviene verlo antes de enviar, no al cerrar el evento.
                </p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
                  El mismo 20 %, dos precios
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                  Ejemplo con un coste total de proveedores y personal de 8.000 €, sin IVA:
                </p>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[26rem] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b-2 border-ink">
                        <th scope="col" className="py-2.5 pr-4 font-bold text-foreground">Cálculo</th>
                        <th scope="col" className="py-2.5 pr-4 text-right font-bold text-foreground">Precio</th>
                        <th scope="col" className="py-2.5 pr-4 text-right font-bold text-foreground">Tu margen</th>
                        <th scope="col" className="py-2.5 text-right font-bold text-foreground">Margen s/ venta</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-border">
                        <th scope="row" className="py-2.5 pr-4 font-semibold text-foreground">
                          20 % sobre venta
                        </th>
                        <td className="py-2.5 pr-4 text-right tabular-nums text-foreground">10.000 €</td>
                        <td className="py-2.5 pr-4 text-right tabular-nums text-foreground">2.000 €</td>
                        <td className="py-2.5 text-right tabular-nums text-foreground">20 %</td>
                      </tr>
                      <tr className="border-b border-border">
                        <th scope="row" className="py-2.5 pr-4 font-semibold text-foreground">
                          20 % sobre coste
                        </th>
                        <td className="py-2.5 pr-4 text-right tabular-nums text-foreground">9.600 €</td>
                        <td className="py-2.5 pr-4 text-right tabular-nums text-foreground">1.600 €</td>
                        <td className="py-2.5 text-right tabular-nums text-foreground">16,7 %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  La diferencia son 400 € en un solo evento. Si tu empresa presupuesta dos eventos al
                  mes con ese tamaño, confundir las dos cuentas cuesta unos 9.600 € al año de margen
                  que creías estar ganando.
                </p>
                <h3 className="mt-8 font-display text-2xl font-extrabold uppercase leading-none text-foreground">
                  IVA y descuento, sin asesoría fiscal
                </h3>
                <p className="mt-3 leading-relaxed text-foreground-muted">
                  La plantilla aplica el descuento sobre el subtotal de venta y calcula el IVA sobre la
                  base resultante, desglosando cada tipo (21 % o 10 %) por separado. Qué tipo
                  corresponde a cada partida depende del servicio y de cómo factures el conjunto: es
                  una decisión de tu gestoría, no de una plantilla, y por eso el tipo es seleccionable
                  partida a partida en vez de venir impuesto.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <TituloSeccion>Errores frecuentes al presupuestar un evento</TituloSeccion>
              <ul className="mt-6 flex flex-col divide-y divide-border border-y-2 border-ink">
                {ERRORES.map((error) => (
                  <li key={error} className="py-4 leading-relaxed text-foreground-muted">
                    {error}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section className="bg-ink p-6 text-background sm:p-10">
              <span aria-hidden className="block h-2 w-full bg-accent" />
              <h2 className="mt-6 font-display text-4xl font-extrabold uppercase leading-[0.95]">
                De la plantilla a la propuesta automática
              </h2>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-background/80">
                Esta plantilla resuelve un presupuesto cada vez, a mano. Es suficiente si presupuestas
                unos pocos eventos al mes. El problema aparece cuando el equipo prepara propuestas a
                diario: cada una tarda entre 1 y 3 días entre la llamada, el cálculo, la maquetación
                y la revisión, cada comercial aplica el margen a su manera y el cliente recibe antes
                la propuesta de un competidor.
              </p>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-background/80">
                Es el caso de{" "}
                <strong className="text-background">Eventos Barcelona</strong>, una empresa
                organizadora de eventos cliente de Rianex: el comercial rellena un formulario interno
                de 3 a 5 minutos tras la llamada (tipo de evento, fechas, aforo, ciudad, margen
                aplicable) y el sistema genera la propuesta web personalizada con PDF y la envía por
                correo, con seguimiento en el CRM. Pasaron de tardar entre 1 y 3 días por propuesta a{" "}
                <strong className="text-background">8 minutos</strong>, un 85 % menos de tiempo de
                respuesta. La plantilla calcula el precio; el sistema automático además lo maqueta, lo
                envía y lo sigue sin que nadie copie cifras.
              </p>
              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <Link href="/blog/propuestas-comerciales-automaticas" className="card group block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    Propuestas comerciales automáticas con IA <ArrowRight size={15} className="inline" aria-hidden />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">
                    Qué debe incluir una propuesta, cómo se automatiza paso a paso y el ejemplo de
                    Eventos Barcelona.
                  </span>
                </Link>
                <Link href="/casos-de-exito/eventos-barcelona" className="card group block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    Caso Eventos Barcelona <ArrowRight size={15} className="inline" aria-hidden />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">
                    Propuestas en 8 minutos y el resto de procesos automatizados de una empresa de
                    eventos real.
                  </span>
                </Link>
                <Link href="/ofertas" className="card group block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    Ofertas a precio cerrado <ArrowRight size={15} className="inline" aria-hidden />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">
                    Alcance, plazo y precio publicados de los sistemas que implantamos, y la consultoría
                    gratuita para mapear tu proceso de propuestas.
                  </span>
                </Link>
              </div>
              <p className="mt-6 text-sm leading-relaxed text-background/80">
                El servicio completo está descrito en el{" "}
                <Link
                  href="/servicios/generador-de-propuestas"
                  className="font-semibold text-accent underline decoration-2 underline-offset-4"
                >
                  generador automático de propuestas comerciales
                </Link>{" "}
                y el encaje por sector en{" "}
                <Link
                  href="/soluciones/eventos"
                  className="font-semibold text-accent underline decoration-2 underline-offset-4"
                >
                  automatización con IA para empresas de eventos
                </Link>
                .
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <TituloSeccion>Preguntas frecuentes</TituloSeccion>
              <div className="mt-6 flex flex-col divide-y divide-ink border-y-2 border-ink">
                {FAQS.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-foreground-muted">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </PageShell>
    </>
  );
}
