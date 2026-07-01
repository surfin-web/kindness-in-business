import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/site/HomepageContent";
import { HomepageError } from "@/components/site/HomepageError";
import { LocaleProvider } from "@/i18n/context";
import heroPreload720 from "@/assets/hero-conversation-720.webp?url";
import heroPreload1080 from "@/assets/hero-conversation-1080.webp?url";
import heroPreload1600 from "@/assets/hero-conversation-1600.webp?url";
import { PAGE_META, pageHead, professionalServiceJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/pt")({
  beforeLoad: () => {
    console.log(`[route:/pt] accessing homepage (pt-BR) at ${new Date().toISOString()}`);
  },
  head: () => {
    const base = pageHead({
      title: PAGE_META.home.title,
      description: PAGE_META.home.description,
      path: "/",
      locale: "pt",
      extraScripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            professionalServiceJsonLd("/", PAGE_META.home.description, "pt"),
          ),
        },
      ],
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
  component: PtHome,
  errorComponent: HomepageError,
});

function PtHome() {
  return (
    <LocaleProvider locale="pt">
      <HomepageContent />
    </LocaleProvider>
  );
}
