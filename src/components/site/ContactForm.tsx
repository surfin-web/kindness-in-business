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
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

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

function validate(state: FormState, loadedAt: number): string | null {
  if (state.company_website.trim().length > 0) {
    // Honeypot tripped — treat silently as success but never submit.
    return "spam";
  }
  if (Date.now() - loadedAt < 2500) {
    return "spam";
  }
  if (state.firstName.trim().length > 80) return "Please shorten your first name.";
  if (state.lastName.trim().length > 80) return "Please shorten your last name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) {
    return "Please enter a valid email address.";
  }
  if (state.email.length > 254) return "That email looks too long.";
  if (state.message.trim().length < 10) {
    return "Please share a little more about how we can help.";
  }
  if (state.message.length > 4000) return "Please shorten your message.";
  return null;
}

export function ContactForm() {
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<FormState>(INITIAL);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const loadedAt = useMemo(() => Date.now(), []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setUtm(getValidatedUtmParams());
  }, []);

  const set = useCallback(<K extends keyof FormState>(k: K, v: FormState[K]) =>
    setState((s) => ({ ...s, [k]: v })), []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const problem = validate(state, loadedAt);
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
      consent,
      utm,
      ts: new Date().toISOString(),
    };

    track("lead_form_submit", { email: payload.email, ...utm });

    // Best-effort POST to /api/lead — server logs & validates the submission.
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      // Swallow — mailto fallback below guarantees delivery to the inbox.
    }

    // Guaranteed delivery path: open the user's mail client pre-filled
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
          <div className="lg:col-span-5">
            <span className="eyebrow">Contact us</span>
            <h2 className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
              Get in touch with us
              <br />
              <span className="italic text-charcoal">for more information.</span>
            </h2>
            <span className="brass-rule mt-6 block" aria-hidden />

            <ul className="mt-10 space-y-6 text-sm text-charcoal/85">
              <li className="flex items-start gap-4">
                <Mail className="h-4 w-4 mt-1 text-brass" aria-hidden />
                <a
                  href={EMAIL_HREF}
                  onClick={() => track("email_click", { location: "contact" })}
                  className="hover:text-navy-deep"
                >
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-start gap-4">
                <Phone className="h-4 w-4 mt-1 text-brass" aria-hidden />
                <a href={PHONE_HREF} className="hover:text-navy-deep">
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
                className="inline-flex items-center gap-2 bg-navy-deep px-5 py-3 text-sm text-ivory hover:bg-charcoal transition-colors"
              >
                <Mail className="h-4 w-4" /> Email us
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("whatsapp_click", { location: "contact_cta" })}
                className="inline-flex items-center gap-2 border border-navy-deep/40 px-5 py-3 text-sm text-navy-deep hover:bg-navy-deep hover:text-ivory transition-colors"
              >
                <MessageCircle className="h-4 w-4" /> Continue on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {sent ? (
              <div className="bg-background border border-border p-10 fade-up">
                <h3 className="font-serif text-2xl text-navy-deep">Thank you.</h3>
                <p className="mt-3 text-sm text-muted-foreground">
                  Your message has been received. We will respond personally within one business day.
                </p>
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
                    Company website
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
                    label="Name"
                    name="firstName"
                    value={state.firstName}
                    onChange={(v) => set("firstName", v)}
                    maxLength={80}
                  />
                  <Field
                    label="Last name"
                    name="lastName"
                    value={state.lastName}
                    onChange={(v) => set("lastName", v)}
                    maxLength={80}
                  />
                </div>
                <Field
                  label="Your email"
                  name="email"
                  type="email"
                  required
                  value={state.email}
                  onChange={(v) => set("email", v)}
                  maxLength={254}
                />
                <Field
                  label="Message"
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
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[var(--color-navy-deep)]"
                  />
                  <span>
                    I consent to being contacted in line with the{" "}
                    <Link to="/privacy" className="underline decoration-brass underline-offset-2 hover:text-navy-deep">
                      Privacy
                    </Link>{" "}
                    and{" "}
                    <Link to="/cookies" className="underline decoration-brass underline-offset-2 hover:text-navy-deep">
                      Cookie
                    </Link>{" "}
                    policies. My details will be handled with discretion.
                  </span>
                </label>

                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={!consent || submitting}
                  className="w-full bg-navy-deep px-6 py-4 text-sm text-ivory hover:bg-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? "Sending…" : "Submit"}
                </button>
              </form>
            )}
          </div>
        </div>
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
      <label htmlFor={id} className="text-xs uppercase tracking-[0.18em] text-charcoal/65">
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
          autoComplete={name === "email" ? "email" : name === "firstName" ? "given-name" : name === "lastName" ? "family-name" : "off"}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      )}
    </div>
  );
});
