import { useEffect, useState } from "react";
import { Mail, MessageCircle, MapPin, Phone } from "lucide-react";
import {
  ADDRESS_LINES,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
  track,
} from "@/lib/analytics";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function ContactForm() {
  const [utm, setUtm] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    UTM_KEYS.forEach((k) => {
      const v = params.get(k);
      if (v) found[k] = v;
    });
    setUtm(found);
  }, []);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = Object.fromEntries(data.entries());
    track("lead_form_submit", payload);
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
                className="bg-background border border-border p-8 lg:p-10 space-y-5"
              >
                {UTM_KEYS.map((k) => (
                  <input key={k} type="hidden" name={k} value={utm[k] || ""} />
                ))}

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Name" name="firstName" />
                  <Field label="Last name" name="lastName" />
                </div>
                <Field label="Your email" name="email" type="email" required />
                <Field label="Message" name="message" required textarea />

                <label className="flex items-start gap-3 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[var(--color-navy-deep)]"
                  />
                  <span>
                    I consent to being contacted in line with the Privacy and Cookie policies. My
                    details will be handled with discretion.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!consent}
                  className="w-full bg-navy-deep px-6 py-4 text-sm text-ivory hover:bg-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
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
        <textarea id={id} name={name} required={required} rows={5} className={base} />
      ) : (
        <input id={id} name={name} type={type} required={required} className={base} />
      )}
    </div>
  );
}
