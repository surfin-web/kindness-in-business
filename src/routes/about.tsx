import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/site/AboutSection";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { aboutPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    pageHead({
      title: PAGE_META.about.title,
      description: PAGE_META.about.description,
      path: "/about",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ],
      extraScripts: [jsonLdScript(aboutPageJsonLd())],
    }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <MarketingPageShell locale="en">
      <AboutSection headingLevel="h1" />
    </MarketingPageShell>
  );
}
