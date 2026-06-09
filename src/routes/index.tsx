import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ExecutiveTension } from "@/components/site/ExecutiveTension";
import { Pillars } from "@/components/site/Pillars";
import { AboutSection } from "@/components/site/AboutSection";
import { Principles } from "@/components/site/Principles";
import { AIConversationPreview } from "@/components/site/AIConversationPreview";
import { ContactForm } from "@/components/site/ContactForm";
import { Footer } from "@/components/site/Footer";
import { StickyMobileCTA } from "@/components/site/StickyMobileCTA";
import { CookieBanner } from "@/components/site/CookieBanner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kindness in Business Consulting — Promoting Kindness in Business" },
      {
        name: "description",
        content:
          "Executive consulting in London promoting kindness as a business capability — culture, communication, individual performance and customer experience.",
      },
      { property: "og:title", content: "Kindness in Business Consulting" },
      {
        property: "og:description",
        content: "Promoting Kindness in Business — Building a Culture of Respect and Understanding.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Kindness in Business Consulting",
          email: "kindness@kindnessinbusiness.co.uk",
          telephone: "+447454581866",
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
  }),
  component: Index,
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
      <AIConversationPreview />
      <ContactForm />
      <Footer />
      <StickyMobileCTA />
      <CookieBanner />
    </main>
  );
}
