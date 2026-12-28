"use client";

import { usePath } from "@/components/use-path";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { AuroraBackground } from "@/components/AuroraBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CookieConsent } from "@/components/CookieConsent";
import { ChatWeb } from "@/components/ChatWeb";
import { LanguageProvider } from "@/components/LanguageProvider";

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePath();
  const en = pathname === "/en" || pathname.startsWith("/en/");
  // Enlace para saltar el menú e ir al contenido (WCAG 2.4.1). Invisible hasta
  // que recibe el foco con el tabulador; entonces sale como un botón amarillo.
  const skipLink = (
    <a
      href="#contenido"
      className="sr-only rounded-sm bg-accent px-4 py-2 font-semibold text-[#16181b] focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100]"
    >
      {en ? "Skip to content" : "Saltar al contenido"}
    </a>
  );
  // Landings de campaña (/l/<servicio>): sin menú ni pie, para que la
  // única salida sea el formulario. La propia página pinta su cabecera y pie.
  if (pathname.startsWith("/l/")) {
    return (
      <LanguageProvider>
        {skipLink}
        <AnalyticsTracker />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <CookieConsent />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      {skipLink}
      <ScrollProgress />
      <AuroraBackground />
      <AnalyticsTracker />
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <ChatWeb />
      <CookieConsent />
    </LanguageProvider>
  );
}
