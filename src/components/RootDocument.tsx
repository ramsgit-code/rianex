import localFont from "next/font/local";
import { PublicLayout } from "@/components/PublicLayout";
import type { Lang } from "@/lib/i18n";
import { COOKIE_CONSENT_KEY, CONSENT_VALORES } from "@/lib/consent-valores";
import { SOLICITUD_KEY } from "@/lib/solicitud";

// El <html> de la web. Hay dos layouts raiz, (es) y (en), para que cada idioma
// se sirva con su lang ya en el HTML: con un layout comun salia siempre "es" y
// se corregia al hidratar, que es tarde para los rastreadores que no ejecutan
// JavaScript. Los dos montan este mismo documento.

// Las fuentes se sirven desde el repositorio (src/fonts, subconjunto latino
// de Google Fonts, licencia OFL). Antes se descargaban de Google en cada
// build con next/font/google, y cuando Google no respondia el despliegue
// fallaba entero ("An error occurred in next/font").

// Archivo con eje de anchura: condensada para los rótulos (titulares) y
// normal para el texto, una sola familia como la señalética de una planta.
const archivo = localFont({
  src: "../fonts/archivo-latin-variable.woff2",
  weight: "100 900",
  style: "normal",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
  variable: "--font-archivo",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono-latin-variable.woff2",
  weight: "500 600",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

// Etiqueta de Google (GA4). Arranca con el consentimiento denegado (Consent Mode
// v2): no deja cookies hasta que el visitante acepta en el aviso de cookies.
// Si ya eligió en una visita anterior, se aplica antes del primer 'config':
// analitica (analytics_storage) y medicion de anuncios (ad_storage y
// ad_user_data) por separado, segun lo guardado (@/lib/consent-valores).
// ad_personalization va siempre denegado: no se hace publicidad personalizada.
//
// gtag.js (180 KB) no se pide en el <head>: competia con el JavaScript de la
// propia pagina justo mientras se hacia interactiva. Se carga con la primera
// interaccion del visitante o 3,5 s despues de `load`, lo que llegue antes. La
// cola (dataLayer) ya tiene el consentimiento y el 'config', asi que la visita
// se cuenta igual cuando el script llega. Solo se pierde quien se va antes de
// 3,5 s sin tocar nada.
//
// Excepcion: la pagina de «solicitud enviada» (/diagnostico/gracias), que es la
// conversion que cuenta Google Ads. Alli gtag.js se pide al momento, para no
// perder la visita si el lead cierra enseguida. Y solo si en esta pestaña hay
// una solicitud recien enviada (@/lib/solicitud): quien entra escribiendo la
// direccion vuelve al formulario antes de que se cargue nada, asi que no
// cuenta como solicitud.
const GA_ID = "G-TN15MVTWRB";
const GA_INIT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
var rianexConsent = null;
try { rianexConsent = ${JSON.stringify(CONSENT_VALORES)}[localStorage.getItem("${COOKIE_CONSENT_KEY}")] || null; } catch (e) {}
var rianexAnalitica = !!(rianexConsent && rianexConsent.analitica === true);
var rianexPublicidad = !!(rianexConsent && rianexConsent.publicidad === true);
gtag('consent', 'default', {
  ad_storage: rianexPublicidad ? 'granted' : 'denied',
  ad_user_data: rianexPublicidad ? 'granted' : 'denied',
  ad_personalization: 'denied',
  analytics_storage: rianexAnalitica ? 'granted' : 'denied',
  wait_for_update: 500
});
gtag('js', new Date());

gtag('config', '${GA_ID}');
(function () {
  var enGracias = /\\/diagnostico\\/gracias\\/?$/.test(location.pathname);
  if (enGracias) {
    var hayEnvio = false;
    try { hayEnvio = !!sessionStorage.getItem('${SOLICITUD_KEY}'); } catch (e) {}
    if (!hayEnvio) {
      location.replace(location.pathname.replace(/\\/gracias\\/?$/, '') + location.search);
      return;
    }
  }
  var pedido = false;
  var eventos = ['pointerdown', 'keydown', 'touchstart', 'scroll'];
  function cargar() {
    if (pedido) return;
    pedido = true;
    for (var i = 0; i < eventos.length; i++) window.removeEventListener(eventos[i], cargar, true);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
    document.head.appendChild(s);
  }
  if (enGracias) { cargar(); return; }
  for (var i = 0; i < eventos.length; i++) window.addEventListener(eventos[i], cargar, { capture: true, passive: true });
  function trasCargar() { setTimeout(cargar, 3500); }
  if (document.readyState === 'complete') trasCargar();
  else window.addEventListener('load', trasCargar);
})();
`;

// Aparicion de los bloques al entrar en pantalla (componente Reveal). Va en
// linea y en el <head> para no depender de React: marca <html> con
// data-reveal-on (lo que activa el CSS que esconde los bloques) y pone data-in
// a cada [data-reveal] cuando entra en pantalla. El MutationObserver recoge
// los bloques segun llegan con el HTML, los de las navegaciones de cliente y
// los que React convierte en animados despues (cambio de atributo). Si el
// navegador no tiene los observadores no se marca nada y todo se ve.
const REVEAL_INIT = `
(function () {
  if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
  var raiz = document.documentElement;
  raiz.setAttribute('data-reveal-on', '');
  var io = new IntersectionObserver(function (entradas) {
    for (var i = 0; i < entradas.length; i++) {
      if (!entradas[i].isIntersecting) continue;
      entradas[i].target.setAttribute('data-in', '');
      io.unobserve(entradas[i].target);
    }
  }, { rootMargin: '-80px 0px' });
  function vigilar(nodo) {
    if (nodo.nodeType !== 1) return;
    if (nodo.hasAttribute('data-reveal') && !nodo.hasAttribute('data-in')) io.observe(nodo);
    var dentro = nodo.querySelectorAll('[data-reveal]:not([data-in])');
    for (var i = 0; i < dentro.length; i++) io.observe(dentro[i]);
  }
  new MutationObserver(function (cambios) {
    for (var i = 0; i < cambios.length; i++) {
      if (cambios[i].type === 'attributes') { vigilar(cambios[i].target); continue; }
      for (var j = 0; j < cambios[i].addedNodes.length; j++) vigilar(cambios[i].addedNodes[j]);
    }
  }).observe(raiz, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-reveal'] });
})();
`;

export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html
      lang={lang}
      className={`${archivo.variable} ${jetbrainsMono.variable}`}
      // REVEAL_INIT añade data-reveal-on antes de que React hidrate.
      suppressHydrationWarning
    >
      {/* Es el <head> del layout raiz, solo que montado desde aqui. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: REVEAL_INIT }} />
        {/* Google tag (gtag.js): la cola aqui, el script cuando la pagina ya esta lista. */}
        <script dangerouslySetInnerHTML={{ __html: GA_INIT }} />
      </head>
      <body>
        <PublicLayout>{children}</PublicLayout>
      </body>
    </html>
  );
}
