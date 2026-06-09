import { hasMarketingConsent } from "./consent";

export type AnalyticsEvent =
  | "lead_form_submit"
  | "whatsapp_click"
  | "email_click"
  | "ai_chat_start"
  | "ai_path_selected"
  | "ai_lead_submitted"
  | "contact_cta_click";

const ESSENTIAL: AnalyticsEvent[] = ["lead_form_submit", "ai_lead_submitted"];

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Essential conversion events are always recorded; marketing/behavioural
  // events only fire after the user grants consent via the cookie banner.
  if (!ESSENTIAL.includes(event) && !hasMarketingConsent()) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug("[analytics blocked — no consent]", event, payload);
    }
    return;
  }

  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...payload, ts: Date.now() });
  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug("[analytics]", event, payload);
  }
}

export const WHATSAPP_URL = "https://wa.me/447454581866";
export const PHONE_DISPLAY = "+44 0745 4581 866";
export const PHONE_HREF = "tel:+447454581866";
export const EMAIL = "kindness@kindnessinbusiness.co.uk";
export const EMAIL_HREF = `mailto:${EMAIL}`;
export const ADDRESS_LINES = [
  "152 Grosvenor Road",
  "Pimlico",
  "London — England",
  "SW1V 3JL",
];
