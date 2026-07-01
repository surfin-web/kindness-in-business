import {
  absoluteUrl,
  localizedCanonical,
  SITE_EMAIL,
  SITE_NAME,
  SITE_ORIGIN,
  SITE_PHONE,
  type BreadcrumbItem,
} from "@/lib/seo";
import { AREAS_SERVED, ENTITY_IDS, ORGANIZATION_BASE, PERSON_CLAUDIO } from "./entities";

export function jsonLdScript(data: unknown) {
  return { type: "application/ld+json" as const, children: JSON.stringify(data) };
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

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ENTITY_IDS.website,
    url: SITE_ORIGIN,
    name: "Kindness in Business",
    description:
      "London-based advisory and digital trust practice helping people, companies and partners operate with more clarity between Europe and Brazil.",
    publisher: { "@id": ENTITY_IDS.organization },
    inLanguage: ["en-GB", "pt-BR"],
  };
}

export function organizationJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION_BASE,
      {
        "@type": "ProfessionalService",
        "@id": `${ENTITY_IDS.organization}/professional-service`,
        name: "Kindness in Business",
        url: SITE_ORIGIN,
        provider: { "@id": ENTITY_IDS.organization },
        areaServed: AREAS_SERVED,
        serviceType: "Executive advisory and digital trust",
        description:
          "London-based advisory and digital trust for Europe-Brazil business trust, Brazilian digital certificates abroad and partner qualification.",
      },
    ],
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteJsonLd(),
      ORGANIZATION_BASE,
      {
        "@type": "ProfessionalService",
        name: "Kindness in Business Consulting",
        url: SITE_ORIGIN,
        provider: { "@id": ENTITY_IDS.organization },
        areaServed: AREAS_SERVED,
        serviceType: "Cross-border business trust between Europe and Brazil",
        description:
          "Executive advisory, Brazilian digital certificate support abroad and qualified partner introductions.",
      },
      serviceJsonLd({
        id: ENTITY_IDS.executiveAdvisory,
        name: "Executive Advisory",
        description:
          "Executive advisory for cross-border clarity — communication, cultural sensitivity and secure processes between Europe and Brazil.",
        path: "/advisory",
        serviceType: "Executive advisory",
        audience: "International professionals and companies",
      }),
    ],
  };
}

export function advisoryPageJsonLd(locale: "en" | "pt" = "en") {
  const path = "/advisory";
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        path,
        name: locale === "pt" ? "Assessoria executiva" : "Executive Advisory",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.executiveAdvisory,
        name: "Executive Advisory",
        description:
          "Executive advisory for cross-border clarity — communication, cultural sensitivity and secure processes between Europe and Brazil.",
        path,
        serviceType: "Executive advisory",
        audience: "International professionals and companies",
        locale,
      }),
      ORGANIZATION_BASE,
    ],
  };
}

export function securePlatformsPageJsonLd(faqs: FaqItem[], locale: "en" | "pt" = "en") {
  const path = "/secure-platforms";
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageJsonLd({
        path,
        name: locale === "pt" ? "Plataformas seguras" : "Secure Platforms",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.securePlatforms,
        name: "Secure Platforms",
        description:
          "Secure digital platform design and development for client portals, onboarding flows, document workflows and guided digital experiences.",
        path,
        serviceType: "Secure client portal development",
        audience: "Companies, consultants and partner networks",
        locale,
      }),
      faqPageJsonLd(path, faqs, locale),
    ],
  };
}

export function aboutPageJsonLd(locale: "en" | "pt" = "en") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${localizedCanonical("/about", locale)}#webpage`,
        url: localizedCanonical("/about", locale),
        name: "About Kindness in Business",
        isPartOf: { "@id": ENTITY_IDS.website },
        about: { "@id": ENTITY_IDS.organization },
        mainEntity: { "@id": ENTITY_IDS.organization },
        inLanguage: locale === "pt" ? "pt-BR" : "en-GB",
      },
      ORGANIZATION_BASE,
      PERSON_CLAUDIO,
    ],
  };
}

export function contactPageJsonLd(locale: "en" | "pt" = "en") {
  const url = localizedCanonical("/contact", locale);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${url}#webpage`,
        url,
        name: "Contact Kindness in Business",
        isPartOf: { "@id": ENTITY_IDS.website },
        inLanguage: locale === "pt" ? "pt-BR" : "en-GB",
      },
      {
        ...ORGANIZATION_BASE,
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          email: SITE_EMAIL,
          telephone: SITE_PHONE,
          areaServed: AREAS_SERVED,
          availableLanguage: ["English", "Portuguese"],
        },
      },
    ],
  };
}

export function webPageJsonLd({
  path,
  name,
  locale = "en",
}: {
  path: string;
  name: string;
  locale?: "en" | "pt";
}) {
  const url = localizedCanonical(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    isPartOf: { "@id": ENTITY_IDS.website },
    publisher: { "@id": ENTITY_IDS.organization },
    inLanguage: locale === "pt" ? "pt-BR" : "en-GB",
  };
}

type FaqItem = { question: string; answer: string };

export function faqPageJsonLd(path: string, faqs: FaqItem[], locale: "en" | "pt" = "en") {
  const url = localizedCanonical(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function serviceJsonLd({
  id,
  name,
  description,
  path,
  serviceType,
  audience,
  locale = "en",
}: {
  id: string;
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audience?: string;
  locale?: "en" | "pt";
}) {
  const url = localizedCanonical(path, locale);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": id,
    name,
    description,
    url,
    provider: { "@id": ENTITY_IDS.organization },
    serviceType,
    areaServed: AREAS_SERVED,
    ...(audience ? { audience: { "@type": "Audience", audienceType: audience } } : {}),
    availableLanguage: ["English", "Portuguese"],
    termsOfService: absoluteUrl("/terms-of-use"),
  };
}

export function digitalTrustPageJsonLd(faqs: FaqItem[], locale: "en" | "pt" = "en") {
  const path = "/digital-trust";
  return {
    "@context": "https://schema.org",
    "@graph": [
      serviceJsonLd({
        id: ENTITY_IDS.digitalTrust,
        name: "Kindness Digital Trust",
        description:
          "Brazilian digital certificate support for people and companies abroad who need Brazil-related digital identity, signatures or access.",
        path,
        serviceType: "Brazilian digital certificate support abroad",
        audience: "Individuals and companies operating between Europe and Brazil",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.brazilianCertsAbroad,
        name: "Brazilian Digital Certificates Abroad",
        description:
          "Support for e-CPF, e-CNPJ, renewals and Brazil-related digital signing needs outside Brazil.",
        path,
        serviceType: "Cross-border digital trust support",
        locale,
      }),
      faqPageJsonLd(path, faqs, locale),
    ],
  };
}

export function partnerProgrammePageJsonLd(faqs: FaqItem[], locale: "en" | "pt" = "en") {
  const path = "/partner-programme";
  return {
    "@context": "https://schema.org",
    "@graph": [
      serviceJsonLd({
        id: ENTITY_IDS.partnerProgramme,
        name: "Kindness Partner Programme",
        description:
          "Partner qualification programme for professionals introducing digital trust, Brazilian certificate support and selected business opportunities between Europe and Brazil.",
        path,
        serviceType: "Partner programme",
        audience: "Consultants, professional firms and business connectors",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.digitalCertificatePartner,
        name: "Digital Certificate Partner",
        description:
          "Introduce Brazilian digital certificate demand subject to partner qualification, process rules and approval.",
        path: `${path}/digital-certificate-partner`,
        serviceType: "Digital certificate partner path",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.businessSolutionsIntroducer,
        name: "Business Solutions Introducer",
        description:
          "Introduce selected business opportunities through approved channels — not financial advice or unregulated promotion.",
        path: `${path}/business-solutions-introducer`,
        serviceType: "Business solutions introducer path",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.securePlatformPartner,
        name: "Secure Platform Partner",
        description:
          "Refer secure platform opportunities including client portals, onboarding flows and document workflows.",
        path,
        serviceType: "Secure client portal development",
        locale,
      }),
      serviceJsonLd({
        id: ENTITY_IDS.partnerQualification,
        name: "Partner Qualification",
        description:
          "Structured review of partner profile, audience, documentation and compliance before any partner path begins.",
        path,
        serviceType: "Partner qualification",
        locale,
      }),
      faqPageJsonLd(path, faqs, locale),
    ],
  };
}

export function highIntentPageJsonLd({
  path,
  title,
  description,
  serviceId,
  serviceType,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  serviceId: string;
  serviceType: string;
  faqs?: FaqItem[];
}) {
  const graph: unknown[] = [
    webPageJsonLd({ path, name: title }),
    serviceJsonLd({
      id: serviceId,
      name: title,
      description,
      path,
      serviceType,
    }),
  ];
  if (faqs?.length) graph.push(faqPageJsonLd(path, faqs));
  return { "@context": "https://schema.org", "@graph": graph };
}
