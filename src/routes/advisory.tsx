import { createFileRoute } from "@tanstack/react-router";
import { AdvisorySection } from "@/components/site/AdvisorySection";
import { MarketingPageShell } from "@/components/site/MarketingPageShell";
import { advisoryPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/advisory")({
  head: () =>
    pageHead({
      title: PAGE_META.advisory.title,
      description: PAGE_META.advisory.description,
      path: "/advisory",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Advisory", path: "/advisory" },
      ],
      extraScripts: [jsonLdScript(advisoryPageJsonLd())],
    }),
  component: AdvisoryPage,
});

function AdvisoryPage() {
  return (
    <MarketingPageShell locale="en">
      <AdvisorySection headingLevel="h1" />
    </MarketingPageShell>
  );
}
