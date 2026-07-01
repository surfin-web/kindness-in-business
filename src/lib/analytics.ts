import {
  hasAnalyticsConsent,
  hasMarketingConsent,
  onConsentChange,
  type ConsentPreferences,
} from "./consent";

export type AnalyticsEvent =
  | "lead_form_submit"
  | "whatsapp_click"
  | "email_click"
  | "guided_conversation_start"
  | "conversation_path_selected"
  | "guided_reflection_requested"
  | "conversation_lead_submitted"
  | "contact_cta_click"
  | "partner_application_submit"
  | "partner_assistant_start"
  | "partner_assistant_path_selected"
  | "partner_assistant_meeting_click"
  | "partner_assistant_message";

const ANALYTICS_EVENTS: AnalyticsEvent[] = [
  "lead_form_submit",
  "partner_application_submit",
  "conversation_lead_submitted",
  "guided_reflection_requested",
];

const MARKETING_EVENTS: AnalyticsEvent[] = [
  "whatsapp_click",
  "email_click",
  "guided_conversation_start",
  "conversation_path_selected",
  "contact_cta_click",
  "partner_assistant_start",
  "partner_assistant_path_selected",
  "partner_assistant_meeting_click",
  "partner_assistant_message",
];

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CTA_LOCATIONS = new Set(["hero", "header", "sticky"]);

const PII_KEYS = new Set(["email", "phone", "message", "firstName", "lastName", "fullName"]);

const eventBuffer: { event: AnalyticsEvent; payload: Record<string, unknown> }[] = [];
let isFlushing = false;

function stripPii(payload: Record<string, unknown>) {
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(payload)) {
    if (PII_KEYS.has(k)) continue;
    clean[k] = v;
  }
  return clean;
}

function eventCategory(event: AnalyticsEvent): "analytics" | "marketing" | null {
  if (ANALYTICS_EVENTS.includes(event)) return "analytics";
  if (MARKETING_EVENTS.includes(event)) return "marketing";
  return null;
}

function hasConsentFor(event: AnalyticsEvent): boolean {
  const cat = eventCategory(event);
  if (cat === "analytics") return hasAnalyticsConsent();
  if (cat === "marketing") return hasMarketingConsent();
  return false;
}

function pushToDataLayer(event: AnalyticsEvent, payload: Record<string, unknown>) {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...stripPii(payload), ts: Date.now() });
  if (import.meta.env.DEV) {
    console.debug("[analytics]", event, stripPii(payload));
  }
}

function flushBuffer(prefs: ConsentPreferences) {
  if (isFlushing) return;
  isFlushing = true;
  try {
    const pending = eventBuffer.splice(0, eventBuffer.length);
    pending.forEach(({ event, payload }) => {
      const cat = eventCategory(event);
      if (cat === "analytics" && !prefs.analytics) return;
      if (cat === "marketing" && !prefs.marketing) return;
      pushToDataLayer(event, payload);
    });
  } finally {
    isFlushing = false;
  }
}

if (typeof window !== "undefined") {
  onConsentChange((prefs) => {
    if (!prefs) return;
    flushBuffer(prefs);
  });
}

/** Load third-party analytics scripts — call only after analytics consent. */
export { loadAnalyticsScripts, getGoogleSiteVerificationMeta } from "./third-party-scripts";

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  if (!hasConsentFor(event)) {
    eventBuffer.push({ event, payload });
    return;
  }

  pushToDataLayer(event, payload);
}

export function getValidatedUtmParams(
  search = typeof window !== "undefined" ? window.location.search : "",
) {
  const params = new URLSearchParams(search);
  const utm: Record<string, string> = {};

  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value && /^[a-zA-Z0-9 _./:+-]{1,120}$/.test(value)) {
      utm[key] = value;
    }
  });

  return utm;
}

export function trackContactCtaClick(location: string) {
  if (!CTA_LOCATIONS.has(location) || !hasMarketingConsent()) return false;
  track("contact_cta_click", { location, ...getValidatedUtmParams() });
  return true;
}

export const WHATSAPP_URL = "https://wa.me/447454581866";
export const PHONE_DISPLAY = "+44 0745 4581 866";
export const PHONE_HREF = "tel:+447454581866";
export const EMAIL = "kindness@kindnessinbusiness.co.uk";
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const ADDRESS_LINES = ["152 Grosvenor Road", "Pimlico", "London — England", "SW1V 3JL"];
