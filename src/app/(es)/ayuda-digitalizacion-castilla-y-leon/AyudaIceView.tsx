import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL } from "@/lib/seo";

// Ayuda de digitalizacion basica del ICE para microempresas de Castilla y
// Leon (radar del 14-dic-2026, idea 1). Solo en espanol: la ayuda es
// autonomica y no hay version EN (ver page.tsx).
//
// Datos comprobados en el extracto del BOCYL de 28-10-2026 (BDNS 937837) y
// en las bases (Orden EYH/575/2026). La convocatoria solo cubre gasto pagado
// en 2026 y la solicitud cierra el 15-feb-2027.
//
// 18-dic-2026: la oferta primer-crm-ayuda-ice-castilla-y-leon se retiro de
// ofertas.ts (habia que firmar antes del 18-dic para llegar a pagar en 2026).
// La pagina sigue explicando la ayuda a quien ya hizo el proyecto en 2026 y
// dice que uno nuevo ya no entra. Si el ICE saca otra convocatoria, se
// actualizan tramos y fechas y se vuelve a poner la oferta; si no, revisarla
// cuando cierre la solicitud (16-feb-2027).

export const AYUDA_ICE_PATH = "/ayuda-digitalizacion-castilla-y-leon";

export const AYUDA_ICE_COPY = {
  seoTitle: "Ayuda de digitalización del ICE en Castilla y León",
  metaDescription:
    "El ICE paga hasta 1.800 € del primer CRM o automatización de microempresas de Castilla y León: cuánto paga, plazos, quién puede pedirla y qué cubre.",
  h1: "Ayuda del ICE para digitalizar tu empresa en Castilla y León",
  description:
    "El ICE paga hasta 1.800 € del primer CRM o de la primera automatización de una empresa de Castilla y León con menos de 10 personas. La convocatoria de 2026 solo cubre proyectos hechos y pagados dentro del año: si el tuyo lo está, puedes pedir la ayuda hasta el 15 de febrero de 2027. Un proyecto que empiece ahora ya no entra, así que aquí te contamos cómo funciona por si el ICE vuelve a convocarla.",
};

const TRAMOS: { proyecto: string; ayuda: string }[] = [
  { proyecto: "De 1.500 € a 2.000 €", ayuda: "1.200 €" },
  { proyecto: "De 2.000 € a 2.500 €", ayuda: "1.500 €" },
  { proyecto: "Desde 2.500 €", ayuda: "1.800 €" },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: "¿Todavía puedo pedir la ayuda?",
    a: "Sí, si el proyecto está hecho, facturado y pagado dentro de 2026. La solicitud se presenta hasta el 15 de febrero de 2027 y se concede por orden de llegada mientras quede presupuesto. Si todavía no has empezado, ya no entra en esta convocatoria.",
  },
  {
    q: "¿Quién presenta la solicitud?",
    a: "La empresa o el autónomo que recibe la ayuda, no el proveedor. El proveedor entrega el presupuesto y la factura con los conceptos que piden las bases, y la solicitud la firmas tú.",
  },
  {
    q: "¿Cuándo se cobra la ayuda?",
    a: "Después. Es una ayuda a gasto ya hecho: la empresa paga el proyecto entero en 2026, presenta la solicitud con la factura ya pagada, y el ICE resuelve. Hay que contar con adelantar el importe completo.",
  },
  {
    q: "¿La ayuda cubre el IVA?",
    a: "No. Los tramos se calculan sobre el importe sin IVA, y el IVA lo paga la empresa como en cualquier compra.",
  },
  {
    q: "¿Y si ya tengo un CRM?",
    a: "La ayuda es para las primeras herramientas digitales de la empresa, así que un segundo CRM no encaja. Puede encajar otra herramienta que todavía no tengas. Conviene comprobarlo antes de contar con la ayuda.",
  },
  {
    q: "¿Qué pasa si se acaba el dinero de la convocatoria?",
    a: "Se concede por orden de llegada mientras quede presupuesto. Si se agota antes del 15 de febrero, las solicitudes que lleguen después se quedan fuera aunque cumplan todo. Por eso conviene presentarla en cuanto el proyecto esté pagado.",
  },
  {
    q: "¿Y si llego tarde a esta convocatoria?",
    a: "Lo que se pague a partir del 1 de enero de 2027 ya no entra en esta. La otra ayuda de digitalización del ICE, que cubre una parte mayor del proyecto, está cerrada y se espera una nueva convocatoria sin fecha. Si nos escribes, te avisamos cuando salga.",
  },
];

const jsonLd = [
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
      { "@type": "ListItem", position: 2, name: AYUDA_ICE_COPY.h1, item: `${SITE_URL}${AYUDA_ICE_PATH}` },
    ],
  },
];

function TituloSeccion({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-section text-foreground">{children}</h2>
  );
}

const enlace = "font-semibold text-foreground underline decoration-accent decoration-2 underline-offset-4 hover:text-accent-text";

export function AyudaIceView() {
  const t = AYUDA_ICE_COPY;

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell
        tag="Ayuda del ICE"
        title={t.h1}
        description={t.description}
        cta={{ href: "/diagnostico", label: "Pide el mapa de tu proceso" }}
      >
        <div className="flex flex-col gap-16">
          <Reveal>
            <section>
              <TituloSeccion>Cuánto paga</TituloSeccion>
              <p className="measure mt-4 leading-relaxed text-foreground-muted">
                Es una ayuda a fondo perdido de la Junta, a través del ICE, para microempresas y autónomos. La
                cantidad depende de lo que cueste el proyecto, sin IVA:
              </p>
              <div className="mt-6 overflow-x-auto">
                <table className="w-full min-w-[22rem] max-w-xl border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th scope="col" className="py-3 pr-4 font-bold text-foreground">Coste del proyecto, sin IVA</th>
                      <th scope="col" className="py-3 text-right font-bold text-foreground">Ayuda</th>
                    </tr>
                  </thead>
                  <tbody>
                    {TRAMOS.map((f) => (
                      <tr key={f.proyecto} className="border-b border-border">
                        <th scope="row" className="py-3 pr-4 font-semibold text-foreground">{f.proyecto}</th>
                        <td className="py-3 text-right font-mono tabular-nums text-foreground">{f.ayuda}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="measure mt-4 text-sm leading-relaxed text-foreground-muted">
                Fuente: extracto de la convocatoria en el BOCYL del 28 de octubre de 2026 (BDNS 937837) y bases
                reguladoras (Orden EYH/575/2026). Es información general; quien decide si una solicitud cumple es
                el ICE.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <TituloSeccion>Las tres fechas</TituloSeccion>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="card">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-text">31 de diciembre de 2026</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    El proyecto tiene que estar hecho, facturado y pagado dentro de 2026. Lo que se pague el 2 de
                    enero ya no entra.
                  </p>
                </div>
                <div className="card">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-text">15 de febrero de 2027</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    Último día para presentar la solicitud, con el proyecto ya pagado.
                  </p>
                </div>
                <div className="card">
                  <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent-text">Por orden de llegada</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    Se concede mientras quede presupuesto en la convocatoria, así que no conviene apurar hasta
                    febrero.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="grid gap-10 md:grid-cols-2">
              <div>
                <TituloSeccion>Quién puede pedirla</TituloSeccion>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Empresas y autónomos de Castilla y León con menos de 10 personas. La ayuda es
                  para las primeras herramientas digitales de la empresa: si ya trabajas con un CRM, otro CRM no
                  entra.
                </p>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Hay tres cosas que comprobar antes de contar con ella: que tu actividad no esté entre las
                  excluidas (programación, consultoría informática, proceso de datos, edición de software y otras
                  parecidas), que no cobraste la ayuda de digitalización básica de 2024 y que el proveedor no sea
                  una empresa vinculada a la tuya.
                </p>
              </div>
              <div>
                <TituloSeccion>Qué cubre</TituloSeccion>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  El software, también el de suscripción, y la consultoría para ponerlo en marcha: elegir la
                  herramienta, revisar el proceso, implantarla, hacer el seguimiento y formar al equipo.
                </p>
                <p className="mt-4 leading-relaxed text-foreground-muted">
                  Lo que no cubre es el IVA, ni nada que se haya pagado fuera de 2026. Y el dinero llega después: la
                  empresa paga el proyecto entero y luego presenta la solicitud.
                </p>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section className="bg-surface p-6 sm:p-10">
              <span aria-hidden className="block h-0.5 w-full bg-accent" />
              <h2 className="mt-6 h-section">
                Si ibas a empezar ahora
              </h2>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-foreground-muted">
                Para esta convocatoria ya no da tiempo. Un proyecto que empiece hoy no puede estar hecho, facturado y
                pagado antes del 31 de diciembre, y por eso hemos retirado la oferta que preparamos para ella. Si el
                ICE vuelve a convocar la ayuda, lo contaremos en esta página.
              </p>
              <p className="mt-4 max-w-[65ch] leading-relaxed text-foreground-muted">
                El trabajo lo seguimos haciendo sin la ayuda: un CRM (GoHighLevel o HubSpot) con tu proceso de venta
                real y los contactos importados, la automatización de una tarea que hoy se hace a mano y la formación
                de quien lo va a usar cada día. En la consultoría gratuita dibujamos el proceso contigo y te damos el
                precio cerrado por escrito. Estamos en Ávila.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/diagnostico" className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 font-semibold text-ink hover:bg-paper">
                  Pide el mapa de tu proceso
                  <ArrowRight size={16} aria-hidden />
                </Link>
                <Link
                  href="/servicios/implementacion-crm-gohighlevel"
                  className="inline-flex items-center justify-center gap-2 border border-foreground/30 px-5 py-3 font-semibold text-foreground hover:bg-paper hover:text-ink"
                >
                  Ver la implantación de CRM
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <TituloSeccion>Preguntas frecuentes</TituloSeccion>
              <div className="mt-6 flex flex-col divide-y divide-border border-y border-border">
                {FAQS.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-foreground-muted">{f.a}</p>
                  </div>
                ))}
              </div>
              <p className="measure mt-6 text-sm leading-relaxed text-foreground-muted">
                Si no tienes claro qué digitalizar primero, en{" "}
                <Link href="/blog/ejemplos-automatizacion-procesos-con-ia" className={enlace}>
                  20 ejemplos de automatización de procesos por sector
                </Link>{" "}
                están los que más vemos, con su precio y su plazo.
              </p>
            </section>
          </Reveal>
        </div>
      </PageShell>
    </>
  );
}
