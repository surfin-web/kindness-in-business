import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ExecutiveTension } from "@/components/site/ExecutiveTension";
import { Pillars } from "@/components/site/Pillars";
import { AboutSection } from "@/components/site/AboutSection";
import { Principles } from "@/components/site/Principles";
import { KindnessConversation } from "@/components/site/KindnessConversation";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import { CookieBanner } from "@/components/site/CookieBanner";
import { ErrorState } from "@/components/ErrorState";
import { createElement } from "react";

function HomepageError({ error, reset }: { error: Error; reset: () => void }) {
  console.error("[route:/] homepage route error", error);
  return createElement(ErrorState, { error, reset });
}

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    console.log(`[route:/] accessing homepage at ${new Date().toISOString()}`);
  },
  head: () => {
    // Dynamic host detection for canonicals and OG images
    const host = typeof window !== "undefined" ? window.location.origin : "https://kindnessinbusiness.co.uk";
    const canonicalUrl = `${host}/`;
    const ogImageUrl = `${host}/og-image.jpg`;

    return {
      meta: [
        { title: "Kindness in Business Consulting — Promoting Kindness in Business" },
        {
          name: "description",
          content:
            "Executive consulting in London promoting kindness as a business capability — culture, communication, individual performance and customer experience.",
        },
        // Open Graph
        { property: "og:title", content: "Kindness in Business Consulting" },
        {
          property: "og:description",
          content: "Promoting Kindness in Business — Building a Culture of Respect and Understanding.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:site_name", content: "Kindness in Business Consulting" },
        // Twitter
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Kindness in Business Consulting" },
        { name: "twitter:description", content: "Promoting Kindness in Business — Building a Culture of Respect and Understanding." },
        { name: "twitter:image", content: ogImageUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "Kindness in Business Consulting",
            email: "kindness@kindnessinbusiness.co.uk",
            telephone: "+447454581866",
            url: "https://kindnessinbusiness.co.uk",
            logo: "https://kindnessinbusiness.co.uk/og-image.jpg",
            image: "https://kindnessinbusiness.co.uk/og-image.jpg",
            address: {
              "@type": "PostalAddress",
              streetAddress: "152 Grosvenor Road, Pimlico",
              addressLocality: "London",
              postalCode: "SW1V 3JL",
              addressCountry: "GB",
            },
            areaServed: "Worldwide",
            description:
              "Executive consulting in London promoting kindness as a business capability for culture, communication and performance.",
          }),
        },
      ],
    };
  },
  component: Index,
  errorComponent: HomepageError,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ExecutiveTension />
      <Pillars />
      <AboutSection />
      <Principles />
      <KindnessConversation />
      <ContactForm />
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
    </main>
  );
}
