import { lazy, Suspense } from "react";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { TrustOperational } from "./TrustOperational";
import { AboutSection } from "./AboutSection";
import { AdvisorySection } from "./AdvisorySection";
import { DigitalTrustContent } from "./DigitalTrustContent";
import { PartnerProgrammeSection } from "./PartnerProgrammeSection";
import { ExperienceSection } from "./ExperienceSection";
import { Footer } from "./Footer";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { CookieBanner } from "./CookieBanner";
import { AnalyticsConsentLoader } from "./AnalyticsConsentLoader";

const KindnessConversation = lazy(() =>
  import("./KindnessConversation").then((m) => ({ default: m.KindnessConversation })),
);
const ContactForm = lazy(() => import("./ContactForm").then((m) => ({ default: m.ContactForm })));

/**
 * Locale-agnostic homepage body. The route file wraps this with a
 * <LocaleProvider> so every descendant component picks the active language
 * from context. Shared between `/` (English) and `/pt` (Brazilian Portuguese).
 */
export function HomepageContent() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background main-with-sticky-cta" id="main-content">
        <Hero />
        <TrustOperational />
        <AboutSection />
        <AdvisorySection />
        <DigitalTrustContent variant="teaser" />
        <PartnerProgrammeSection />
        <ExperienceSection />
        <Suspense fallback={null}>
          <KindnessConversation />
        </Suspense>
        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </main>
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
      <AnalyticsConsentLoader />
    </>
  );
}
