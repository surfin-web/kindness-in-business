import React, { useEffect, useMemo, useState, useCallback } from "react";
import { Mail, MessageCircle, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  ADDRESS_LINES,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
  getValidatedUtmParams,
  track,
} from "@/lib/analytics";
import { useLocale, useLocalizedPath } from "@/i18n/context";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { WHO_HOW_WHY } from "@/content/geo/high-intent-pages";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const COPY = {
  en: {
    eyebrow: "Contact us",
    headingLine1: "Get in touch with us",
    headingLine2: "for more information.",
    emailUs: "Email us",
    whatsapp: "Continue on WhatsApp",
    fieldName: "Name",
    fieldLastName: "Last name",
    fieldEmail: "Your email",
    fieldMessage: "Message",
    honeypotLabel: "Company website",
    consentOperationalBefore:
      "I consent to Kindness in Business contacting me about this enquiry in line with the ",
    consentOperationalPrivacy: "Privacy Policy",
    consentOperationalAfter: ".",
    consentMarketing:
      "I would also like to receive occasional updates about partner paths and Kindness programmes (optional).",
    submitIdle: "Submit",
    submitSending: "Sending…",
    thankYouTitle: "Thank you.",
    thankYouBody:
      "Your message has been received. We will respond personally within one business day.",
    errorEmail: "Please enter a valid email address.",
    errorEmailLong: "That email looks too long.",
    errorMessageShort: "Please share a little more about how we can help.",
    errorMessageLong: "Please shorten your message.",
    errorNameLong: "Please shorten your first name.",
    errorLastNameLong: "Please shorten your last name.",
  },
  pt: {
    eyebrow: "Fale conosco",
    headingLine1: "Entre em contato conosco",
    headingLine2: "para mais informações.",
    emailUs: "Enviar e-mail",
    whatsapp: "Continuar pelo WhatsApp",
    fieldName: "Nome",
    fieldLastName: "Sobrenome",
    fieldEmail: "Seu e-mail",
    fieldMessage: "Mensagem",
    honeypotLabel: "Site da empresa",
    consentOperationalBefore:
      "Eu concordo que a Kindness in Business entre em contato sobre esta consulta conforme a ",
    consentOperationalPrivacy: "Política de Privacidade",
    consentOperationalAfter: ".",
    consentMarketing:
      "Também gostaria de receber atualizações ocasionais sobre caminhos de parceiros e programas Kindness (opcional).",
    submitIdle: "Enviar",
    submitSending: "Enviando…",
    thankYouTitle: "Obrigado.",
    thankYouBody: "Sua mensagem foi recebida. Responderemos pessoalmente em até um dia útil.",
    errorEmail: "Por favor, digite um e-mail válido.",
    errorEmailLong: "Esse e-mail parece longo demais.",
    errorMessageShort: "Por favor, conte um pouco mais sobre como podemos ajudar.",
    errorMessageLong: "Por favor, encurte sua mensagem.",
    errorNameLong: "Por favor, encurte seu nome.",
    errorLastNameLong: "Por favor, encurte seu sobrenome.",
  },
} as const;

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  // Honeypot: real users must leave this empty.
  company_website: string;
}

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  message: "",
  company_website: "",
};

type Errors = (typeof COPY)[keyof typeof COPY];

function validate(state: FormState, loadedAt: number, t: Errors): string | null {
  if (state.company_website.trim().length > 0) {
    // Honeypot tripped — treat silently as success but never submit.
    return "spam";
  }
  if (Date.now() - loadedAt < 2500) {
    return "spam";
  }
  if (state.firstName.trim().length > 80) return t.errorNameLong;
  if (state.lastName.trim().length > 80) return t.errorLastNameLong;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
    return t.errorEmail;
  }
  if (state.email.length > 254) return t.errorEmailLong;
  if (state.message.trim().length < 10) {
    return t.errorMessageShort;
  }
  if (state.message.length > 4000) return t.errorMessageLong;
  return null;
}

export function ContactForm({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [utm, setUtm] = useState<Record<string, string>>({});
  const HeadingTag = headingLevel;
  const [sent, setSent] = useState(false);
  const [consentContact, setConsentContact] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [state, setState] = useState<FormState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const loadedAt = useMemo(() => Date.now(), []);
  const locale = useLocale();
  const t = COPY[locale];
  const privacyPath = useLocalizedPath("/privacy-policy");

  useEffect(() => {
    if (typeof window === "undefined") return;
    setUtm(getValidatedUtmParams());
  }, []);

  const set = useCallback(
    <K extends keyof FormState>(k: K, v: FormState[K]) => setState((s) => ({ ...s, [k]: v })),
    [],
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const problem = validate(state, loadedAt, t);
    if (problem === "spam") {
      // Silent honeypot — appear successful, drop the payload.
      setSent(true);
      return;
    }
    if (problem) {
      setError(problem);
      return;
    }

    setSubmitting(true);
    const payload = {
      firstName: state.firstName.trim(),
      lastName: state.lastName.trim(),
      email: state.email.trim(),
      message: state.message.trim(),
      consent: true as const,
      marketingConsent: consentMarketing,
      utm,
      ts: new Date().toISOString(),
    };

    track("lead_form_submit", { source: "contact_form", ...utm });

    // Best-effort POST to /api/lead — server logs & validates the submission.
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      // Swallow — mailto fallback below still reaches the inbox if the API is down.
    }

    // Fallback path: open the user's mail client pre-filled
    // for kindness@kindnessinbusiness.co.uk so the message reaches the inbox
    // even if the server endpoint is unavailable.
    if (typeof window !== "undefined") {
      const subject = encodeURIComponent(
        `New enquiry from ${payload.firstName || payload.email}`.trim(),
      );
      const body = encodeURIComponent(
        `Name: ${payload.firstName} ${payload.lastName}\nEmail: ${payload.email}\n\n${payload.message}`,
      );
      // Open in a new tab so the success screen still renders.
      window.open(
        `mailto:${EMAIL}?subject=${subject}&body=${body}`,
        "_blank",
        "noopener,noreferrer",
      );
    }

    setSubmitting(false);
    setSent(true);
  };

  return (
    <section id="contact" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5 relative bg-glow-radial">
            <span className="eyebrow">{t.eyebrow}</span>
            <HeadingTag className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
              {t.headingLine1}
              <br />
              <span className="italic text-muted-foreground">{t.headingLine2}</span>
            </HeadingTag>
            <span className="brass-rule mt-6 block" aria-hidden />

            <ul className="mt-10 space-y-6 text-sm text-muted-foreground">
              <li className="flex items-start gap-4">
                <Mail className="h-4 w-4 mt-1 text-brass" aria-hidden />
                <a
                  href={EMAIL_HREF}
                  onClick={() => track("email_click", { location: "contact" })}
                  className="hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="h-4 w-4 mt-1 text-brass" aria-hidden />
                <a href={PHONE_HREF} className="hover:text-brass transition-colors">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <MapPin className="h-4 w-4 mt-1 text-brass" aria-hidden />
                <address className="not-italic leading-relaxed">
                  {ADDRESS_LINES.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </address>
              </li>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={EMAIL_HREF}
                onClick={() => track("email_click", { location: "contact_cta" })}
                className="inline-flex items-center gap-2 bg-foreground px-5 py-3 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
              >
                <Mail className="h-4 w-4" /> {t.emailUs}
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { location: "contact_cta" })}
                className="inline-flex items-center gap-2 border border-border px-5 py-3 text-sm text-foreground hover:border-brass hover:text-brass transition-colors min-h-11"
              >
                <MessageCircle className="h-4 w-4" /> {t.whatsapp}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-background border border-border p-10 fade-up">
                <h3 className="font-serif text-2xl text-foreground">{t.thankYouTitle}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{t.thankYouBody}</p>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                noValidate
                className="bg-background border border-border p-8 lg:p-10 space-y-5"
              >
                {UTM_KEYS.map((k) => (
                  <input key={k} type="hidden" name={k} value={utm[k] || ""} readOnly />
                ))}

                {/* Honeypot field — hidden from real users, catches bots. */}
                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    {t.honeypotLabel}
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={state.company_website}
                      onChange={(e) => set("company_website", e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label={t.fieldName}
                    name="firstName"
                    value={state.firstName}
                    onChange={(v) => set("firstName", v)}
                    maxLength={80}
                  />
                  <Field
                    label={t.fieldLastName}
                    name="lastName"
                    value={state.lastName}
                    onChange={(v) => set("lastName", v)}
                    maxLength={80}
                  />
                </div>
                <Field
                  label={t.fieldEmail}
                  name="email"
                  type="email"
                  required
                  value={state.email}
                  onChange={(v) => set("email", v)}
                  maxLength={254}
                />
                <Field
                  label={t.fieldMessage}
                  name="message"
                  required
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
                    className="mt-1 h-4 w-4 accent-brass"
                  />
                  <span>
                    {t.consentOperationalBefore}
                    <Link
                      to={privacyPath as never}
                      className="underline decoration-brass underline-offset-2 hover:text-foreground"
                    >
                      {t.consentOperationalPrivacy}
                    </Link>
                    {t.consentOperationalAfter}
                  </span>
                </label>

                <label className="flex items-start gap-3 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-brass"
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
                  className="w-full bg-foreground px-6 py-4 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed min-h-11"
                >
                  {submitting ? t.submitSending : t.submitIdle}
                </button>
              </form>
            )}
          </div>
        </div>
        {headingLevel === "h1" ? (
          <WhoHowWhySection content={WHO_HOW_WHY.contact} locale={locale} />
        ) : null}
      </div>
    </section>
  );
}

const Field = React.memo(function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  maxLength,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  maxLength?: number;
}) {
  const id = `f-${name}`;
  const base =
    "mt-2 w-full border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brass placeholder:text-muted-foreground";
  return (
    <div>
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {label}
        {required && <span className="text-brass"> *</span>}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={name}
          required={required}
          rows={5}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          value={value}
          maxLength={maxLength}
          autoComplete={
            name === "email"
              ? "email"
              : name === "firstName"
                ? "given-name"
                : name === "lastName"
                  ? "family-name"
                  : "off"
          }
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
    </div>
  );
});
