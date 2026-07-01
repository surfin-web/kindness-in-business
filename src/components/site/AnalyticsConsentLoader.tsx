import { useEffect } from "react";
import { loadAnalyticsScripts } from "@/lib/analytics";
import { getConsentPreferences, onConsentChange } from "@/lib/consent";

/** Bootstraps GTM/GA4 when analytics consent is already granted or newly accepted. */
export function AnalyticsConsentLoader() {
  useEffect(() => {
    if (getConsentPreferences()?.analytics) loadAnalyticsScripts();
    return onConsentChange((prefs) => {
      if (prefs?.analytics) loadAnalyticsScripts();
    });
  }, []);
  return null;
}
