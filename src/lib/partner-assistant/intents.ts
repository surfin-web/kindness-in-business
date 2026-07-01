export const PARTNER_INTENTS = [
  "digital_certificate_partner",
  "business_solutions_introducer",
  "secure_platform_partner",
  "book_meeting",
  "general_about",
  "contact",
  "privacy",
  "unknown",
] as const;

export type PartnerIntent = (typeof PARTNER_INTENTS)[number];

export type PathKey = "certificates" | "business" | "platforms" | "unsure";

export const PATH_TO_INTENT: Record<PathKey, PartnerIntent> = {
  certificates: "digital_certificate_partner",
  business: "business_solutions_introducer",
  platforms: "secure_platform_partner",
  unsure: "unknown",
};

export const INTENT_TO_PATH: Partial<Record<PartnerIntent, PathKey>> = {
  digital_certificate_partner: "certificates",
  business_solutions_introducer: "business",
  secure_platform_partner: "platforms",
};
