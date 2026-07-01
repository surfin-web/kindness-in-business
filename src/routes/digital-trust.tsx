import { createFileRoute } from "@tanstack/react-router";
import { DigitalTrustPage } from "@/components/site/DigitalTrustPage";
import { digitalTrustPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { DIGITAL_TRUST_FAQ } from "@/lib/geo/content";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/digital-trust")({
  head: () =>
    pageHead({
      title: PAGE_META.digitalTrust.title,
      description: PAGE_META.digitalTrust.description,
      path: "/digital-trust",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Digital Trust", path: "/digital-trust" },
      ],
      extraScripts: [jsonLdScript(digitalTrustPageJsonLd([...DIGITAL_TRUST_FAQ]))],
    }),
  component: DigitalTrustRoute,
});

function DigitalTrustRoute() {
  return <DigitalTrustPage locale="en" />;
}
