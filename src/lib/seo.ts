export const SITE_ORIGIN = "https://kindnessinbusiness.co.uk";
export const CANONICAL_ORIGIN = SITE_ORIGIN;
export const OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;
export const SITE_NAME = "Kindness in Business Consulting Ltd";
export const SITE_EMAIL = "kindness@kindnessinbusiness.co.uk";
export const SITE_PHONE = "+447454581866";
export const SITE_ADDRESS_LINES = [
  "152 Grosvenor Road",
  "Pimlico",
  "London — England",
  "SW1V 3JL",
] as const;

export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;

export const PAGE_META = {
  home: {
    title: "Kindness in Business | Business Trust Between Europe and Brazil",
    description:
      "London-based advisory and digital trust practice helping people, companies and partners operate with more clarity between Europe and Brazil.",
  },
  about: {
    title: "About Kindness in Business | London Advisory & Digital Trust",
    description:
      "Learn about Kindness in Business — a London-based advisory and digital trust practice connecting Europe and Brazil through responsible growth.",
  },
  advisory: {
    title: "Executive Advisory | Kindness in Business",
    description:
      "Executive advisory for cross-border clarity — communication, cultural sensitivity and secure processes between Europe and Brazil.",
  },
  securePlatforms: {
    title: "Secure Platforms | Kindness in Business",
    description:
      "Secure client portals, onboarding flows and document workflows for companies that need clearer digital operations between Europe and Brazil.",
  },
  digitalTrust: {
    title: "Brazilian Digital Certificates Abroad | Kindness Digital Trust",
    description:
      "Support for e-CPF, e-CNPJ and Brazil-related digital signing needs for individuals and companies operating abroad.",
  },
  partnerProgramme: {
    title: "Kindness Partner Programme | Digital Trust Between Europe and Brazil",
    description:
      "Become a Kindness Partner and introduce Brazilian digital certificates, secure platforms and selected business opportunities through responsible international channels.",
  },
  conversation: {
    title: "The Kindness Conversation | Kindness in Business",
    description:
      "A guided executive reflection on culture, communication and trust in international business — confidential and structured.",
  },
  contact: {
    title: "Contact Kindness in Business | London Advisory and Digital Trust",
    description:
      "Book a confidential conversation with Kindness in Business about advisory, digital trust, certificates, partnerships or secure platforms.",
  },
  privacy: {
    title: "Privacy Policy | Kindness in Business Consulting Ltd",
    description:
      "How Kindness in Business collects, uses and protects personal information — UK GDPR.",
  },
  cookies: {
    title: "Cookie Policy | Kindness in Business Consulting Ltd",
    description: "How Kindness in Business uses cookies and similar technologies on this website.",
  },
  terms: {
    title: "Terms of Use | Kindness in Business Consulting Ltd",
    description: "Terms governing use of the Kindness in Business website and partner paths.",
  },
} as const;

export type BreadcrumbItem = { name: string; path: string };

export function absoluteUrl(path: string) {
  if (path.startsWith("http")) return path;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function localizedCanonical(path: string, locale: "en" | "pt") {
  if (locale === "pt") {
    if (path === "/") return `${SITE_ORIGIN}/pt`;
    return `${SITE_ORIGIN}/pt${path}`;
  }
  return absoluteUrl(path);
}

export function buildOgMeta({
  title,
  description,
  path,
  locale = "en",
}: {
  title: string;
  description: string;
  path: string;
  locale?: "en" | "pt";
}) {
  const url = localizedCanonical(path, locale);
  return [
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:url", content: url },
    { property: "og:image", content: OG_IMAGE },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:site_name", content: "Kindness in Business" },
    { property: "og:locale", content: locale === "pt" ? "pt_BR" : "en_GB" },
    {
      property: "og:locale:alternate",
      content: locale === "pt" ? "en_GB" : "pt_BR",
    },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: OG_IMAGE },
  ];
}

export function buildHreflangLinks(path: string) {
  const enPath = path === "/" ? "/" : path;
  const ptPath = path === "/" ? "/pt" : `/pt${path}`;
  return [
    { rel: "alternate", hrefLang: "en", href: absoluteUrl(enPath) },
    { rel: "alternate", hrefLang: "pt-BR", href: absoluteUrl(ptPath) },
    { rel: "alternate", hrefLang: "x-default", href: absoluteUrl(enPath) },
  ];
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: "Kindness in Business",
    url: SITE_ORIGIN,
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS_LINES[0],
      addressLocality: "London",
      postalCode: SITE_ADDRESS_LINES[3],
      addressCountry: "GB",
    },
    sameAs: [
      "https://www.linkedin.com/in/cl%C3%A1udio-pelizari-2aa9b28b/",
      "https://www.youtube.com/@EtiquetaEmpresarial1",
      "https://www.leadershapeglobal.com/claudio-pelizari",
      "https://www.certificadodigitalglobal.com/",
    ],
    areaServed: [
      { "@type": "City", name: "London" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Place", name: "Europe" },
      { "@type": "Country", name: "Brazil" },
    ],
    knowsAbout: [
      "Europe-Brazil business trust",
      "executive advisory",
      "Brazilian digital certificates abroad",
      "partner programme",
      "secure platforms",
    ],
  };
}

export function professionalServiceJsonLd(
  path: string,
  description: string,
  locale: "en" | "pt" = "en",
) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Kindness in Business",
    url: localizedCanonical(path, locale),
    provider: { "@id": ORGANIZATION_ID },
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    image: OG_IMAGE,
    description,
    areaServed: [
      { "@type": "City", name: "London" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Place", name: "Europe" },
      { "@type": "Country", name: "Brazil" },
    ],
    ...(locale === "pt" ? { inLanguage: "pt-BR" } : {}),
  };
}

export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function pageHead({
  title,
  description,
  path,
  locale = "en",
  breadcrumbs,
  extraScripts,
}: {
  title: string;
  description: string;
  path: string;
  locale?: "en" | "pt";
  breadcrumbs?: BreadcrumbItem[];
  extraScripts?: { type: string; children: string }[];
}) {
  const canonical = localizedCanonical(path, locale);
  const scripts = [
    { type: "application/ld+json", children: JSON.stringify(organizationJsonLd()) },
    ...(breadcrumbs
      ? [{ type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd(breadcrumbs)) }]
      : []),
    ...(extraScripts ?? []),
  ];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      ...buildOgMeta({ title, description, path, locale }),
    ],
    links: [{ rel: "canonical", href: canonical }, ...buildHreflangLinks(path)],
    scripts,
  };
}

/** Public URLs included in sitemap.xml (English canonical paths). */
export const SITEMAP_PATHS = [
  "/",
  "/about",
  "/advisory",
  "/digital-trust",
  "/digital-trust/brazilian-digital-certificate-uk",
  "/digital-trust/e-cpf-abroad",
  "/digital-trust/e-cnpj-abroad",
  "/partner-programme",
  "/partner-programme/digital-certificate-partner",
  "/partner-programme/business-solutions-introducer",
  "/secure-platforms",
  "/secure-platforms/client-portals-cross-border-business",
  "/the-kindness-conversation",
  "/contact",
  "/privacy-policy",
  "/cookie-policy",
  "/terms-of-use",
] as const;

export const SITEMAP_PT_PATHS = SITEMAP_PATHS.map((p) => (p === "/" ? "/pt" : `/pt${p}`));
