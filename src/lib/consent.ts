// Cookie / marketing consent — UK GDPR / PECR aligned.
// v2 stores granular preferences in localStorage (minimal, local-only).

export type ConsentPreferences = {
  version: 2;
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

export type ConsentValue = "accepted" | "rejected" | null;

const KEY_V2 = "kib_consent_v2";
const KEY_V1 = "kib_consent_v1";
const EVENT = "kib:consent-change";

function readV1(): ConsentValue {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(KEY_V1);
  if (v === "accepted" || v === "rejected") return v;
  return null;
}

function migrateV1(): ConsentPreferences | null {
  const v1 = readV1();
  if (v1 === null) return null;
  const accepted = v1 === "accepted";
  return {
    version: 2,
    essential: true,
    analytics: accepted,
    marketing: accepted,
    updatedAt: new Date().toISOString(),
  };
}

export function getConsentPreferences(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  const raw = window.localStorage.getItem(KEY_V2);
  if (raw) {
    try {
      const parsed = JSON.parse(raw) as ConsentPreferences;
      if (parsed.version === 2 && typeof parsed.analytics === "boolean") return parsed;
    } catch {
      /* fall through */
    }
  }
  const migrated = migrateV1();
  if (migrated) {
    setConsentPreferences(migrated);
    return migrated;
  }
  return null;
}

export function setConsentPreferences(prefs: Omit<ConsentPreferences, "version" | "essential">) {
  if (typeof window === "undefined") return;
  const next: ConsentPreferences = {
    version: 2,
    essential: true,
    analytics: prefs.analytics,
    marketing: prefs.marketing,
    updatedAt: prefs.updatedAt ?? new Date().toISOString(),
  };
  window.localStorage.setItem(KEY_V2, JSON.stringify(next));
  window.localStorage.removeItem(KEY_V1);
  window.dispatchEvent(new CustomEvent(EVENT, { detail: next }));
}

export function acceptAllConsent() {
  setConsentPreferences({ analytics: true, marketing: true, updatedAt: new Date().toISOString() });
}

export function rejectNonEssentialConsent() {
  setConsentPreferences({
    analytics: false,
    marketing: false,
    updatedAt: new Date().toISOString(),
  });
}

export function hasAnalyticsConsent() {
  return getConsentPreferences()?.analytics === true;
}

export function hasMarketingConsent() {
  return getConsentPreferences()?.marketing === true;
}

/** @deprecated use getConsentPreferences */
export function getConsent(): ConsentValue {
  const p = getConsentPreferences();
  if (!p) return null;
  return p.analytics || p.marketing ? "accepted" : "rejected";
}

/** @deprecated use setConsentPreferences helpers */
export function setConsent(value: Exclude<ConsentValue, null>) {
  if (value === "accepted") acceptAllConsent();
  else rejectNonEssentialConsent();
}

export function onConsentChange(cb: (prefs: ConsentPreferences | null) => void) {
  if (typeof window === "undefined") return () => {};
  const handler = (e: Event) => {
    cb((e as CustomEvent<ConsentPreferences>).detail ?? getConsentPreferences());
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}

export const CONSENT_OPEN_EVENT = "kib:open-consent-preferences";

export function openConsentPreferences() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(CONSENT_OPEN_EVENT));
}
