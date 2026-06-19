import { createFileRoute } from "@tanstack/react-router";
import { HomepageContent } from "@/components/site/HomepageContent";
import { HomepageError } from "@/components/site/HomepageError";
import { LocaleProvider } from "@/i18n/context";
import heroPreload720 from "@/assets/hero-conversation-720.webp?url";
import heroPreload1080 from "@/assets/hero-conversation-1080.webp?url";
import heroPreload1600 from "@/assets/hero-conversation-1600.webp?url";

const CANONICAL = "https://kindnessinbusiness.co.uk/";
const ALT_PT = "https://kindnessinbusiness.co.uk/pt";
const OG_IMAGE = "https://kindnessinbusiness.co.uk/og-image.jpg";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    console.log(`[route:/] accessing homepage (en) at ${new Date().toISOString()}`);
  },
  head: () => {
    return {
      meta: [
        { title: "Kindness in Business Consulting — Promoting Kindness in Business" },
        {
          name: "description",
          content:
            "Executive consulting in London promoting kindness as a business capability — culture, communication, individual performance and customer experience.",
        },
        // Open Graph
        { property: "og:title", content: "Kindness in Business Consulting" },
        {
          property: "og:description",
          content: "Promoting Kindness in Business — Building a Culture of Respect and Understanding.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: CANONICAL },
        { property: "og:image", content: OG_IMAGE },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:site_name", content: "Kindness in Business Consulting" },
        { property: "og:locale", content: "en_GB" },
        { property: "og:locale:alternate", content: "pt_BR" },
        // Twitter
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Kindness in Business Consulting" },
        { name: "twitter:description", content: "Promoting Kindness in Business — Building a Culture of Respect and Understanding." },
        { name: "twitter:image", content: OG_IMAGE },
      ],
      links: [
        { rel: "canonical", href: CANONICAL },
        // hreflang signals to search engines that EN/PT versions exist and are
        // equivalent. x-default points at the EN one as the primary.
        { rel: "alternate", hrefLang: "en", href: CANONICAL },
        { rel: "alternate", hrefLang: "pt-BR", href: ALT_PT },
        { rel: "alternate", hrefLang: "x-default", href: CANONICAL },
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
            url: "https://kindnessinbusiness.co.uk",
            logo: "https://kindnessinbusiness.co.uk/kb-logo.png",
            image: "https://kindnessinbusiness.co.uk/og-image.jpg",
            address: {
              "@type": "PostalAddress",
              streetAddress: "152 Grosvenor Road, Pimlico",
              addressLocality: "London",
              postalCode: "SW1V 3JL",
              addressCountry: "GB",
            },
            areaServed: "Worldwide",
            description:
              "Executive consulting in London promoting kindness as a business capability for culture, communication and performance.",
          }),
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
