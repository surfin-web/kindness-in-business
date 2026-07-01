import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/site/AboutSection";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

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
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd("/about", PAGE_META.about.description, "pt"),
          ),
        },
      ],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MarketingPageShell locale="pt">
      <AboutSection headingLevel="h1" />
    </MarketingPageShell>
  );
}
