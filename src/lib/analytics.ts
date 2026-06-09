import { hasMarketingConsent, onConsentChange } from "./consent";

export type AnalyticsEvent =
  | "lead_form_submit"
  | "whatsapp_click"
  | "email_click"
  | "guided_conversation_start"
  | "conversation_path_selected"
  | "guided_reflection_requested"
  | "conversation_lead_submitted"
  | "contact_cta_click";

const ESSENTIAL: AnalyticsEvent[] = [
  "lead_form_submit",
  "conversation_lead_submitted",
  "guided_reflection_requested",
];

// Buffer for events fired before consent is given
const eventBuffer: { event: AnalyticsEvent; payload: Record<string, unknown> }[] = [];

if (typeof window !== "undefined") {
  // Listen for consent changes to flush the buffer
  onConsentChange((consent) => {
    if (consent === "accepted") {
      while (eventBuffer.length > 0) {
        const item = eventBuffer.shift();
        if (item) track(item.event, item.payload);
      }
    }
  });
}

export function track(event: AnalyticsEvent, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  // Essential conversion events are always recorded; marketing/behavioural
  // events only fire after the user grants consent via the cookie banner.
  if (!ESSENTIAL.includes(event) && !hasMarketingConsent()) {
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.debug("[analytics buffered — no consent]", event, payload);
    }
    // Buffer the event instead of dropping it, so it can be flushed if they accept later in the same session
    eventBuffer.push({ event, payload });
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
