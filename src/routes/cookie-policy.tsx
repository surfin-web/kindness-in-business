import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";
import { jsonLdScript, webPageJsonLd } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 June 2026";

export const Route = createFileRoute("/cookie-policy")({
  head: () =>
    pageHead({
      title: PAGE_META.cookies.title,
      description: PAGE_META.cookies.description,
      path: "/cookie-policy",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Cookie Policy", path: "/cookie-policy" },
      ],
      extraScripts: [
        jsonLdScript(webPageJsonLd({ path: "/cookie-policy", name: PAGE_META.cookies.title })),
      ],
    }),
  component: CookiePage,
});

function CookiePage() {
  return (
    <LegalLayout
      eyebrow="Cookies"
      title="Cookie Policy"
      lastUpdated={LAST_UPDATED}
      intro={
        <>
          We keep cookies and similar browser storage to the minimum needed to run the site
          responsibly. This page explains what we store, why, and how you can accept, reject or
          configure non-essential categories.
        </>
      }
    >
      <h2>What we mean by &ldquo;cookies&rdquo;</h2>
      <p>
        This policy covers HTTP cookies and similar technologies such as <em>localStorage</em>,
        which can store small preference values on your device.
      </p>

      <h2>Essential storage (always active)</h2>
      <ul>
        <li>
          <strong>
            <code>kib_consent_v2</code>
          </strong>{" "}
          (localStorage) — records your cookie choices (analytics and marketing on/off) so the
          banner does not reappear unnecessarily. Stored only in your browser; we do not read it
          server-side.
        </li>
      </ul>
      <p>
        Essential storage does not require consent because it is strictly necessary to remember your
        privacy preferences (PECR / UK GDPR).
      </p>

      <h2>Analytics (optional)</h2>
      <p>
        If you enable <strong>Analytics</strong> in the banner, we may record privacy-conscious
        events (for example which page paths or forms were used) through a data layer prepared for
        Google Tag Manager or Google Analytics 4. Third-party analytics scripts load only after you
        consent; when configured via environment variables, GTM or GA4 is injected at that point.
        Analytics cookies or equivalents are <strong>not</strong> set without this choice.
      </p>

      <h2>Marketing (optional)</h2>
      <p>
        If you enable <strong>Marketing</strong>, we may record attribution events (for example
        which conversation CTAs were used) to understand how enquiries start. We do not use
        advertising profiles or sell data. Marketing measurement runs only after this choice.
      </p>

      <h2>Third-party resources</h2>
      <ul>
        <li>
          <strong>Google Fonts</strong> — typography from <code>fonts.googleapis.com</code> and{" "}
          <code>fonts.gstatic.com</code>. Google receives IP address and request metadata. No
          analytics/marketing cookies are set on our domain by this request.
        </li>
        <li>
          <strong>WhatsApp (wa.me)</strong> — only loads if you click through; Meta operates that
          service under its own policy.
        </li>
      </ul>

      <h2>How to change your choice</h2>
      <ul>
        <li>
          Use <strong>Cookie preferences</strong> in the site footer to reopen the banner and
          configure categories.
        </li>
        <li>
          Choose <strong>Reject non-essential</strong> to disable analytics and marketing storage
          effects.
        </li>
        <li>Clear site data in your browser to reset all local preferences.</li>
      </ul>

      <h2>Changes</h2>
      <p>
        If we add new cookies or providers, we will update this page and prompt you to review your
        choice. See our <Link to="/privacy-policy">Privacy Policy</Link> for broader data handling.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: <a href={EMAIL_HREF}>{EMAIL}</a> — subject &ldquo;Cookie request&rdquo;.
      </p>
    </LegalLayout>
  );
}
