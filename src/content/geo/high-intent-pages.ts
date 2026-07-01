import { ENTITY_IDS } from "@/lib/geo/entities";
import {
  DEFINITIONS,
  DIGITAL_TRUST_ANSWER_FIRST,
  DIGITAL_TRUST_FAQ,
  PARTNER_ANSWER_FIRST,
  PARTNER_FAQ,
  SECURE_PLATFORMS_ANSWER_FIRST,
} from "@/lib/geo/content";

const WHO_HOW_WHY = {
  digitalTrust: {
    who: "Content is reviewed by Kindness in Business Consulting Ltd and reflects Cláudio Pelizari's cross-border advisory practice.",
    how: "Written from documented service scope, partner process rules and certificate support practice — not generated claims.",
    why: "To help people abroad understand Brazilian digital certificate paths without confusing them with UK or EU qualified trust services.",
  },
  partner: {
    who: "Kindness in Business Consulting Ltd defines partner paths, qualification steps and compliance limits.",
    how: "Based on approved partner onboarding, application review and documented regulatory disclaimers.",
    why: "To help professionals understand whether a partner path fits their audience before they apply or book a call.",
  },
  securePlatforms: {
    who: "Kindness in Business Consulting Ltd and approved technology partners scope secure platform referrals.",
    how: "Defined per project agreement — portals, onboarding and document flows are scoped individually.",
    why: "To clarify when a secure platform referral is appropriate versus a generic website or unmanaged automation.",
  },
  about: {
    who: "Kindness in Business Consulting Ltd — founded and led by Cláudio Pelizari, London.",
    how: "Public information drawn from the firm's stated advisory, digital trust and partner programme scope.",
    why: "To explain who stands behind Europe-Brazil business trust services and how the practice operates.",
  },
  contact: {
    who: "Enquiries are handled by the Kindness in Business team at kindness@kindnessinbusiness.co.uk.",
    how: "Messages are reviewed personally; no automated approval or financial advice through this channel.",
    why: "To give a clear, compliant route for advisory, digital trust and partner qualification conversations.",
  },
  advisory: {
    who: "Kindness in Business Consulting Ltd — advisory led by Cláudio Pelizari, London.",
    how: "Based on documented executive advisory scope, cross-border practice and stated service limits.",
    why: "To help leaders understand when executive advisory fits before booking a confidential conversation.",
  },
} as const;

export const HIGH_INTENT_PAGES = {
  "digital-trust/brazilian-digital-certificate-uk": {
    path: "/digital-trust/brazilian-digital-certificate-uk",
    title: "Brazilian Digital Certificate Support in the UK",
    description:
      "Support for Brazilians and Brazil-connected professionals in the UK who need e-CPF, e-CNPJ or Brazil-related digital signing guidance.",
    eyebrow: "Digital Trust · UK",
    intro:
      "If you live in the United Kingdom and need a Brazilian digital certificate for Brazil-related identity, signing or access, this page explains what support is available and what it is not.",
    answerFirst: DIGITAL_TRUST_ANSWER_FIRST,
    definition: { term: "Definition", text: DEFINITIONS.brazilianCert },
    parentLink: { path: "/digital-trust", label: "Digital Trust overview" },
    serviceId: ENTITY_IDS.brazilianCertsAbroad,
    serviceType: "Brazilian digital certificate support in the UK",
    faqs: DIGITAL_TRUST_FAQ.slice(0, 3),
    whoHowWhy: WHO_HOW_WHY.digitalTrust,
  },
  "digital-trust/e-cpf-abroad": {
    path: "/digital-trust/e-cpf-abroad",
    title: "e-CPF Abroad",
    description:
      "Understand e-CPF support for individuals outside Brazil who need Brazil-related personal digital identity and signing access.",
    eyebrow: "Digital Trust · e-CPF",
    intro:
      "e-CPF is the Brazilian personal digital certificate. Abroad, the right path depends on your situation, documents and validation requirements.",
    answerFirst: {
      ...DIGITAL_TRUST_ANSWER_FIRST,
      helps:
        "Personal e-CPF guidance, renewals and Brazil-related signing workflows for individuals abroad.",
    },
    definition: { term: "Definition", text: DEFINITIONS.brazilianCert },
    parentLink: { path: "/digital-trust", label: "Digital Trust overview" },
    serviceId: ENTITY_IDS.brazilianCertsAbroad,
    serviceType: "e-CPF support abroad",
    faqs: [DIGITAL_TRUST_FAQ[0], DIGITAL_TRUST_FAQ[1], DIGITAL_TRUST_FAQ[3]],
    whoHowWhy: WHO_HOW_WHY.digitalTrust,
  },
  "digital-trust/e-cnpj-abroad": {
    path: "/digital-trust/e-cnpj-abroad",
    title: "e-CNPJ Abroad",
    description:
      "e-CNPJ support for companies and representatives outside Brazil with Brazil-related corporate digital access needs.",
    eyebrow: "Digital Trust · e-CNPJ",
    intro:
      "Companies and legal representatives abroad may need e-CNPJ for Brazil-related corporate processes, signing and digital access.",
    answerFirst: {
      ...DIGITAL_TRUST_ANSWER_FIRST,
      helps:
        "Corporate e-CNPJ guidance, renewals and Brazil-related signing for companies and representatives abroad.",
    },
    definition: { term: "Definition", text: DEFINITIONS.brazilianCert },
    parentLink: { path: "/digital-trust", label: "Digital Trust overview" },
    serviceId: ENTITY_IDS.brazilianCertsAbroad,
    serviceType: "e-CNPJ support abroad",
    faqs: [DIGITAL_TRUST_FAQ[0], DIGITAL_TRUST_FAQ[2], DIGITAL_TRUST_FAQ[3]],
    whoHowWhy: WHO_HOW_WHY.digitalTrust,
  },
  "partner-programme/digital-certificate-partner": {
    path: "/partner-programme/digital-certificate-partner",
    title: "Digital Certificate Partner Programme",
    description:
      "Qualify to introduce Brazilian digital certificate demand for clients abroad — subject to partner rules and approval.",
    eyebrow: "Partner Programme",
    intro:
      "This path is for professionals who serve Brazilians abroad or Brazil-connected clients and want to introduce certificate demand responsibly.",
    answerFirst: {
      ...PARTNER_ANSWER_FIRST,
      helps:
        "Introduce Brazilian digital certificate demand subject to qualification, process rules and partner approval.",
    },
    definition: { term: "Definition", text: DEFINITIONS.partner },
    parentLink: { path: "/partner-programme", label: "Partner Programme overview" },
    serviceId: ENTITY_IDS.digitalCertificatePartner,
    serviceType: "Digital certificate partner programme",
    faqs: [PARTNER_FAQ[0], PARTNER_FAQ[2], PARTNER_FAQ[4]],
    whoHowWhy: WHO_HOW_WHY.partner,
    cta: { path: "/partner-programme#apply", label: "Apply to become a partner" },
  },
  "partner-programme/business-solutions-introducer": {
    path: "/partner-programme/business-solutions-introducer",
    title: "Business Solutions Introducer",
    description:
      "Understand the introducer path for qualified business connectors — no financial advice or unregulated promotion.",
    eyebrow: "Partner Programme",
    intro:
      "This path is for connectors with qualified networks who may introduce selected business opportunities through approved channels only.",
    answerFirst: {
      ...PARTNER_ANSWER_FIRST,
      not: "It is not financial advice, investment promotion, automatic approval or authorisation to sell regulated products without proper status.",
    },
    definition: { term: "Definition", text: DEFINITIONS.partner },
    parentLink: { path: "/partner-programme", label: "Partner Programme overview" },
    serviceId: ENTITY_IDS.businessSolutionsIntroducer,
    serviceType: "Business solutions introducer path",
    faqs: [PARTNER_FAQ[3], PARTNER_FAQ[4], PARTNER_FAQ[5]],
    whoHowWhy: WHO_HOW_WHY.partner,
    cta: { path: "/partner-programme#apply", label: "Apply to become a partner" },
  },
  "secure-platforms/client-portals-cross-border-business": {
    path: "/secure-platforms/client-portals-cross-border-business",
    title: "Secure Client Portals for Cross-Border Business",
    description:
      "Client portals, onboarding flows and document workflows for companies operating between Europe and Brazil.",
    eyebrow: "Secure Platforms",
    intro:
      "Cross-border businesses often need clearer client portals, onboarding and document flows — not generic websites or unmanaged automation.",
    answerFirst: SECURE_PLATFORMS_ANSWER_FIRST,
    definition: { term: "Definition", text: DEFINITIONS.digitalTrust },
    parentLink: { path: "/secure-platforms", label: "Secure Platforms overview" },
    serviceId: ENTITY_IDS.securePlatforms,
    serviceType: "Secure client portals for cross-border business",
    whoHowWhy: WHO_HOW_WHY.securePlatforms,
  },
} as const;

export { WHO_HOW_WHY, DIGITAL_TRUST_FAQ, PARTNER_FAQ, DEFINITIONS };

export const CERT_COMPARE_TABLE = {
  caption: "e-CPF vs e-CNPJ",
  columns: [
    { key: "type", label: "Certificate type" },
    { key: "best", label: "Best for" },
    { key: "uses", label: "Common use cases" },
    { key: "audience", label: "Typical audience" },
  ],
  rows: [
    {
      type: "e-CPF",
      best: "Individuals",
      uses: "Brazil-related personal access, signing and identity needs",
      audience: "Brazilians abroad, representatives, professionals",
    },
    {
      type: "e-CNPJ",
      best: "Companies",
      uses: "Brazil-related company access, signing and corporate processes",
      audience: "Business owners, legal representatives, accountants, corporate teams",
    },
  ],
} as const;

export const PARTNER_PATHS_TABLE = {
  caption: "Partner paths",
  columns: [
    { key: "path", label: "Path" },
    { key: "best", label: "Best for" },
    { key: "activity", label: "Main activity" },
    { key: "compliance", label: "Compliance note" },
  ],
  rows: [
    {
      path: "Digital Certificate Partner",
      best: "Professionals serving Brazilians abroad",
      activity: "Introduce Brazilian digital certificate demand",
      compliance: "Must follow certificate process and partner rules",
    },
    {
      path: "Business Solutions Introducer",
      best: "Business connectors with qualified networks",
      activity: "Introduce selected business opportunities",
      compliance: "No financial advice or regulated promotion without proper approval",
    },
    {
      path: "Secure Platform Partner",
      best: "Consultants and companies with digital transformation demand",
      activity: "Refer secure platform opportunities",
      compliance: "Scope defined by project and agreement",
    },
  ],
} as const;
