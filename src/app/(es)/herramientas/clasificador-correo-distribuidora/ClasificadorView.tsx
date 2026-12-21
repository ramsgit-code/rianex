import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { ClasificadorDemo } from "@/components/ClasificadorDemo";
import { localizePath, type Lang } from "@/lib/i18n";
import { getPost } from "@/lib/blog";
import { ORGANIZATION_ID, RAMIRO, SITE_URL } from "@/lib/seo";
import { Preguntas } from "@/components/ui/Preguntas";
import { CORREOS, DESTINOS } from "@/lib/clasificador-demo";

// Prueba del clasificador de correo con diez correos ficticios de una
// distribuidora (radar del 21-dic-2026). Sin formulario y sin IA en directo:
// la parte interactiva es elegir el destino y compararlo. La tabla con los
// diez correos va en el HTML del servidor, para Google y los asistentes.

export const CLASIFICADOR_PATH = "/herramientas/clasificador-correo-distribuidora";

export const CLASIFICADOR_COPY = {
  es: {
    seoTitle: "Clasificador de correo con IA: pruébalo con diez correos",
    metaDescription:
      "Diez correos de una distribuidora (facturas, pedidos, cobros, cambios de dirección) y qué haría con cada uno un clasificador de correo con IA. Gratis, sin registro.",
    tag: "Herramienta gratuita",
    h1: "Prueba el clasificador de correo con diez correos de una distribuidora",
    description:
      "Elige adónde mandarías cada correo y compáralo con lo que haría el clasificador: a qué bandeja va, qué datos saca y cuándo lo pasa a una persona. No hace falta conectar tu buzón: los correos son inventados y todo pasa en tu navegador.",
    tableTitle: "Los diez correos y lo que hace el clasificador",
    colEmail: "Correo",
    colDest: "Destino",
    colReview: "Revisión",
    yes: "Una persona",
    no: "No",
    limitsTitle: "Lo que hace y lo que no",
    limits: [
      "Lee cada correo nuevo y decide a qué bandeja va: facturas de proveedor, pedidos, cobros, logística, compras, comercial o descartar.",
      "Saca los datos que hacen falta para tramitarlo: número de factura, pedido o albarán, importe, fechas, cliente.",
      "Cuando un correo trae dos cosas, lo manda a las dos bandejas.",
      "Cuando no sabe, no adivina: lo pasa a una persona y avisa.",
      "Lo que toca dinero de un cliente o cambia una ficha lo confirma una persona antes de que cambie nada.",
    ],
    notTitle: "Lo que no hace sin ampliarlo",
    not:
      "Comprobar que una factura cuadra con el pedido y el albarán de tu ERP. En el primer correo, el clasificador ve que la factura junta dos albaranes porque el proveedor lo cuenta; si no lo contara, haría falta el cotejo contra el ERP. Ese cotejo es una ampliación que se presupuesta aparte, y es la que más pedirá la factura electrónica entre empresas: desde el 6 de octubre de 2027, quien supere los 8 millones de euros de volumen de operaciones tendrá que recibir las facturas de otras empresas en formato electrónico.",
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Los correos son de un cliente real?",
        a: "No. Empresas, personas, importes y números de documento son inventados. Son los casos que más se repiten en el buzón de una distribuidora: facturas, pedidos, reclamaciones, avisos del transportista y correos que no se entienden.",
      },
      {
        q: "¿Necesito conectar mi buzón para probarlo?",
        a: "No. La prueba no lee ningún buzón ni llama a ninguna IA: los resultados están escritos de antemano. Sirve para ver cómo razona el clasificador antes de dar acceso a nada.",
      },
      {
        q: "¿Qué pasa con los correos que el clasificador no entiende?",
        a: "Van a una bandeja de revisión y llega un aviso. En el montaje real, cada uno de esos correos se usa para mejorar las reglas y se añade a la batería de pruebas que se pasa antes de cada cambio.",
      },
      {
        q: "¿El correo sale de mi empresa?",
        a: "En la oferta publicada, el modelo de IA corre en un servidor propio: el correo no va a un proveedor de IA externo y no hay coste por uso.",
      },
      {
        q: "¿Cuánto cuesta montarlo?",
        a: "El clasificador de correo con IA en servidor propio parte de 4.500 € + IVA de implantación y 450 € al mes de operación, en 3-4 semanas. El cotejo de facturas contra pedido y albarán en el ERP se presupuesta aparte.",
      },
      {
        q: "¿Se guarda lo que elijo?",
        a: "No. Tus respuestas se quedan en el navegador. Solo se registra, si aceptas la analítica, que alguien usó la prueba.",
      },
    ],
    offerLink: "Clasificador de correo con IA en servidor propio",
    offerText: "La oferta con precio publicado: desde 4.500 € + IVA de implantación y 450 €/mes, en 3-4 semanas.",
    sectorLink: "Software de operaciones para industria y logística",
    sectorText: "Pedidos, albaranes y facturas de proveedor leídos con IA y pasados al ERP.",
    guides: "Para profundizar",
    home: "Inicio",
  },
  en: {
    seoTitle: "AI email classifier: try it with ten emails",
    metaDescription:
      "Ten emails from a food distributor (invoices, orders, collections, address changes) and what an AI email classifier would do with each one. Free, no sign-up.",
    tag: "Free tool",
    h1: "Try the email classifier with ten emails from a distributor",
    description:
      "Pick where you would send each email and compare it with what the classifier would do: which inbox it goes to, what data it extracts and when it hands it to a person. No need to connect your mailbox: the emails are made up and everything runs in your browser.",
    tableTitle: "The ten emails and what the classifier does",
    colEmail: "Email",
    colDest: "Destination",
    colReview: "Review",
    yes: "A person",
    no: "No",
    limitsTitle: "What it does and what it does not",
    limits: [
      "It reads each new email and decides which inbox it goes to: supplier invoices, orders, collections, logistics, purchasing, sales or discard.",
      "It extracts the data needed to process it: invoice, order or delivery note number, amount, dates, customer.",
      "When an email carries two things, it sends it to both inboxes.",
      "When it does not know, it does not guess: it hands it to a person and flags it.",
      "Anything involving a customer's money or a change to a record is confirmed by a person before anything changes.",
    ],
    notTitle: "What it does not do without an extension",
    not:
      "Check that an invoice matches the order and delivery note in your ERP. In the first email, the classifier sees that the invoice combines two delivery notes because the supplier says so; if it did not, a check against the ERP would be needed. That check is an extension quoted separately, and it is the one Spain's business-to-business e-invoicing will call for most: from 6 October 2027, companies with more than €8 million in turnover will have to receive other companies' invoices electronically.",
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "Are the emails from a real client?",
        a: "No. Companies, people, amounts and document numbers are made up. They are the cases that come up most in a distributor's inbox: invoices, orders, complaints, carrier notices and emails nobody can make sense of.",
      },
      {
        q: "Do I need to connect my mailbox to try it?",
        a: "No. The test reads no mailbox and calls no AI: the results are written in advance. It shows how the classifier reasons before you give it access to anything.",
      },
      {
        q: "What happens to emails the classifier does not understand?",
        a: "They go to a review inbox and an alert is sent. In the real setup, each of those emails is used to improve the rules and added to the test suite that runs before every change.",
      },
      {
        q: "Does the email leave my company?",
        a: "In the published offer, the AI model runs on your own server: email does not go to an outside AI provider and there is no per-use cost.",
      },
      {
        q: "How much does it cost to set up?",
        a: "The AI email classifier on your own server starts at €4,500 + VAT for implementation and €450 a month for operation, in 3-4 weeks. Matching invoices against the order and delivery note in the ERP is quoted separately.",
      },
      {
        q: "Is what I choose stored?",
        a: "No. Your answers stay in the browser. If you accept analytics, the only thing recorded is that someone used the test.",
      },
    ],
    offerLink: "AI email classifier on your own server",
    offerText: "The fixed-price offer: from €4,500 + VAT implementation and €450/month, in 3-4 weeks.",
    sectorLink: "Operations software for industry and logistics",
    sectorText: "Orders, delivery notes and supplier invoices read with AI and passed to the ERP.",
    guides: "Go deeper",
    home: "Home",
  },
} as const;

const POSTS = ["ejemplos-automatizacion-procesos-con-ia", "agentes-de-ia-vps-propio-o-nube", "medir-un-proceso-antes-de-automatizarlo"];

export function ClasificadorView({ lang }: { lang: Lang }) {
  const t = CLASIFICADOR_COPY[lang];
  const href = (p: string) => localizePath(p, lang);
  const pageUrl = `${SITE_URL}${href(CLASIFICADOR_PATH)}`;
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
          <ClasificadorDemo lang={lang} />

          <Reveal>
            <section className="grid gap-8 md:grid-cols-2">
              <div>
                <h2 className="h-section text-foreground">{t.limitsTitle}</h2>
                <ul className="mt-4 flex flex-col gap-3">
                  {t.limits.map((x) => (
                    <li key={x} className="leading-relaxed text-foreground-muted">{x}</li>
                  ))}
                </ul>
                <h2 className="mt-8 h-card text-foreground">{t.notTitle}</h2>
                <p className="mt-3 leading-relaxed text-foreground-muted">{t.not}</p>
              </div>
              <div>
                <Link href={`${href("/ofertas")}#clasificador-correo-ia`} className="card group block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.offerLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.offerText}</span>
                </Link>
                <Link href={href("/soluciones/industria-logistica")} className="card group mt-4 block">
                  <span className="font-semibold text-foreground group-hover:text-accent-text">
                    {t.sectorLink} <ArrowRight size={15} className="inline" />
                  </span>
                  <span className="mt-1 block text-sm text-foreground-muted">{t.sectorText}</span>
                </Link>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{t.tableTitle}</h2>
              <div className="mt-6 overflow-x-auto border border-border">
                <table className="w-full min-w-[40rem] text-left text-sm">
                  <thead className="border-b border-border bg-card">
                    <tr>
                      <th scope="col" className="p-3 font-semibold text-foreground">{t.colEmail}</th>
                      <th scope="col" className="p-3 font-semibold text-foreground">{t.colDest}</th>
                      <th scope="col" className="p-3 font-semibold text-foreground">{t.colReview}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CORREOS.map((c) => (
                      <tr key={c.id} className="border-b border-border align-top last:border-b-0">
                        <th scope="row" className="p-3 font-normal text-foreground">
                          <span className="font-semibold">{c[lang].subject}</span>
                          <span className="mt-1 block text-foreground-muted">{c[lang].action}</span>
                        </th>
                        <td className="p-3 text-foreground-muted">
                          {DESTINOS[c.destino][lang]}
                          {c.tambien ? ` + ${DESTINOS[c.tambien][lang]}` : ""}
                        </td>
                        <td className="p-3 text-foreground-muted">{c.revision ? t.yes : t.no}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="h-section text-foreground">{t.faqTitle}</h2>
              <div className="mt-6">
                <Preguntas items={t.faqs} />
              </div>
            </section>
          </Reveal>

          {posts.length > 0 && (
            <Reveal>
              <section>
                <h2 className="h-section text-foreground">{t.guides}</h2>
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
