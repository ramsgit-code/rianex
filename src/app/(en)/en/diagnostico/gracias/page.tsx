import type { Metadata } from "next";
import { GraciasView } from "@/app/(es)/diagnostico/gracias/GraciasView";

// "Request received" page: only reached from the form. Kept out of Google's
// index, the sitemap and llms.txt. The view is shared (language from the URL).
export const metadata: Metadata = {
  title: { absolute: "Request received | Rianex" },
  description: "We have received your consultation request.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/en/diagnostico/gracias" },
};

export default function GraciasPageEn() {
  return <GraciasView />;
}
