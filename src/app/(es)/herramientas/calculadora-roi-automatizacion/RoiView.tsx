import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { CalculadoraRoi } from "@/components/CalculadoraRoi";
import { localizePath, type Lang } from "@/lib/i18n";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";

// Calculadora de ROI / ahorro de automatizar un proceso. La herramienta es
// interactiva, pero la formula, los supuestos y las preguntas van en el HTML
// del servidor: es lo que leen Google y los asistentes de IA, y lo que hace
// la pagina citable. Supuestos prudentes: valor del tiempo liberado, no
// ahorro en caja garantizado.

export const ROI_PATH = "/herramientas/calculadora-roi-automatizacion";

export const ROI_COPY = {
  es: {
    seoTitle: "Calculadora ROI de automatización con IA: ahorro y payback",
    metaDescription:
      "Calcula gratis el ahorro y el retorno de automatizar un proceso comercial u operativo: horas liberadas, valor del tiempo, neto el primer año y meses de payback. Sin registro.",
    tag: "Herramienta gratuita",
    h1: "Calculadora de ROI y ahorro de automatización con IA",
    description:
      "Cuánto vale el tiempo que libera automatizar un proceso que se repite, cuánto tardas en recuperar la implantación y cuándo no compensa. Sin registro: la cuenta se hace en tu navegador.",
    howTitle: "Cómo se calcula",
    how: [
      "Horas al año en la tarea = personas × horas a la semana por persona × 52.",
      "Horas liberadas = horas al año × % automatizable (máximo 80%: la revisión humana sigue contando).",
      "Valor del tiempo liberado = horas liberadas × coste por hora real de quien lo hace.",
      "Neto el primer año = valor del tiempo liberado − implantación − cuota mensual × 12.",
      "Payback en meses = implantación ÷ (valor mensual del tiempo liberado − cuota mensual).",
    ],
    defaultsTitle: "De dónde salen los valores por defecto",
    defaults:
      "Son un ejemplo prudente, no una media del sector: 2 personas, 5 horas a la semana cada una, 25 €/hora de coste real, 40% automatizable, 5.000 € de implantación y 150 €/mes. La implantación de referencia sale de lo que Rianex publica: ofertas cerradas desde 1.500 € + IVA y proyectos completos de 5.000 a 25.000 € + IVA. Cámbialos por tus números: si no conoces las horas, mide el proceso una semana antes de automatizarlo.",
    whyTitle: "Valor del tiempo no es ahorro en caja",
    why:
      "Liberar horas solo vale dinero si ese tiempo se dedica a vender, atender mejor o dejar de contratar horas extra. Si el equipo sigue haciendo lo mismo con menos prisa, el retorno es capacidad y calidad, no caja. Por eso la calculadora habla de valor del tiempo liberado y por eso, en la consultoría gratuita, medimos el punto de partida antes de prometer nada: horas, tiempo de respuesta y errores, comparados después con el resultado.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Cuánto cuesta automatizar un proceso con IA?",
        a: "En Rianex hay ofertas cerradas desde 1.500 € + IVA (auditorías y trabajos acotados) y proyectos completos de 5.000 a 25.000 € + IVA según el alcance, con cuota mensual de mantenimiento y consumo cuando el sistema queda en marcha. El precio exacto se confirma por escrito tras la consultoría gratuita de 30 minutos.",
      },
      {
        q: "¿En cuánto tiempo se recupera la inversión?",
        a: "Depende de las horas que consuma el proceso y de qué parte se pueda automatizar. Con la calculadora de arriba: un proceso de 10 horas a la semana entre dos personas, al 40% automatizable, libera unas 208 horas al año; a 25 €/hora son unos 5.200 € de valor anual, así que una implantación de 5.000 € con 150 €/mes se recupera en torno a 18 meses. Si el payback sale a más de dos años, ese proceso no es el primero a automatizar.",
      },
      {
        q: "¿Qué proceso conviene automatizar primero?",
        a: "El que es frecuente, sigue reglas y fallar cuesta dinero: contestar a cada cliente, agendar y confirmar citas, preparar propuestas, clasificar correo y documentos, o hacer seguimiento comercial. Se mide antes (cuánto tarda y cuánto se pierde) y se empieza por el que más cuesta hoy, en horas o en clientes que se pierden.",
      },
      {
        q: "¿Se guardan los datos que meto?",
        a: "No. La cuenta se hace en tu navegador y los números no salen de él. Solo se registra, si aceptas la analítica, que alguien usó la calculadora.",
      },
    ],
    guides: "Para profundizar",
    servicesLink: "Automatización de procesos con IA",
    servicesText: "El servicio operativo: correo, documentos, CRM y ERP conectados, con precio publicado.",
    offersLink: "Ofertas con precio publicado",
    offersText: "Diez trabajos con alcance, plazo y precio de partida, desde 1.500 € + IVA.",
    ausenciasLink: "¿Tienes una clínica? Calculadora de coste de ausencias",
    ausenciasText: "Ingreso en riesgo por huecos vacíos y recuperación con recordatorios por WhatsApp y lista de espera.",
    home: "Inicio",
  },
  en: {
    seoTitle: "AI automation ROI calculator: savings and payback",
    metaDescription:
      "Work out for free the savings and return from automating a sales or operational process: hours freed, value of time, first-year net and payback months. No sign-up.",
    tag: "Free tool",
    h1: "AI automation ROI and savings calculator",
    description:
      "What the time freed by automating a repeating process is worth, how long the implementation takes to pay back, and when it does not pay off. No sign-up: the maths runs in your browser.",
    howTitle: "How it is calculated",
    how: [
      "Hours per year on the task = people × hours per week per person × 52.",
      "Hours freed = hours per year × % automatable (capped at 80%: human review still counts).",
      "Value of time freed = hours freed × real hourly cost of whoever does it.",
      "First-year net = value of time freed − implementation − monthly fee × 12.",
      "Payback in months = implementation ÷ (monthly value of time freed − monthly fee).",
    ],
    defaultsTitle: "Where the default values come from",
    defaults:
      "They are a prudent example, not an industry average: 2 people, 5 hours a week each, €25/hour real cost, 40% automatable, €5,000 implementation and €150/month. The implementation reference comes from what Rianex publishes: fixed-price offers from €1,500 + VAT and full projects from €5,000 to €25,000 + VAT. Replace them with your numbers: if you do not know the hours, measure the process for a week before automating it.",
    whyTitle: "Value of time is not cash saved",
    why:
      "Freeing hours is only worth money if that time goes into selling, serving clients better or avoiding overtime. If the team does the same work with less rush, the return is capacity and quality, not cash. That is why the calculator talks about the value of time freed, and why in the free consultation we measure the starting point before promising anything: hours, response time and errors, compared with the result afterwards.",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "How much does it cost to automate a process with AI?",
        a: "At Rianex there are fixed-price offers from €1,500 + VAT (audits and scoped work) and full projects from €5,000 to €25,000 + VAT depending on scope, with a monthly maintenance and usage fee once the system is live. The exact price is confirmed in writing after the free 30-minute consultation.",
      },
      {
        q: "How long does the investment take to pay back?",
        a: "It depends on how many hours the process eats and how much of it can be automated. With the calculator above: a process taking 10 hours a week across two people, 40% automatable, frees about 208 hours a year; at €25/hour that is roughly €5,200 of annual value, so a €5,000 implementation with €150/month pays back in around 18 months. If payback comes out beyond two years, that process is not the first one to automate.",
      },
      {
        q: "Which process should be automated first?",
        a: "The one that is frequent, follows rules and is expensive to get wrong: answering every client, booking and confirming appointments, preparing proposals, classifying email and documents, or sales follow-up. Measure it first (how long it takes and what is lost) and start with the one that costs most today, in hours or in lost clients.",
      },
      {
        q: "Is the data I enter stored?",
        a: "No. The maths runs in your browser and the numbers never leave it. If you accept analytics, the only thing recorded is that someone used the calculator.",
      },
    ],
    guides: "Go deeper",
    servicesLink: "AI process automation",
    servicesText: "The operational service: email, documents, CRM and ERP connected, with published prices.",
    offersLink: "Offers with published prices",
    offersText: "Ten jobs with scope, timeline and starting price, from €1,500 + VAT.",
    ausenciasLink: "Run a clinic? No-show cost calculator",
    ausenciasText: "Revenue at risk from empty slots and recovery with WhatsApp reminders and a waitlist.",
    home: "Home",
  },
} as const;

const POSTS = [
  "ejemplos-automatizacion-procesos-con-ia",
  "medir-un-proceso-antes-de-automatizarlo",
  "proyectos-de-ia-a-medida-ejemplos-plazos-precio",
];

export function RoiView({ lang }: { lang: Lang }) {
  const t = ROI_COPY[lang];
  const href = (p: string) => localizePath(p, lang);
  const pageUrl = `${SITE_URL}${href(ROI_PATH)}`;
  const posts = POSTS.map((s) => getPost(s, lang) ?? getPost(s)).filter((p) => p !== null);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: t.h1,
      description: t.metaDescription,
      url: pageUrl,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      inLanguage: lang === "es" ? "es-ES" : "en",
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
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.home, item: `${SITE_URL}${href("/")}` },
        { "@type": "ListItem", position: 2, name: t.h1, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
      <PageShell tag={t.tag} title={t.h1} description={t.description} wide>
        <div className="flex flex-col gap-16">
          <CalculadoraRoi lang={lang} />

          <Reveal>
            <section className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">{t.howTitle}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {t.how.map((x) => (
                    <li key={x} className="font-mono text-[13px] leading-relaxed text-foreground-muted">{x}</li>
                  ))}
                </ul>
                <h2 className="mt-8 font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-foreground">{t.defaultsTitle}</h2>
                <p className="mt-3 leading-relaxed text-foreground-muted">{t.defaults}</p>
              </div>
              <div>
                <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">{t.whyTitle}</h2>
                <p className="mt-4 leading-relaxed text-foreground-muted">{t.why}</p>
                <Link href={href("/servicios/automatizacion-procesos-ia")} className="card group mt-6 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.servicesLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.servicesText}</span>
                </Link>
                <Link href={href("/ofertas")} className="card group mt-4 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.offersLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.offersText}</span>
                </Link>
                <Link href={href("/herramientas/calculadora-ausencias-clinica")} className="card group mt-4 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.ausenciasLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.ausenciasText}</span>
                </Link>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">{t.faqTitle}</h2>
              <div className="mt-6 flex flex-col divide-y divide-ink border-y-2 border-ink">
                {t.faqs.map((f) => (
                  <div key={f.q} className="py-5">
                    <h3 className="text-lg font-semibold text-foreground">{f.q}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {posts.length > 0 && (
            <Reveal>
              <section>
                <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-foreground">{t.guides}</h2>
                <ul className="mt-5 grid gap-4 md:grid-cols-3">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`${lang === "en" ? "/en" : ""}/blog/${p.slug}`} className="card group block h-full">
                        <h3 className="font-semibold text-foreground group-hover:text-accent-text">{p.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground-muted">{p.description}</p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </div>
      </PageShell>
    </>
  );
}
