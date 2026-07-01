import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { CookieBanner } from "./CookieBanner";
import { AnalyticsConsentLoader } from "./AnalyticsConsentLoader";
import { LocaleProvider } from "@/i18n/context";

export function MarketingPageShell({
  locale,
  children,
  className = "min-h-screen bg-background pt-32 pb-24 lg:pt-40 main-with-sticky-cta",
}: {
  locale: "en" | "pt";
  children: ReactNode;
  className?: string;
}) {
  return (
    <LocaleProvider locale={locale}>
      <Header />
      <main className={className} id="main-content">
        {children}
      </main>
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
      <AnalyticsConsentLoader />
    </LocaleProvider>
  );
}
