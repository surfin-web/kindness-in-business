import { createFileRoute } from "@tanstack/react-router";
import { DigitalTrustPage } from "@/components/site/DigitalTrustPage";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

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
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd("/digital-trust", PAGE_META.digitalTrust.description, "pt"),
          ),
        },
      ],
    }),
  component: PtDigitalTrustRoute,
});

function PtDigitalTrustRoute() {
  return <DigitalTrustPage locale="pt" />;
}
