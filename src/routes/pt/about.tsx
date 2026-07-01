import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/site/AboutSection";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead } from "@/lib/seo";
import { aboutPageJsonLd, jsonLdScript } from "@/lib/geo/schema";

export const Route = createFileRoute("/pt/about")({
  head: () =>
    pageHead({
      title: PAGE_META.about.title,
      description: PAGE_META.about.description,
      path: "/about",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Sobre", path: "/pt/about" },
      ],
      extraScripts: [jsonLdScript(aboutPageJsonLd("pt"))],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MarketingPageShell
      locale="pt"
      className="min-h-screen bg-secondary pt-32 pb-24 lg:pt-40 main-with-sticky-cta"
    >
      <AboutSection headingLevel="h1" />
    </MarketingPageShell>
  );
}
