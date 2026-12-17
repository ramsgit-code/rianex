"use client";

import { EmailCta } from "@/components/EmailCta";
import { useLang } from "@/components/LanguageProvider";
import { portada } from "@/lib/portada";

// Cierre de la portada: el único bloque entero en amarillo. Una pregunta, una
// frase y el campo del email, que llega ya escrito al paso 1 de /diagnostico.
export function Close() {
  const { lang } = useLang();
  const k = portada[lang].close;

  return (
    <section className="on-tape bg-accent text-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-end lg:px-12">
        <h2 className="text-balance text-[clamp(2.25rem,5.6vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] lg:col-span-7">
          {k.title}
        </h2>
        <div className="lg:col-span-5">
          <p className="measure text-pretty text-lg leading-relaxed text-ink/85">{k.lead}</p>
          <div className="mt-7">
            <EmailCta
              button={k.button}
              placeholder={k.emailPlaceholder}
              label={k.emailLabel}
              origin="cierre"
              tone="tape"
              stacked
            />
          </div>
          <p className="mt-4 text-sm">
            <a href="mailto:hola@rianex.es" className="underline">
              {k.mail}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
