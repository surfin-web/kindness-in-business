import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { StickyMobileCTA } from "./StickyMobileCTA";
import { CookieBanner } from "./CookieBanner";
import { AnalyticsConsentLoader } from "./AnalyticsConsentLoader";

interface LegalLayoutProps {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  lastUpdatedLabel?: string;
  intro: ReactNode;
  children: ReactNode;
}

export function LegalLayout({
  eyebrow,
  title,
  lastUpdated,
  lastUpdatedLabel = "Last updated:",
  intro,
  children,
}: LegalLayoutProps) {
  return (
    <>
      <Header />
      <main
        className="min-h-screen bg-background pt-32 pb-24 lg:pt-40 main-with-sticky-cta"
        id="main-content"
      >
        <article className="mx-auto max-w-3xl px-6 lg:px-10">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {title}
          </h1>
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-sm uppercase tracking-[0.22em] text-muted-foreground">
            {lastUpdatedLabel} {lastUpdated}
          </p>
          <div className="mt-8 text-lg leading-relaxed text-muted-foreground lg:text-xl">
            {intro}
          </div>
          <div className="legal-prose mt-12">{children}</div>
        </article>
      </main>
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
      <AnalyticsConsentLoader />
    </>
  );
}
