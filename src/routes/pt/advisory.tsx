import { createFileRoute } from "@tanstack/react-router";
import { AdvisorySection } from "@/components/site/AdvisorySection";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { advisoryPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pt/advisory")({
  head: () =>
    pageHead({
      title: PAGE_META.advisory.title,
      description: PAGE_META.advisory.description,
      path: "/advisory",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Assessoria", path: "/pt/advisory" },
      ],
      extraScripts: [jsonLdScript(advisoryPageJsonLd("pt"))],
    }),
  component: AdvisoryPage,
});

function AdvisoryPage() {
  return (
    <MarketingPageShell locale="pt">
      <AdvisorySection headingLevel="h1" />
    </MarketingPageShell>
  );
}
