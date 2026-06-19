import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/site/HomepageContent";
import { HomepageError } from "@/components/site/HomepageError";
import { LocaleProvider } from "@/i18n/context";
import heroPreload720 from "@/assets/hero-conversation-720.webp?url";
import heroPreload1080 from "@/assets/hero-conversation-1080.webp?url";
import heroPreload1600 from "@/assets/hero-conversation-1600.webp?url";

const CANONICAL_EN = "https://kindnessinbusiness.co.uk/";
const CANONICAL_PT = "https://kindnessinbusiness.co.uk/pt";
const OG_IMAGE = "https://kindnessinbusiness.co.uk/og-image.jpg";

export const Route = createFileRoute("/pt")({
  beforeLoad: () => {
    console.log(`[route:/pt] accessing homepage (pt-BR) at ${new Date().toISOString()}`);
  },
  head: () => ({
    meta: [
      { title: "Kindness in Business Consulting — Promovendo Gentileza nos Negócios" },
      {
        name: "description",
        content:
          "Consultoria executiva em Londres promovendo a gentileza como capacidade de negócio — cultura, comunicação, desempenho individual e experiência do cliente.",
      },
      { property: "og:title", content: "Kindness in Business Consulting" },
      {
        property: "og:description",
        content:
          "Promovendo Gentileza nos Negócios — Construindo uma cultura de respeito e compreensão.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_PT },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:site_name", content: "Kindness in Business Consulting" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:locale:alternate", content: "en_GB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Kindness in Business Consulting" },
      { name: "twitter:description", content: "Promovendo Gentileza nos Negócios." },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: CANONICAL_PT },
      { rel: "alternate", hrefLang: "en", href: CANONICAL_EN },
      { rel: "alternate", hrefLang: "pt-BR", href: CANONICAL_PT },
      { rel: "alternate", hrefLang: "x-default", href: CANONICAL_EN },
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
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Kindness in Business Consulting",
          email: "kindness@kindnessinbusiness.co.uk",
          telephone: "+447454581866",
          url: "https://kindnessinbusiness.co.uk/pt",
          logo: "https://kindnessinbusiness.co.uk/kb-logo.png",
          image: "https://kindnessinbusiness.co.uk/og-image.jpg",
          inLanguage: "pt-BR",
          address: {
            "@type": "PostalAddress",
            streetAddress: "152 Grosvenor Road, Pimlico",
            addressLocality: "London",
            postalCode: "SW1V 3JL",
            addressCountry: "GB",
          },
          areaServed: "Worldwide",
          description:
            "Consultoria executiva em Londres promovendo a gentileza como capacidade de negócio — cultura, comunicação e desempenho.",
        }),
      },
    ],
  }),
  component: PtIndex,
  errorComponent: HomepageError,
});

function PtIndex() {
  return (
    <LocaleProvider locale="pt">
      <HomepageContent />
    </LocaleProvider>
  );
}
