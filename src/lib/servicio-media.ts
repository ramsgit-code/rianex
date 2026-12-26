// Video de cada servicio (/servicios/<slug>) y de la home.
//
// Va aparte de servicios.ts para que la home, que es un componente de
// cliente, sepa que servicios tienen video sin cargar todo el texto de las
// fichas. Los videos salen del proyecto Remotion ~/rianex-videos (voz en
// castellano), renderizados a 1280x720 y comprimidos para la web.
//
// El del agente de WhatsApp es una demo con una llamada recreada (clinica
// ficticia) y la ficha lo dice. El de control con camaras (24-nov-2026) es una
// simulacion con un restaurante y datos ficticios, y su nota lo dice. El de IA
// selectiva (25-nov-2026) es el mismo del articulo: dos ejecuciones reales en
// n8n con un modelo local pequeño y un pedido inventado.
// Los servicios de formacion y asesoramiento todavia no tienen video.
// El de desarrollo a medida usa el video "desarrollo con IA" de octubre,
// re-renderizado el 22-dic: portal/generador/panel, diseño funcional,
// base estandar + a medida, codigo del cliente. Encaja con la ficha.

export type ServicioVideo = {
  src: string;
  poster: string;
  /** Pantalla del producto, recortada del vídeo (4:3): la imagen del
   *  servicio en las listas. La carátula (`poster`) queda para el reproductor. */
  ui: string;
  /** ISO 8601 */
  duration: string;
  /** ISO 8601 con zona horaria, lo exige Google */
  uploadDate: string;
  /** Recreacion, no un sistema real de cliente: se rotula como demo. */
  demo?: boolean;
  /** Nota bajo el video, si no vale la de la demo del agente. */
  note?: { es: string; en: string };
};

const SUBIDO = "2026-11-07T10:30:00+01:00";

const v = (name: string, duration: string, uploadDate = SUBIDO): ServicioVideo => ({
  src: `/videos/${name}.mp4`,
  poster: `/videos/${name}.jpg`,
  ui: `/videos/${name}-ui.webp`,
  duration,
  uploadDate,
});

export const SERVICIO_VIDEO: Record<string, ServicioVideo> = {
  "outbound-b2b": v("servicio-outbound-b2b", "PT1M6S", "2026-12-21T13:00:00+01:00"),
  "desarrollo-software-a-medida": v("servicio-desarrollo-ia-a-medida", "PT56S", "2026-12-22T17:00:00+01:00"),
  "automatizacion-procesos-ia": v("servicio-automatizacion-procesos-ia", "PT1M3S"),
  "embudo-de-captacion": v("servicio-embudo-de-captacion", "PT1M"),
  "generador-de-propuestas": v("servicio-generador-de-propuestas", "PT56S"),
  "implementacion-crm-gohighlevel": v("servicio-implementacion-crm-gohighlevel", "PT54S"),
  "integracion-gohighlevel-hubspot": v("servicio-integracion-gohighlevel-hubspot", "PT1M"),
  "migracion-a-gohighlevel": v("servicio-migracion-a-gohighlevel", "PT58S"),
  "ia-selectiva": {
    ...v("ia-selectiva", "PT58S", "2026-11-24T20:30:00+01:00"),
    note: {
      es: "Grabación real: el mismo pedido procesado dos veces en n8n con un modelo pequeño en local. El pedido y la empresa son inventados.",
      en: "Real recording: the same order processed twice in n8n with a small local model. The order and the company are fictional. Narrated in Spanish.",
    },
  },
  "control-con-camaras-ia": {
    ...v("servicio-control-con-camaras-ia", "PT1M29S", "2026-11-24T09:00:00+01:00"),
    note: {
      es: "Simulación con un restaurante y datos ficticios: la cámara de la terraza, el aviso al encargado y el panel del gerente.",
      en: "Simulation with a fictional restaurant and data: the terrace camera, the alert to the manager and the manager's dashboard. Narrated in Spanish.",
    },
  },
  "kit-ia": {
    ...v("servicio-kit-ia", "PT1M2S", "2026-12-24T14:00:00+01:00"),
    note: {
      es: "Ejemplo con una empresa, una persona y un documento ficticios.",
      en: "Example with a fictional company, person and document. Narrated in Spanish.",
    },
  },
  "formacion-ia-empresas": {
    ...v("servicio-formacion-ia-empresas", "PT1M", "2026-12-24T16:00:00+01:00"),
    note: {
      es: "Ejemplo de taller con un cliente y unas cifras ficticios.",
      en: "Example workshop with a fictional client and figures. Narrated in Spanish.",
    },
  },
  "asesoramiento-ia": {
    ...v("servicio-asesoramiento-ia", "PT1M3S", "2026-12-24T17:00:00+01:00"),
    note: {
      es: "Ejemplo de revisión mensual con una empresa y unas cifras ficticias.",
      en: "Example monthly review with a fictional company and figures. Narrated in Spanish.",
    },
  },
  "email-marketing": {
    ...v("servicio-email-marketing", "PT1M8S", "2026-12-24T18:00:00+01:00"),
    note: {
      es: "Ejemplo de secuencia con una empresa, un contacto y unas cifras ficticios.",
      en: "Example sequence with a fictional company, contact and figures. Narrated in Spanish.",
    },
  },
  "outbound-linkedin": {
    ...v("servicio-outbound-linkedin", "PT1M5S", "2026-12-26T13:00:00+01:00"),
    note: {
      es: "Ejemplo de campaña con una persona, una empresa y unas cifras ficticias.",
      en: "Example campaign with a fictional person, company and figures. Narrated in Spanish.",
    },
  },
  "agente-ia-whatsapp": {
    ...v("agente-voz-whatsapp-cita", "PT1M25S", "2026-11-03T08:00:00+01:00"),
    demo: true,
  },
};
