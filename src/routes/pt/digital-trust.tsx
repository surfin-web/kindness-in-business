import { createFileRoute } from "@tanstack/react-router";
import { DigitalTrustPage } from "@/components/site/DigitalTrustPage";
import { PAGE_META, pageHead } from "@/lib/seo";
import { digitalTrustPageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { DIGITAL_TRUST_FAQ_PT } from "@/lib/geo/content";

export const Route = createFileRoute("/pt/digital-trust")({
  head: () =>
    pageHead({
      title: PAGE_META.digitalTrust.title,
      description: PAGE_META.digitalTrust.description,
      path: "/digital-trust",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Confiança Digital", path: "/pt/digital-trust" },
      ],
      extraScripts: [jsonLdScript(digitalTrustPageJsonLd([...DIGITAL_TRUST_FAQ_PT], "pt"))],
    }),
  component: PtDigitalTrustRoute,
});

function PtDigitalTrustRoute() {
  return <DigitalTrustPage locale="pt" />;
}
