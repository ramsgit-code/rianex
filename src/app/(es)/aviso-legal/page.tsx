import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { translatedMetadata } from "@/lib/seo";

export const metadata: Metadata = translatedMetadata(
  "/aviso-legal",
  "es",
  "Aviso legal",
  "Datos del titular de rianex.es (Ramiro Pérez Rodero, NIF 70818243R) y condiciones de uso del sitio, según la LSSI."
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

export default function AvisoLegalPage() {
  return (
    <PageShell tag="Legal" title="Aviso legal">
      <div className="max-w-2xl">
        <p className="mb-6 text-sm text-muted">Última actualización: diciembre de 2026</p>

        <H>1. Titular del sitio web</H>
        <P>
          En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la
          información y de comercio electrónico (LSSI), estos son los datos del titular de
          www.rianex.es:
        </P>
        <ul className="mb-3 list-disc space-y-1 pl-5 leading-relaxed text-foreground-muted">
          <li>Titular: Ramiro Pérez Rodero, profesional autónomo que trabaja con el nombre comercial Rianex.</li>
          <li>NIF: 70818243R.</li>
          <li>Domicilio: Calle Doctor Jesús Galán, 69, 05003 Ávila, España.</li>
          <li>
            Correo electrónico:{" "}
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
            .
          </li>
          <li>
            Teléfono:{" "}
            <a href="tel:+34614694802" className={link}>
              +34 614 694 802
            </a>
            .
          </li>
          <li>
            Actividad: consultoría y desarrollo de software de automatización de procesos con
            inteligencia artificial para empresas.
          </li>
        </ul>
        <P>
          Al ser una actividad de autónomo, Rianex no está inscrita en el Registro Mercantil. Está
          dada de alta en el censo de empresarios y profesionales de la Agencia Tributaria.
        </P>

        <H>2. Uso del sitio</H>
        <P>
          Este sitio informa de los servicios de Rianex y permite pedir una consultoría o un
          diagnóstico. Quien lo usa se compromete a hacerlo de forma lícita y a no dañar su
          funcionamiento ni el de los sistemas que lo sostienen.
        </P>

        <H>3. Propiedad intelectual</H>
        <P>
          Los textos, imágenes, vídeos, logotipos y código de este sitio son de Ramiro Pérez Rodero o
          se usan con permiso de sus titulares. Se pueden citar fragmentos indicando la fuente y
          enlazando a la página original. Para cualquier otro uso hace falta autorización por
          escrito.
        </P>

        <H>4. Responsabilidad</H>
        <P>
          La información de este sitio es general y puede cambiar sin aviso. Los artículos del blog
          no son asesoramiento jurídico, fiscal ni técnico para un caso concreto. Rianex no responde
          del contenido de las webs de terceros a las que se enlaza.
        </P>

        <H>5. Datos personales y cookies</H>
        <P>
          El tratamiento de datos personales se explica en la{" "}
          <a href="/privacidad" className={link}>
            política de privacidad
          </a>{" "}
          y el uso de cookies en la{" "}
          <a href="/cookies" className={link}>
            política de cookies
          </a>
          .
        </P>

        <H>6. Ley aplicable</H>
        <P>
          Este aviso se rige por la ley española. Para cualquier conflicto, y salvo que la ley
          disponga otra cosa, las partes se someten a los juzgados y tribunales de Ávila.
        </P>
      </div>
    </PageShell>
  );
}
