import { createFileRoute } from "@tanstack/react-router";
import { PartnerProgrammePage } from "@/components/site/PartnerProgrammePage";
import { PAGE_META, pageHead } from "@/lib/seo";
import { partnerProgrammePageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PARTNER_FAQ_PT } from "@/lib/geo/content";

export const Route = createFileRoute("/pt/partner-programme")({
  head: () =>
    pageHead({
      title: PAGE_META.partnerProgramme.title,
      description: PAGE_META.partnerProgramme.description,
      path: "/partner-programme",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Programa de Parceiros", path: "/pt/partner-programme" },
      ],
      extraScripts: [jsonLdScript(partnerProgrammePageJsonLd([...PARTNER_FAQ_PT], "pt"))],
    }),
  component: PtPartnerProgrammeRoute,
});

function PtPartnerProgrammeRoute() {
  return <PartnerProgrammePage locale="pt" />;
}
