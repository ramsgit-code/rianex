import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { CambiarCookies } from "@/components/CambiarCookies";
import { translatedMetadata } from "@/lib/seo";

export const metadata: Metadata = translatedMetadata(
  "/cookies",
  "es",
  "Política de cookies: cuáles usamos y cómo gestionarlas",
  "Información sobre el uso de cookies y tecnologías similares en el sitio web de Rianex."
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

export default function CookiesPage() {
  return (
    <PageShell tag="Legal" title="Política de cookies">
      <div className="max-w-2xl">
        <p className="mb-6 text-sm text-muted">Última actualización: diciembre de 2026</p>

        <H>1. Qué son las cookies</H>
        <P>
          Una cookie es un pequeño archivo de texto que un sitio web almacena en tu
          navegador. También usamos tecnologías similares como el almacenamiento local
          (localStorage). Sirven para recordar tus preferencias y medir el uso del
          sitio.
        </P>

        <H>2. Cookies que utilizamos</H>
        <P>
          <strong className="text-foreground">Técnicas (necesarias).</strong> Guardan tu
          preferencia de idioma y el estado del aviso de cookies mediante
          almacenamiento local. Cuando envías el formulario de consultoría, tu nombre y
          tu contacto se guardan en el almacenamiento de sesión del navegador para
          enseñarte la confirmación y dejar rellena la reserva de la cita; se borran al
          cerrar la pestaña y no salen de tu dispositivo. Son imprescindibles para el
          funcionamiento del sitio y no requieren consentimiento.
        </P>
        <P>
          <strong className="text-foreground">Analíticas.</strong> Si las
          aceptas, usamos Google Analytics (Google Ireland Ltd.) para saber cuántas
          personas visitan el sitio y qué páginas consultan. Instala las cookies
          _ga y _ga_&lt;ID&gt;, que duran hasta 2 años.
        </P>
        <P>
          <strong className="text-foreground">Publicitarias (medición de anuncios).</strong>{" "}
          Si las aceptas, usamos Google Ads (Google Ireland Ltd.) para saber si quien
          llega desde uno de nuestros anuncios en Google termina pidiendo la
          consultoría. Puede instalar las cookies _gcl_au y _gcl_aw, que duran 90
          días. No las usamos para publicidad personalizada ni para volver a
          enseñarte nuestros anuncios en otros sitios (remarketing): esa función
          está desactivada siempre.
        </P>
        <P>
          Google funciona aquí en modo consentimiento (Consent Mode v2). Mientras no
          aceptas, o si rechazas, no guarda ni lee ninguna cookie ni identificador
          en tu dispositivo; solo recibe un aviso sin cookies de que hubo una
          visita. La web funciona igual con las cookies técnicas.
        </P>

        <P>
          <strong className="text-foreground">Chat con el asistente de IA.</strong> Solo si
          pulsas «Abrir el chat» se carga el chat de GoHighLevel (HighLevel Inc.). Guarda
          en el almacenamiento local de tu navegador un identificador para que puedas
          seguir la conversación, la página desde la que lo abres y cómo llegaste a la web
          (por ejemplo, desde un buscador), y usa la cookie de seguridad __cf_bm. Te lo
          avisamos antes de abrirlo, y al pulsar el botón lo aceptas. Si no lo abres, no
          se carga ni se guarda nada del chat.
        </P>

        <H>3. Cómo gestionar las cookies</H>
        <P>
          Desde el aviso que aparece al entrar en el sitio puedes aceptar las cookies
          no esenciales, rechazarlas o elegir por separado las analíticas y las
          publicitarias. Si más adelante quieres cambiar tu elección o retirar el
          permiso, usa este botón:
        </P>
        <CambiarCookies label="Cambiar mi elección" />
        <P>
          Además, puedes configurar tu navegador para bloquear o eliminar cookies en
          cualquier momento. Ten en cuenta que desactivar algunas cookies puede afectar
          al funcionamiento del sitio.
        </P>

        <H>4. Cambios</H>
        <P>
          Podemos actualizar esta política de cookies. Publicaremos siempre la versión
          vigente en esta página. Para cualquier duda, escríbenos a{" "}
          <a href={`mailto:${EMAIL}`} className="text-accent-text underline underline-offset-2">
            {EMAIL}
          </a>
          .
        </P>
      </div>
    </PageShell>
  );
}
