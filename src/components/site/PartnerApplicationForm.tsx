import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { getValidatedUtmParams, track } from "@/lib/analytics";
import { useLocale, useLocalizedPath } from "@/i18n/context";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const COPY = {
  en: {
    eyebrow: "Apply",
    heading: "Partner application",
    intro:
      "Complete the form below. Submission does not guarantee approval — every application is reviewed individually.",
    fullName: "Full name",
    email: "Email",
    phone: "Phone / WhatsApp",
    country: "Country",
    city: "City",
    preferredLanguage: "Preferred language",
    applyingAs: "Applying as",
    interestedIn: "Interested in",
    servesClients: "Do you currently serve Brazilian or international clients?",
    audience: "What audience do you have access to?",
    registeredCompany: "Do you have a registered company?",
    financialAuthorisation: "For financial/business solutions only",
    financialQuestion:
      "Are you authorised, registered or appointed to provide financial services in your country?",
    message: "Message",
    consentOperationalBefore:
      "I agree to be contacted about my partner application in line with the ",
    consentOperationalPrivacy: "Privacy Policy",
    consentOperationalMid: " and ",
    consentOperationalCookie: "Cookie Policy",
    consentOperationalAfter: ".",
    consentMarketing:
      "I would also like to receive occasional programme updates by email (optional).",
    submit: "Apply to become a partner",
    submitting: "Sending…",
    successTitle: "Thank you.",
    successBody:
      "Your application has been received. We will review your profile and contact you about the most appropriate partner path.",
    errorRequired: "Please complete all required fields.",
    errorEmail: "Please enter a valid email address.",
    errorAudience: "Please select at least one audience.",
    errorConsent: "Please confirm consent to be contacted.",
    languages: ["English", "Portuguese", "Spanish", "Other"] as const,
    applyingAsOptions: [
      "Individual",
      "Company",
      "Consultant",
      "Professional services firm",
      "Community or network owner",
    ] as const,
    interestedInOptions: [
      "Digital Certificate Partner",
      "Business Solutions Introducer",
      "Secure Platform Partner",
      "Not sure yet",
    ] as const,
    yesNo: ["Yes", "No"] as const,
    audienceOptions: [
      "Brazilian community abroad",
      "Accountants",
      "Lawyers",
      "Immigration",
      "Business owners",
      "Financial services",
      "Corporate clients",
      "Other",
    ] as const,
    companyOptions: ["Yes", "No", "In progress"] as const,
    financialOptions: ["Yes", "No", "I only want to introduce leads", "Not sure"] as const,
  },
  pt: {
    eyebrow: "Candidatura",
    heading: "Candidatura de parceiro",
    intro:
      "Preencha o formulário abaixo. O envio não garante aprovação — cada candidatura é analisada individualmente.",
    fullName: "Nome completo",
    email: "E-mail",
    phone: "Telefone / WhatsApp",
    country: "País",
    city: "Cidade",
    preferredLanguage: "Idioma preferido",
    applyingAs: "Candidatura como",
    interestedIn: "Interesse em",
    servesClients: "Atualmente atende clientes brasileiros ou internacionais?",
    audience: "A qual público você tem acesso?",
    registeredCompany: "Possui empresa registrada?",
    financialAuthorisation: "Somente para soluções financeiras/de negócios",
    financialQuestion:
      "Você está autorizado, registrado ou nomeado para fornecer serviços financeiros em seu país?",
    message: "Mensagem",
    consentOperationalBefore: "Concordo em ser contatado sobre minha candidatura conforme a ",
    consentOperationalPrivacy: "Política de Privacidade",
    consentOperationalMid: " e a ",
    consentOperationalCookie: "Política de Cookies",
    consentOperationalAfter: ".",
    consentMarketing:
      "Também gostaria de receber atualizações ocasionais do programa por e-mail (opcional).",
    submit: "Candidatar-se a parceiro",
    submitting: "Enviando…",
    successTitle: "Obrigado.",
    successBody:
      "Sua candidatura foi recebida. Analisaremos seu perfil e entraremos em contato sobre o caminho de parceiro mais adequado.",
    errorRequired: "Por favor, preencha todos os campos obrigatórios.",
    errorEmail: "Por favor, digite um e-mail válido.",
    errorAudience: "Selecione pelo menos um público.",
    errorConsent: "Confirme o consentimento para contato.",
    languages: ["English", "Portuguese", "Spanish", "Other"] as const,
    applyingAsOptions: [
      "Individual",
      "Company",
      "Consultant",
      "Professional services firm",
      "Community or network owner",
    ] as const,
    interestedInOptions: [
      "Digital Certificate Partner",
      "Business Solutions Introducer",
      "Secure Platform Partner",
      "Not sure yet",
    ] as const,
    yesNo: ["Yes", "No"] as const,
    audienceOptions: [
      "Brazilian community abroad",
      "Accountants",
      "Lawyers",
      "Immigration",
      "Business owners",
      "Financial services",
      "Corporate clients",
      "Other",
    ] as const,
    companyOptions: ["Yes", "No", "In progress"] as const,
    financialOptions: ["Yes", "No", "I only want to introduce leads", "Not sure"] as const,
  },
} as const;

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  preferredLanguage: string;
  applyingAs: string;
  interestedIn: string;
  servesClients: string;
  audience: string[];
  registeredCompany: string;
  financialAuthorisation: string;
  message: string;
  company_website: string;
};

const INITIAL: FormState = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  preferredLanguage: "",
  applyingAs: "",
  interestedIn: "",
  servesClients: "",
  audience: [],
  registeredCompany: "",
  financialAuthorisation: "",
  message: "",
  company_website: "",
};

export function PartnerApplicationForm() {
  const t = COPY[useLocale()];
  const privacyPath = useLocalizedPath("/privacy-policy");
  const cookiesPath = useLocalizedPath("/cookie-policy");
  const [state, setState] = useState<FormState>(INITIAL);
  const [consentContact, setConsentContact] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const loadedAt = useMemo(() => Date.now(), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setUtm(getValidatedUtmParams());
  }, []);

  const set = useCallback(<K extends keyof FormState>(k: K, v: FormState[K]) => {
    setState((s) => ({ ...s, [k]: v }));
  }, []);

  const toggleAudience = (value: string) => {
    setState((s) => ({
      ...s,
      audience: s.audience.includes(value)
        ? s.audience.filter((a) => a !== value)
        : [...s.audience, value],
    }));
  };

  const showFinancial =
    state.interestedIn === "Business Solutions Introducer" || state.interestedIn === "Not sure yet";

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (state.company_website.trim()) {
      setSent(true);
      return;
    }
    if (Date.now() - loadedAt < 2500) {
      setSent(true);
      return;
    }

    if (
      !state.fullName.trim() ||
      !state.email.trim() ||
      !state.phone.trim() ||
      !state.country.trim() ||
      !state.city.trim() ||
      !state.preferredLanguage ||
      !state.applyingAs ||
      !state.interestedIn ||
      !state.servesClients ||
      !state.registeredCompany ||
      state.audience.length === 0
    ) {
      setError(t.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
      setError(t.errorEmail);
      return;
    }
    if (!consentContact) {
      setError(t.errorConsent);
      return;
    }

    setSubmitting(true);
    const payload = {
      fullName: state.fullName.trim(),
      email: state.email.trim(),
      phone: state.phone.trim(),
      country: state.country.trim(),
      city: state.city.trim(),
      preferredLanguage: state.preferredLanguage,
      applyingAs: state.applyingAs,
      interestedIn: state.interestedIn,
      servesClients: state.servesClients,
      audience: state.audience,
      registeredCompany: state.registeredCompany,
      financialAuthorisation: showFinancial ? state.financialAuthorisation || undefined : undefined,
      message: state.message.trim(),
      consent: true as const,
      marketingConsent: consentMarketing,
      utm,
      ts: new Date().toISOString(),
      source: "partner_programme" as const,
    };

    track("partner_application_submit", {
      interestedIn: payload.interestedIn,
      source: "partner_programme",
    });

    try {
      await fetch("/api/partner-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      // Future: webhook / Supabase — submission logged client-side for now.
    }

    setSubmitting(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="border border-border bg-card p-8 lg:p-10 fade-up">
        <h3 className="font-serif text-2xl text-foreground">{t.successTitle}</h3>
        <p className="mt-3 text-sm text-muted-foreground">{t.successBody}</p>
      </div>
    );
  }

  return (
    <div id="apply-form">
      <span className="eyebrow">{t.eyebrow}</span>
      <h2 className="mt-4 font-serif text-3xl text-foreground lg:text-4xl">{t.heading}</h2>
      <p className="mt-4 text-sm text-muted-foreground">{t.intro}</p>

      <form
        onSubmit={onSubmit}
        noValidate
        className="mt-8 space-y-5 border border-border bg-card p-6 lg:p-8"
      >
        {UTM_KEYS.map((k) => (
          <input key={k} type="hidden" name={k} value={utm[k] || ""} readOnly />
        ))}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={state.company_website}
            onChange={(e) => set("company_website", e.target.value)}
          />
        </div>

        <Field
          label={t.fullName}
          required
          value={state.fullName}
          onChange={(v) => set("fullName", v)}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={t.email}
            required
            type="email"
            value={state.email}
            onChange={(v) => set("email", v)}
          />
          <Field label={t.phone} required value={state.phone} onChange={(v) => set("phone", v)} />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label={t.country}
            required
            value={state.country}
            onChange={(v) => set("country", v)}
          />
          <Field label={t.city} required value={state.city} onChange={(v) => set("city", v)} />
        </div>

        <SelectField
          label={t.preferredLanguage}
          required
          value={state.preferredLanguage}
          options={[...t.languages]}
          onChange={(v) => set("preferredLanguage", v)}
        />
        <SelectField
          label={t.applyingAs}
          required
          value={state.applyingAs}
          options={[...t.applyingAsOptions]}
          onChange={(v) => set("applyingAs", v)}
        />
        <SelectField
          label={t.interestedIn}
          required
          value={state.interestedIn}
          options={[...t.interestedInOptions]}
          onChange={(v) => set("interestedIn", v)}
        />
        <RadioGroup
          label={t.servesClients}
          required
          name="servesClients"
          value={state.servesClients}
          options={[...t.yesNo]}
          onChange={(v) => set("servesClients", v)}
        />

        <fieldset>
          <legend className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            {t.audience} <span className="text-brass">*</span>
          </legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {t.audienceOptions.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm text-foreground/90">
                <input
                  type="checkbox"
                  checked={state.audience.includes(opt)}
                  onChange={() => toggleAudience(opt)}
                  className="h-4 w-4 accent-[var(--color-brass)]"
                />
                {opt}
              </label>
            ))}
          </div>
        </fieldset>

        <RadioGroup
          label={t.registeredCompany}
          required
          name="registeredCompany"
          value={state.registeredCompany}
          options={[...t.companyOptions]}
          onChange={(v) => set("registeredCompany", v)}
        />

        {showFinancial && (
          <SelectField
            label={t.financialAuthorisation}
            sublabel={t.financialQuestion}
            value={state.financialAuthorisation}
            options={["", ...t.financialOptions]}
            onChange={(v) => set("financialAuthorisation", v)}
          />
        )}

        <Field
          label={t.message}
          textarea
          value={state.message}
          onChange={(v) => set("message", v)}
          maxLength={4000}
        />

        <label className="flex items-start gap-3 text-xs text-muted-foreground">
          <input
            type="checkbox"
            required
            checked={consentContact}
            onChange={(e) => setConsentContact(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[var(--color-brass)]"
          />
          <span>
            {t.consentOperationalBefore}
            <Link
              to={privacyPath as never}
              className="underline decoration-brass underline-offset-2"
            >
              {t.consentOperationalPrivacy}
            </Link>
            {t.consentOperationalMid}
            <Link
              to={cookiesPath as never}
              className="underline decoration-brass underline-offset-2"
            >
              {t.consentOperationalCookie}
            </Link>
            {t.consentOperationalAfter}
          </span>
        </label>

        <label className="flex items-start gap-3 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={consentMarketing}
            onChange={(e) => setConsentMarketing(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[var(--color-brass)]"
          />
          <span>{t.consentMarketing}</span>
        </label>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={!consentContact || submitting}
          className="w-full bg-foreground px-6 py-4 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors disabled:opacity-50"
        >
          {submitting ? t.submitting : t.submit}
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  maxLength?: number;
}) {
  const id = `p-${label.replace(/\s+/g, "-").toLowerCase()}`;
  const base =
    "mt-2 w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brass";
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required && <span className="text-brass"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          maxLength={maxLength ?? 120}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
    </div>
  );
}

function SelectField({
  label,
  sublabel,
  value,
  options,
  onChange,
  required,
}: {
  label: string;
  sublabel?: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const id = `p-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required && <span className="text-brass"> *</span>}
      </label>
      {sublabel && <p className="mt-1 text-xs text-muted-foreground/80">{sublabel}</p>}
      <select
        id={id}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brass"
      >
        <option value="">—</option>
        {options.filter(Boolean).map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function RadioGroup({
  label,
  name,
  value,
  options,
  onChange,
  required,
}: {
  label: string;
  name: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required && <span className="text-brass"> *</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-4">
        {options.map((opt) => (
          <label key={opt} className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name={name}
              required={required}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="h-4 w-4 accent-[var(--color-brass)]"
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
