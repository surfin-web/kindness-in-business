import { createFileRoute } from "@tanstack/react-router";
import { SecurePlatformsPage } from "@/components/site/SecurePlatformsPage";
import { jsonLdScript, securePlatformsPageJsonLd } from "@/lib/geo/schema";
import { SECURE_PLATFORMS_FAQ } from "@/lib/geo/content";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/secure-platforms")({
  head: () =>
    pageHead({
      title: PAGE_META.securePlatforms.title,
      description: PAGE_META.securePlatforms.description,
      path: "/secure-platforms",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Secure Platforms", path: "/secure-platforms" },
      ],
      extraScripts: [jsonLdScript(securePlatformsPageJsonLd([...SECURE_PLATFORMS_FAQ]))],
    }),
  component: SecurePlatformsRoute,
});

function SecurePlatformsRoute() {
  return <SecurePlatformsPage locale="en" />;
}
