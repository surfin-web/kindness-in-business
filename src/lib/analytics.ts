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
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CTA_LOCATIONS = new Set(["hero", "header", "sticky"]);

// Buffer for events fired before consent is given
const eventBuffer: { event: AnalyticsEvent; payload: Record<string, unknown> }[] = [];

// Reentrancy guard: while we're flushing, any track() calls go straight through
// (post-consent flow) instead of feeding back into the buffer mid-drain.
let isFlushing = false;

// Staging-only debug telemetry. Detect staging via the hostname so production
// stays silent. Lovable preview/staging URLs end with `.lovable.app`.
function isStaging() {
  if (import.meta.env.DEV) return true;
  if (typeof window === "undefined") return false;
  return /\.lovable\.app$/.test(window.location.hostname);
}

function debugBuffer(stage: string, detail: Record<string, unknown> = {}) {
  if (!isStaging()) return;
  // eslint-disable-next-line no-console
  console.debug("[analytics:buffer]", stage, {
    size: eventBuffer.length,
    isFlushing,
    ...detail,
  });
}

if (typeof window !== "undefined") {
  // Listen for consent changes to flush the buffer
  onConsentChange((consent) => {
    if (consent !== "accepted") return;
    if (isFlushing) {
      debugBuffer("flush:skipped-reentry");
      return;
    }
    isFlushing = true;
    debugBuffer("flush:start");
    try {
      // Snapshot then clear — guarantees the drain is bounded even if a
      // handler synchronously re-enters track().
      const events = eventBuffer.splice(0, eventBuffer.length);
      events.forEach((item) => track(item.event, item.payload));
      debugBuffer("flush:done", { drained: events.length });
    } finally {
      isFlushing = false;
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

export function getValidatedUtmParams(search = typeof window !== "undefined" ? window.location.search : "") {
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
export const ADDRESS_LINES = [
  "152 Grosvenor Road",
  "Pimlico",
  "London — England",
  "SW1V 3JL",
];
