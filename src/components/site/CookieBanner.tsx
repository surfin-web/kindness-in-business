import React, { useCallback, useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  acceptAllConsent,
  CONSENT_OPEN_EVENT,
  getConsentPreferences,
  openConsentPreferences,
  rejectNonEssentialConsent,
  setConsentPreferences,
} from "@/lib/consent";
import { loadAnalyticsScripts } from "@/lib/analytics";
import { useLocale, useLocalizedPath } from "@/i18n/context";

const COPY = {
  en: {
    region: "Cookie consent",
    title: "Your privacy choices",
    bodyBefore:
      "We use essential storage to run this site and remember your preferences. Analytics and marketing tools load only if you choose them. See our ",
    bodyLink: "Cookie Policy",
    bodyAfter: ".",
    accept: "Accept all",
    reject: "Reject non-essential",
    configure: "Configure",
    save: "Save preferences",
    analytics: "Analytics — understand how visitors use the site (no advertising profiles).",
    marketing: "Marketing — measure which conversations lead to enquiries.",
    essentialNote: "Essential storage is always active and cannot be disabled.",
  },
  pt: {
    region: "Consentimento de cookies",
    title: "Suas escolhas de privacidade",
    bodyBefore:
      "Usamos armazenamento essencial para operar o site e lembrar suas preferências. Ferramentas analíticas e de marketing só carregam se você escolher. Veja nossa ",
    bodyLink: "Política de Cookies",
    bodyAfter: ".",
    accept: "Aceitar tudo",
    reject: "Rejeitar não essenciais",
    configure: "Configurar",
    save: "Salvar preferências",
    analytics: "Analíticos — entender como visitantes usam o site (sem perfis publicitários).",
    marketing: "Marketing — medir quais conversas geram contacto.",
    essentialNote: "Armazenamento essencial está sempre ativo e não pode ser desativado.",
  },
} as const;

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const t = COPY[useLocale()];
  const cookiesPath = useLocalizedPath("/cookie-policy");

  useEffect(() => {
    const prefs = getConsentPreferences();
    if (prefs === null) {
      const tt = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(tt);
    }
    if (prefs.analytics) loadAnalyticsScripts();
  }, []);

  useEffect(() => {
    const open = () => {
      const prefs = getConsentPreferences();
      setAnalytics(prefs?.analytics ?? false);
      setMarketing(prefs?.marketing ?? false);
      setShowConfig(true);
      setVisible(true);
    };
    window.addEventListener(CONSENT_OPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, open);
  }, []);

  const finish = useCallback((prefs: { analytics: boolean; marketing: boolean }) => {
    setConsentPreferences({ ...prefs, updatedAt: new Date().toISOString() });
    if (prefs.analytics) loadAnalyticsScripts();
    setVisible(false);
    setShowConfig(false);
  }, []);

  const acceptAll = useCallback(() => {
    acceptAllConsent();
    loadAnalyticsScripts();
    setVisible(false);
    setShowConfig(false);
  }, []);

  const rejectAll = useCallback(() => {
    rejectNonEssentialConsent();
    setVisible(false);
    setShowConfig(false);
  }, []);

  const saveConfigured = useCallback(() => {
    finish({ analytics, marketing });
  }, [analytics, marketing, finish]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.region}
      className="fixed inset-x-4 bottom-20 lg:bottom-6 lg:right-6 lg:left-auto z-50 max-w-md bg-charcoal text-ivory border border-brass/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]"
    >
      <div className="p-6">
        <p className="font-serif text-lg text-ivory">{t.title}</p>
        <span className="brass-rule mt-2 mb-4 block" aria-hidden />
        <p className="text-sm text-ivory/75 leading-relaxed">
          {t.bodyBefore}
          <Link
            to={cookiesPath}
            className="underline decoration-brass underline-offset-2 hover:text-brass"
          >
            {t.bodyLink}
          </Link>
          {t.bodyAfter}
        </p>

        {showConfig && (
          <fieldset className="mt-5 space-y-3 border border-ivory/15 p-4">
            <legend className="sr-only">{t.configure}</legend>
            <p className="text-xs text-ivory/60">{t.essentialNote}</p>
            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 accent-brass"
              />
              <span>{t.analytics}</span>
            </label>
            <label className="flex items-start gap-3 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-1 accent-brass"
              />
              <span>{t.marketing}</span>
            </label>
          </fieldset>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {!showConfig ? (
            <>
              <button
                type="button"
                onClick={acceptAll}
                className="bg-ivory text-charcoal px-5 py-2.5 text-sm hover:bg-brass-soft transition-colors min-h-11"
              >
                {t.accept}
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="border border-ivory/40 px-5 py-2.5 text-sm text-ivory hover:border-brass hover:text-brass transition-colors min-h-11"
              >
                {t.reject}
              </button>
              <button
                type="button"
                onClick={() => setShowConfig(true)}
                className="border border-ivory/25 px-5 py-2.5 text-sm text-ivory/90 hover:border-brass transition-colors min-h-11"
              >
                {t.configure}
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={saveConfigured}
                className="bg-ivory text-charcoal px-5 py-2.5 text-sm hover:bg-brass-soft transition-colors min-h-11"
              >
                {t.save}
              </button>
              <button
                type="button"
                onClick={rejectAll}
                className="border border-ivory/40 px-5 py-2.5 text-sm text-ivory hover:border-brass transition-colors min-h-11"
              >
                {t.reject}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export { openConsentPreferences };
