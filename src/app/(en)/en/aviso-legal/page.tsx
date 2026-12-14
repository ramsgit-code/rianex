import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { translatedMetadata } from "@/lib/seo";

// Traduccion de /aviso-legal. El texto que vincula es el castellano: si se
// cambia aquel, se cambia este en el mismo PR.
export const metadata: Metadata = translatedMetadata(
  "/aviso-legal",
  "en",
  "Legal notice",
  "Owner details for rianex.es (Ramiro Pérez Rodero, tax ID 70818243R) and terms of use of the site, under Spanish law."
);

const EMAIL = "hola@rianex.es";
const link = "text-accent-text underline underline-offset-2";

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 mt-10 font-display text-xl font-semibold tracking-tight text-foreground">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 leading-relaxed text-foreground-muted">{children}</p>;
}

export default function LegalNoticePage() {
  return (
    <PageShell tag="Legal" title="Legal notice">
      <div className="max-w-2xl">
        <p className="mb-6 text-sm text-muted">
          Last updated: December 2026. This is a translation of the{" "}
          <a href="/aviso-legal" hrefLang="es" className={link}>
            Spanish legal notice
          </a>
          , which is the binding version.
        </p>

        <H>1. Website owner</H>
        <P>
          As required by Article 10 of Spanish Law 34/2002 on information society services and
          e-commerce (LSSI), these are the details of the owner of www.rianex.es:
        </P>
        <ul className="mb-3 list-disc space-y-1 pl-5 leading-relaxed text-foreground-muted">
          <li>Owner: Ramiro Pérez Rodero, a self-employed professional trading as Rianex.</li>
          <li>Tax ID (NIF): 70818243R.</li>
          <li>Address: Calle Doctor Jesús Galán, 69, 05003 Ávila, Spain.</li>
          <li>
            Email:{" "}
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
            .
          </li>
          <li>
            Phone:{" "}
            <a href="tel:+34614694802" className={link}>
              +34 614 694 802
            </a>
            .
          </li>
          <li>
            Activity: consulting and software development for AI-based business process
            automation.
          </li>
        </ul>
        <P>
          As a self-employed business, Rianex is not entered in the Spanish Commercial Register. It
          is registered in the Spanish Tax Agency&rsquo;s census of businesses and professionals.
        </P>

        <H>2. Use of the site</H>
        <P>
          This site describes Rianex&rsquo;s services and lets you request a consultation or an
          assessment. Users agree to use it lawfully and not to harm its operation or the systems
          behind it.
        </P>

        <H>3. Intellectual property</H>
        <P>
          The texts, images, videos, logos and code on this site belong to Ramiro Pérez Rodero or
          are used with their owners&rsquo; permission. Excerpts may be quoted with credit and a
          link to the original page. Any other use requires written permission.
        </P>

        <H>4. Liability</H>
        <P>
          The information on this site is general and may change without notice. Blog articles are
          not legal, tax or technical advice for a specific case. Rianex is not responsible for the
          content of third-party websites it links to.
        </P>

        <H>5. Personal data and cookies</H>
        <P>
          How personal data is processed is explained in the{" "}
          <a href="/en/privacidad" className={link}>
            privacy policy
          </a>
          , and the use of cookies in the{" "}
          <a href="/en/cookies" className={link}>
            cookie policy
          </a>
          .
        </P>

        <H>6. Governing law</H>
        <P>
          This notice is governed by Spanish law. Unless the law provides otherwise, any dispute
          will be submitted to the courts of Ávila.
        </P>
      </div>
    </PageShell>
  );
}
