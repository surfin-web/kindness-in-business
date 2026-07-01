import { createFileRoute } from "@tanstack/react-router";
import { SecurePlatformsPage } from "@/components/site/SecurePlatformsPage";
import { jsonLdScript, securePlatformsPageJsonLd } from "@/lib/geo/schema";
import { SECURE_PLATFORMS_FAQ, SECURE_PLATFORMS_FAQ_PT } from "@/lib/geo/content";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/pt/secure-platforms")({
  head: () =>
    pageHead({
      title: PAGE_META.securePlatforms.title,
      description: PAGE_META.securePlatforms.description,
      path: "/secure-platforms",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Plataformas seguras", path: "/pt/secure-platforms" },
      ],
      extraScripts: [jsonLdScript(securePlatformsPageJsonLd([...SECURE_PLATFORMS_FAQ_PT], "pt"))],
    }),
  component: SecurePlatformsRoute,
});

function SecurePlatformsRoute() {
  return <SecurePlatformsPage locale="pt" />;
}
