import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CambiarCookies } from "@/components/CambiarCookies";
import { translatedMetadata } from "@/lib/seo";

// Traduccion de /cookies. El texto que vincula es el castellano: si se cambia
// aquel, se cambia este en el mismo PR.
export const metadata: Metadata = translatedMetadata(
  "/cookies",
  "en",
  "Cookie policy: which cookies we use and how to manage them",
  "How the Rianex website uses cookies and similar technologies, and how to accept or reject them."
);

const EMAIL = "hola@rianex.es";

function H({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="h-card mb-3 mt-10 text-foreground">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-3 leading-relaxed text-foreground-muted">{children}</p>;
}

const link = "text-accent-text underline underline-offset-2";

export default function CookiePolicyPage() {
  return (
    <PageShell tag="Legal" title="Cookie policy">
      <div className="max-w-2xl">
        <p className="mb-6 text-sm text-muted">
          Last updated: December 2026. This is a translation of the{" "}
          <a href="/cookies" hrefLang="es" className={link}>
            Spanish policy
          </a>
          , which is the binding version.
        </p>

        <H>1. What cookies are</H>
        <P>
          A cookie is a small text file that a website stores in your browser. We also use
          similar technologies such as local storage (localStorage). They are used to remember
          your preferences and to measure how the site is used.
        </P>

        <H>2. Cookies we use</H>
        <P>
          <strong className="text-foreground">Technical (necessary).</strong> They store your
          language preference and the state of the cookie notice using local storage. When you
          send the consultation form, your name and contact details are kept in the
          browser&apos;s session storage to show you the confirmation and prefill the booking;
          they are deleted when you close the tab and never leave your device. They are
          essential for the site to work and do not require consent.
        </P>
        <P>
          <strong className="text-foreground">Analytics.</strong> If you accept them, we
          use Google Analytics (Google Ireland Ltd.) to know how many people visit the site and
          which pages they view. It sets the cookies _ga and _ga_&lt;ID&gt;, which last up to 2
          years.
        </P>
        <P>
          <strong className="text-foreground">Advertising (ad measurement).</strong> If you
          accept them, we use Google Ads (Google Ireland Ltd.) to know whether someone who
          arrives from one of our Google ads ends up requesting the consultation. It may set
          the cookies _gcl_au and _gcl_aw, which last 90 days. We do not use them for
          personalised advertising or to show you our ads again on other sites (remarketing):
          that feature is always disabled.
        </P>
        <P>
          Google runs here in consent mode (Consent Mode v2). Until you accept, or if you
          reject, it neither stores nor reads any cookie or identifier on your device; it only
          receives a cookieless signal that a visit took place. The site works the same with
          the technical cookies.
        </P>

        <P>
          <strong className="text-foreground">Chat with the AI assistant.</strong> The
          GoHighLevel chat (HighLevel Inc.) loads only if you press “Open the chat”. It
          stores in your browser&apos;s local storage an identifier so you can continue the
          conversation, the page you opened it from and how you reached the site (for
          example, from a search engine), and it uses the __cf_bm security cookie. We tell
          you before it opens, and pressing the button means you accept it. If you do not
          open it, nothing from the chat is loaded or stored.
        </P>

        <H>3. How to manage cookies</H>
        <P>
          From the notice shown when you enter the site you can accept non-essential cookies,
          reject them, or choose analytics and advertising cookies separately. If you later
          want to change your choice or withdraw your permission, use this button:
        </P>
        <CambiarCookies label="Change my choice" />
        <P>
          You can also set your browser to block or delete cookies at any time. Bear in mind
          that disabling some cookies may affect how the site works.
        </P>

        <H>4. Changes</H>
        <P>
          We may update this cookie policy. The version in force will always be published on
          this page. If you have any questions, write to us at{" "}
          <a href={`mailto:${EMAIL}`} className={link}>
            {EMAIL}
          </a>
          .
        </P>
      </div>
    </PageShell>
  );
}
