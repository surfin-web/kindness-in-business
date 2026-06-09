// Consent storage utilities for cookie / marketing compliance.
// Persists the user's choice in localStorage and exposes a tiny event
// system so other components (analytics, marketing pixels) can react.

export type ConsentValue = "accepted" | "rejected" | null;

const KEY = "kib_consent_v1";
const EVENT = "kib:consent-change";

export function getConsent(): ConsentValue {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(KEY);
  if (v === "accepted" || v === "rejected") return v;
  return null;
}

export function setConsent(value: Exclude<ConsentValue, null>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, value);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}

export function onConsentChange(cb: (v: ConsentValue) => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => cb((e as CustomEvent<ConsentValue>).detail ?? null);
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

export function hasMarketingConsent() {
  return getConsent() === "accepted";
}
