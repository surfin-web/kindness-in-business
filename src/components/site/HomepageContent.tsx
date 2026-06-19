import { Header } from "./Header";
import { Hero } from "./Hero";
import { ExecutiveTension } from "./ExecutiveTension";
import { Pillars } from "./Pillars";
import { AboutSection } from "./AboutSection";
import { ExperienceSection } from "./ExperienceSection";
import { Principles } from "./Principles";
import { KindnessConversation } from "./KindnessConversation";
import { ContactForm } from "./ContactForm";
import { Footer } from "./Footer";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { CookieBanner } from "./CookieBanner";

/**
 * Locale-agnostic homepage body. The route file wraps this with a
 * <LocaleProvider> so every descendant component picks the active language
 * from context. Shared between `/` (English) and `/pt` (Brazilian Portuguese).
 */
export function HomepageContent() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background" id="main-content">
        <Hero />
        <ExecutiveTension />
        <Pillars />
        <AboutSection />
        <ExperienceSection />
        <Principles />
        <KindnessConversation />
        <ContactForm />
      </main>
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
    </>
  );
}
