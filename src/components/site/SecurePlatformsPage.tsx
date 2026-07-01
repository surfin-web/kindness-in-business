import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import { CookieBanner } from "@/components/site/CookieBanner";
import { AnalyticsConsentLoader } from "@/components/site/AnalyticsConsentLoader";
import { SecurePlatformsContent } from "@/components/site/SecurePlatformsContent";
import { LocaleProvider } from "@/i18n/context";

export function SecurePlatformsPage({ locale }: { locale: "en" | "pt" }) {
  return (
    <LocaleProvider locale={locale}>
      <Header />
      <main
        className="min-h-screen bg-background pt-32 pb-24 lg:pt-40 main-with-sticky-cta"
        id="main-content"
      >
        <SecurePlatformsContent />
      </main>
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
      <AnalyticsConsentLoader />
    </LocaleProvider>
  );
}
