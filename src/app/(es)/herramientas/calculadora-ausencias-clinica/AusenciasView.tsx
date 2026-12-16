import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { CalculadoraAusencias } from "@/components/CalculadoraAusencias";
import { localizePath, type Lang } from "@/lib/i18n";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";

// Calculadora de coste de ausencias (no-shows) en una clinica. La herramienta
// es interactiva, pero la formula, los supuestos y las preguntas van en el
// HTML del servidor: es lo que leen Google y los asistentes de IA. Supuestos
// prudentes y ajustables: recordatorios con confirmacion recuperan en torno
// a un 20% relativo de los huecos y la lista de espera reocupa una parte de
// los liberados a tiempo. Es ingreso potencial recuperado, no ahorro
// garantizado, y el payback se calcula sobre margen, no sobre ticket.

export const AUSENCIAS_PATH = "/herramientas/calculadora-ausencias-clinica";

export const AUSENCIAS_COPY = {
  es: {
    seoTitle: "Calculadora de coste de no-shows en tu clínica",
    metaDescription:
      "Calcula gratis cuánto cuestan las ausencias en tu clínica y cuánto recuperarían recordatorios por WhatsApp con confirmación y lista de espera. Sin registro.",
    tag: "Herramienta gratuita",
    h1: "Calculadora de coste de ausencias (no-shows) en una clínica",
    description:
      "Cuánto ingreso potencial se pierde cada mes en huecos vacíos, cuánto recuperarían los recordatorios con confirmación y la lista de espera, y en cuántos meses se pagaría el sistema. Sin registro: la cuenta se hace en tu navegador.",
    howTitle: "Cómo se calcula",
    how: [
      "Huecos perdidos al mes = citas al mes × % de huecos perdidos (ausencia sin aviso más cancelación tardía no reocupada).",
      "Ingreso en riesgo al mes = huecos perdidos × valor medio por cita.",
      "Recuperado por recordatorios = ingreso en riesgo × 20% (supuesto prudente; las revisiones sistemáticas miden en torno a un 25% relativo frente a no recordar).",
      "Recuperado por lista de espera = huecos restantes × 50% liberados con antelación × 25% reocupados (supuestos de planificación, ajustables).",
      "Payback en meses = implantación ÷ (margen recuperado al mes − cuota mensual). Sobre margen, no sobre ticket.",
    ],
    defaultsTitle: "De dónde salen los valores por defecto",
    defaults:
      "Son un ejemplo prudente, no una media del sector: 400 citas al mes, 10% de huecos perdidos, 80 € por cita y 50% de margen. No existe una tasa fiable publicada para la clínica privada española: en hospital público español se han medido tasas del 12-14%, en Inglaterra con recordatorios extendidos el 5,4%, y en clínicas universitarias dentales y fisioterapia hospitalaria en torno al 7-10% de no-presentación. Mide la tuya durante un mes y cambia el porcentaje: es el dato que decide. La implantación de referencia es la oferta publicada de captación de pacientes por WhatsApp para clínicas, desde 2.500 € + IVA y 150 €/mes.",
    whyTitle: "Ingreso recuperado no es beneficio garantizado",
    why:
      "Un hueco reocupado solo vale su margen si el profesional y la sala ya estaban pagados y el paciente de la lista no habría venido otro día de todos modos. Por eso la calculadora separa ticket y margen, usa un 20% de recuperación por recordatorios en vez del máximo de la literatura y etiqueta la lista de espera como supuesto. Si tu clínica ya recuerda siempre, baja el porcentaje de recordatorios a 5-10%: el beneficio de automatizar pasa a ser tiempo de recepción y velocidad para reocupar, no más asistencia.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Cuál es una tasa normal de ausencias en una clínica?",
        a: "No hay una cifra única fiable para la clínica privada española. En hospital público español se han medido tasas del orden del 12-14%; en Inglaterra, con recordatorios extendidos, la ausencia hospitalaria es del 5,4%; en clínicas universitarias dentales y fisioterapia hospitalaria, en torno al 7-10% de no-presentación, más un volumen alto de cancelaciones. Mide la tuya durante un mes separando ausencia sin aviso de cancelación tardía: es el dato que importa.",
      },
      {
        q: "¿Cuánto reducen los recordatorios las ausencias?",
        a: "En revisiones sistemáticas, en torno a un 25% relativo frente a no recordar: en BMJ Open (2016), la ausencia bajó del 21% al 15% con notificaciones de texto. Para planificar usamos un 20% prudente. La evidencia clásica es de SMS en sanidad pública; WhatsApp no ha demostrado superar al SMS en asistencia, su ventaja es operativa: botones de confirmar o cambiar y velocidad para reocupar huecos.",
      },
      {
        q: "¿Cuándo hay que enviar el recordatorio de cita?",
        a: "Para asistencia pura, la señal más fuerte apunta a unas 24 horas antes. Para poder reocupar el hueco si cancela, 48 horas dan más margen. La secuencia que montamos: confirmación al reservar, recordatorio con botones de confirmar o cambiar 48 horas antes y, solo si hace falta, un toque corto el mismo día.",
      },
      {
        q: "¿Puedo mandar recordatorios por WhatsApp cumpliendo el RGPD?",
        a: "La AEPD admite usar el teléfono que el paciente aportó para recordarle la cita por la aplicación que sea, solo a él, con la mínima información y ofreciendo un canal alternativo. Sin motivo, tratamiento ni resultados en el mensaje. Meta exige además el permiso del paciente para iniciar la conversación y una plantilla aprobada fuera de la ventana de 24 horas. Es orientación general, no asesoramiento legal para tu caso.",
      },
      {
        q: "¿La lista de espera recupera todos los huecos?",
        a: "No. En Mayo Clinic, el 24,6% de las citas en lista aceptaron un adelanto ofrecido. Para una clínica pequeña planificamos reocupar en torno al 25% de los huecos liberados con antelación suficiente, y casi ninguno de los descubiertos a la hora de la cita. Por eso la confirmación a las 48 horas importa: convierte olvidos en cancelaciones útiles.",
      },
      {
        q: "¿Se guardan los datos que meto?",
        a: "No. La cuenta se hace en tu navegador y los números no salen de él. Solo se registra, si aceptas la analítica, que alguien usó la calculadora.",
      },
    ],
    guides: "Para profundizar",
    guideLink: "Cómo reducir los no-shows en tu clínica",
    guideText: "La guía completa: secuencia de recordatorios, plantillas sin datos de salud, lista de espera y qué dice la evidencia.",
    offerLink: "Captación de pacientes por WhatsApp para clínicas",
    offerText: "La oferta cerrada con precio publicado: desde 2.500 € de implantación y 150 €/mes de operación, en 3 semanas.",
    roiLink: "Calculadora de ROI de automatización",
    roiText: "El mismo cálculo para cualquier proceso operativo o comercial: horas liberadas, neto y payback.",
    home: "Inicio",
  },
  en: {
    seoTitle: "Clinic no-show cost calculator",
    metaDescription:
      "Work out for free what no-shows cost your clinic and how much WhatsApp reminders with confirmation and a waitlist would recover. No sign-up.",
    tag: "Free tool",
    h1: "Clinic no-show (missed appointment) cost calculator",
    description:
      "How much potential revenue is lost each month to empty slots, how much reminders with confirmation and a waitlist would recover, and how many months the system takes to pay for itself. No sign-up: the maths runs in your browser.",
    howTitle: "How it is calculated",
    how: [
      "Slots lost per month = appointments per month × % of slots lost (no-show plus late cancellation not refilled).",
      "Revenue at risk per month = slots lost × average value per appointment.",
      "Recovered by reminders = revenue at risk × 20% (prudent assumption; systematic reviews measure around 25% relative versus no reminders).",
      "Recovered by waitlist = remaining slots × 50% freed with enough notice × 25% refilled (planning assumptions, adjustable).",
      "Payback in months = implementation ÷ (margin recovered per month − monthly fee). On margin, not on ticket.",
    ],
    defaultsTitle: "Where the default values come from",
    defaults:
      "They are a prudent example, not an industry average: 400 appointments a month, 10% of slots lost, €80 per appointment and 50% margin. There is no reliable published rate for Spanish private clinics: Spanish public hospitals have measured 12-14%, England with widespread reminders sits at 5.4%, and university dental clinics and hospital physiotherapy around 7-10% non-attendance. Measure yours for a month and change the percentage: it is the number that decides. The implementation reference is the published WhatsApp reception offer for clinics, from €2,500 + VAT and €150/month.",
    whyTitle: "Recovered revenue is not guaranteed profit",
    why:
      "A refilled slot is only worth its margin if the clinician and the room were already paid for and the waitlist patient would not have come another day anyway. That is why the calculator separates ticket from margin, uses 20% recovery from reminders instead of the literature maximum and labels the waitlist as an assumption. If your clinic already reminds consistently, drop the reminder percentage to 5-10%: the benefit of automating becomes front-desk time and refill speed, not more attendance.",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "What is a normal no-show rate for a clinic?",
        a: "There is no single reliable figure for Spanish private clinics. Spanish public hospitals have measured around 12-14%; in England, with widespread reminders, hospital non-attendance is 5.4%; in university dental clinics and hospital physiotherapy, around 7-10% non-attendance plus a high volume of cancellations. Measure yours for a month, separating no-shows from late cancellations: it is the number that matters.",
      },
      {
        q: "How much do reminders reduce no-shows?",
        a: "In systematic reviews, around 25% relative versus no reminders: in BMJ Open (2016), non-attendance fell from 21% to 15% with text notifications. For planning we use a prudent 20%. The classic evidence is SMS in public healthcare; WhatsApp has not been shown to beat SMS on attendance, its advantage is operational: confirm or reschedule buttons and speed in refilling slots.",
      },
      {
        q: "When should the appointment reminder be sent?",
        a: "For attendance alone, the strongest signal points to about 24 hours before. To be able to refill the slot if they cancel, 48 hours gives more room. The sequence we set up: confirmation when booking, a reminder with confirm or reschedule buttons 48 hours before and, only if needed, a short touch on the day.",
      },
      {
        q: "Can I send WhatsApp reminders and comply with GDPR?",
        a: "Spain's data protection authority accepts using the phone number the patient provided to remind them of their appointment through whatever app, to them alone, with the minimum information and an alternative channel offered. No reason, treatment or results in the message. Meta also requires the patient's permission to start the conversation and an approved template outside the 24-hour window. This is general guidance, not legal advice for your case.",
      },
      {
        q: "Does the waitlist recover every slot?",
        a: "No. At Mayo Clinic, 24.6% of waitlisted appointments accepted an earlier slot offered. For a small clinic we plan on refilling around 25% of slots freed with enough notice, and almost none of those discovered at appointment time. That is why confirmation at 48 hours matters: it turns forgetfulness into useful cancellations.",
      },
      {
        q: "Is the data I enter stored?",
        a: "No. The maths runs in your browser and the numbers never leave it. If you accept analytics, the only thing recorded is that someone used the calculator.",
      },
    ],
    guides: "Go deeper",
    guideLink: "How to reduce no-shows in your clinic",
    guideText: "The full guide: reminder sequence, templates with no health data, waitlist and what the evidence says.",
    offerLink: "WhatsApp patient intake for clinics",
    offerText: "The fixed-price offer: from €2,500 implementation and €150/month operation, in 3 weeks.",
    roiLink: "AI automation ROI calculator",
    roiText: "The same maths for any operational or sales process: hours freed, net and payback.",
    home: "Home",
  },
} as const;

const POSTS = ["reducir-no-shows-clinica", "automatizar-recepcion-clinica"];

export function AusenciasView({ lang }: { lang: Lang }) {
  const t = AUSENCIAS_COPY[lang];
  const href = (p: string) => localizePath(p, lang);
  const pageUrl = `${SITE_URL}${href(AUSENCIAS_PATH)}`;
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
          <CalculadoraAusencias lang={lang} />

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
                <Link href={`${lang === "en" ? "/en" : ""}/blog/reducir-no-shows-clinica`} className="card group mt-6 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.guideLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.guideText}</span>
                </Link>
                <Link href={`${href("/ofertas")}#recepcion-whatsapp-clinicas`} className="card group mt-4 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.offerLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.offerText}</span>
                </Link>
                <Link href={href("/herramientas/calculadora-roi-automatizacion")} className="card group mt-4 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.roiLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.roiText}</span>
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
