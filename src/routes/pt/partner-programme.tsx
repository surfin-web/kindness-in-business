import { createFileRoute } from "@tanstack/react-router";
import { PartnerProgrammePage } from "@/components/site/PartnerProgrammePage";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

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
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd(
              "/partner-programme",
              PAGE_META.partnerProgramme.description,
              "pt",
            ),
          ),
        },
      ],
    }),
  component: PtPartnerProgrammeRoute,
});

function PtPartnerProgrammeRoute() {
  return <PartnerProgrammePage locale="pt" />;
}
