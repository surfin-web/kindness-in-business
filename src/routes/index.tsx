import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/site/HomepageContent";
import { HomepageError } from "@/components/site/HomepageError";
import { LocaleProvider } from "@/i18n/context";
import heroPreload720 from "@/assets/hero-conversation-720.webp?url";
import heroPreload1080 from "@/assets/hero-conversation-1080.webp?url";
import heroPreload1600 from "@/assets/hero-conversation-1600.webp?url";
import { homeJsonLd, jsonLdScript } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    console.log(`[route:/] accessing homepage (en) at ${new Date().toISOString()}`);
  },
  head: () => {
    const base = pageHead({
      title: PAGE_META.home.title,
      description: PAGE_META.home.description,
      path: "/",
      extraScripts: [jsonLdScript(homeJsonLd())],
    });

    return {
      ...base,
      links: [
        ...(base.links ?? []),
        {
          rel: "preload",
          as: "image",
          href: heroPreload1080,
          imageSrcSet: `${heroPreload720} 720w, ${heroPreload1080} 1080w, ${heroPreload1600} 1600w`,
          imageSizes: "(min-width: 1024px) 42vw, 100vw",
          type: "image/webp",
          fetchpriority: "high",
        },
      ],
    };
  },
  component: Index,
  errorComponent: HomepageError,
});

function Index() {
  return (
    <LocaleProvider locale="en">
      <HomepageContent />
    </LocaleProvider>
  );
}
