import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";
import { jsonLdScript, webPageJsonLd } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 June 2026";

export const Route = createFileRoute("/terms-of-use")({
  head: () =>
    pageHead({
      title: PAGE_META.terms.title,
      description: PAGE_META.terms.description,
      path: "/terms-of-use",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Terms of Use", path: "/terms-of-use" },
      ],
      extraScripts: [
        jsonLdScript(webPageJsonLd({ path: "/terms-of-use", name: PAGE_META.terms.title })),
      ],
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Use"
      lastUpdated={LAST_UPDATED}
      intro={
        <>
          These terms govern your use of the Kindness in Business website, our guided assistant
          experience and any partner paths referenced on this site. By using the site, you agree to
          these terms.
        </>
      }
    >
      <h2>About this website</h2>
      <p>
        Kindness in Business Consulting Ltd (&ldquo;Kindness in Business&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) provides information about advisory services, digital trust support and
        partner programmes for international professionals and companies operating between Europe
        and Brazil.
      </p>

      <h2>No financial advice</h2>
      <p>
        Nothing on this website or in our guided assistant constitutes financial, investment, legal
        or tax advice. Kindness in Business does not provide financial advice through this website
        or assistant.
      </p>

      <h2>Partner paths and regulated services</h2>
      <p>
        Some partner paths may involve regulated products or services and are subject to
        eligibility, approval and jurisdiction-specific requirements. We do not promise automatic
        approval, financial returns or guaranteed outcomes.
      </p>

      <h2>Digital trust services</h2>
      <p>
        Digital certificate support focuses on Brazilian digital certificates and Brazil-related
        identity needs. It does not replace UK or EU qualified trust services unless expressly
        provided by an authorised and applicable provider.
      </p>

      <h2>Your responsibilities</h2>
      <p>
        You agree to provide accurate information when contacting us and to use this website in
        accordance with applicable law. You must not misuse the site, attempt unauthorised access,
        or use automated means to extract content without permission.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Content on this site, including text, design and The Kindness Conversation&trade;, is owned
        by or licensed to Kindness in Business unless otherwise stated. You may not reproduce it
        without prior written consent.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we exclude liability for indirect or consequential
        loss arising from use of this website. Nothing in these terms limits liability where it
        cannot be limited by law.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The date at the top of this page indicates when
        they were last revised.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href={EMAIL_HREF}>{EMAIL}</a>. See also our{" "}
        <Link to="/privacy-policy">Privacy Policy</Link> and{" "}
        <Link to="/cookie-policy">Cookie Policy</Link>.
      </p>
    </LegalLayout>
  );
}
