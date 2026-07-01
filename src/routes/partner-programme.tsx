import { createFileRoute } from "@tanstack/react-router";
import { PartnerProgrammePage } from "@/components/site/PartnerProgrammePage";
import { partnerProgrammePageJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PARTNER_FAQ } from "@/lib/geo/content";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/partner-programme")({
  head: () =>
    pageHead({
      title: PAGE_META.partnerProgramme.title,
      description: PAGE_META.partnerProgramme.description,
      path: "/partner-programme",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Partner Programme", path: "/partner-programme" },
      ],
      extraScripts: [jsonLdScript(partnerProgrammePageJsonLd([...PARTNER_FAQ]))],
    }),
  component: PartnerProgrammeRoute,
});

function PartnerProgrammeRoute() {
  return <PartnerProgrammePage locale="en" />;
}
