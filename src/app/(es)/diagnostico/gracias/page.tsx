import type { Metadata } from "next";
import { GraciasView } from "./GraciasView";

// Página de «solicitud enviada»: solo se llega desde el formulario. Fuera del
// índice de Google, del sitemap y de llms.txt.
export const metadata: Metadata = {
  title: { absolute: "Solicitud enviada | Rianex" },
  description: "Hemos recibido tu solicitud de consultoría.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/diagnostico/gracias" },
};

export default function GraciasPage() {
  return <GraciasView />;
}
