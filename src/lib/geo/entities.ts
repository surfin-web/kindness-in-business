import { SITE_ADDRESS_LINES, SITE_EMAIL, SITE_NAME, SITE_ORIGIN, SITE_PHONE } from "@/lib/seo";

/** Stable @id anchors for JSON-LD entity graph (absolute URL + fragment). */
export const ENTITY_IDS = {
  website: `${SITE_ORIGIN}/#website`,
  organization: `${SITE_ORIGIN}/#organization`,
  person: `${SITE_ORIGIN}/#claudio-pelizari`,
  partnerProgramme: `${SITE_ORIGIN}/#kindness-partner-programme`,
  digitalTrust: `${SITE_ORIGIN}/#kindness-digital-trust`,
  brazilianCertsAbroad: `${SITE_ORIGIN}/#brazilian-digital-certificates-abroad`,
  digitalCertificatePartner: `${SITE_ORIGIN}/#digital-certificate-partner`,
  businessSolutionsIntroducer: `${SITE_ORIGIN}/#business-solutions-introducer`,
  securePlatformPartner: `${SITE_ORIGIN}/#secure-platform-partner`,
  executiveAdvisory: `${SITE_ORIGIN}/#executive-advisory`,
  partnerQualification: `${SITE_ORIGIN}/#partner-qualification`,
  securePlatforms: `${SITE_ORIGIN}/secure-platforms#service`,
} as const;

export const OFFICIAL_SAME_AS = [
  "https://www.linkedin.com/in/cl%C3%A1udio-pelizari-2aa9b28b/",
  "https://www.youtube.com/@EtiquetaEmpresarial1",
  "https://www.leadershapeglobal.com/claudio-pelizari",
  "https://www.certificadodigitalglobal.com/",
] as const;

export const AREAS_SERVED = [
  { "@type": "City" as const, name: "London" },
  { "@type": "Country" as const, name: "United Kingdom" },
  { "@type": "Place" as const, name: "Europe" },
  { "@type": "Country" as const, name: "Brazil" },
];

export const ORGANIZATION_BASE = {
  "@type": "Organization" as const,
  "@id": ENTITY_IDS.organization,
  name: SITE_NAME,
  alternateName: "Kindness in Business",
  url: SITE_ORIGIN,
  email: SITE_EMAIL,
  telephone: SITE_PHONE,
  address: {
    "@type": "PostalAddress" as const,
    streetAddress: SITE_ADDRESS_LINES[0],
    addressLocality: "London",
    postalCode: SITE_ADDRESS_LINES[3],
    addressCountry: "GB",
  },
  sameAs: [...OFFICIAL_SAME_AS],
  areaServed: AREAS_SERVED,
  knowsAbout: [
    "Europe-Brazil business trust",
    "executive advisory",
    "Brazilian digital certificates abroad",
    "partner programme",
    "secure platforms",
    "digital onboarding",
  ],
};

export const PERSON_CLAUDIO = {
  "@type": "Person" as const,
  "@id": ENTITY_IDS.person,
  name: "Cláudio Pelizari",
  jobTitle: "Founder",
  worksFor: { "@id": ENTITY_IDS.organization },
  url: `${SITE_ORIGIN}/about`,
  sameAs: [
    "https://www.linkedin.com/in/cl%C3%A1udio-pelizari-2aa9b28b/",
    "https://www.leadershapeglobal.com/claudio-pelizari",
  ],
  knowsAbout: [
    "executive communication",
    "cross-border business",
    "cultural sensitivity",
    "leadership development",
    "Europe-Brazil business trust",
  ],
};
