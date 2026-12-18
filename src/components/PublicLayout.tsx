"use client";

import { usePath } from "@/components/use-path";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { AuroraBackground } from "@/components/AuroraBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CookieConsent } from "@/components/CookieConsent";
import { LanguageProvider } from "@/components/LanguageProvider";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePath();
  // Landings de campaña (/l/<servicio>): sin menú ni pie, para que la
  // única salida sea el formulario. La propia página pinta su cabecera y pie.
  if (pathname.startsWith("/l/")) {
    return (
      <LanguageProvider>
        <AnalyticsTracker />
        <main>{children}</main>
        <CookieConsent />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <ScrollProgress />
      <AuroraBackground />
      <AnalyticsTracker />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CookieConsent />
    </LanguageProvider>
  );
}
