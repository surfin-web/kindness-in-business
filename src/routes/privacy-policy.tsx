import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF, ADDRESS_LINES } from "@/lib/analytics";
import { jsonLdScript, webPageJsonLd } from "@/lib/geo/schema";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 June 2026";

export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead({
      title: PAGE_META.privacy.title,
      description: PAGE_META.privacy.description,
      path: "/privacy-policy",
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ],
      extraScripts: [
        jsonLdScript(webPageJsonLd({ path: "/privacy-policy", name: PAGE_META.privacy.title })),
      ],
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalLayout
      eyebrow="Privacy"
      title="Privacy Policy"
      lastUpdated={LAST_UPDATED}
      intro={
        <>
          Kindness in Business Consulting (&ldquo;<strong>we</strong>&rdquo;, &ldquo;
          <strong>our</strong>&rdquo;, &ldquo;<strong>us</strong>&rdquo;) takes the privacy of the
          people who reach out to us seriously. This page explains, in plain English, what personal
          information we collect when you use this website, why we collect it, how long we keep it,
          and the rights you have over it under the UK&nbsp;GDPR and the Data Protection Act 2018.
        </>
      }
    >
      <h2>Who is the data controller</h2>
      <p>
        The data controller for personal information collected through this website is Kindness in
        Business Consulting, based at {ADDRESS_LINES.join(", ")}. For any question or request
        relating to your personal data, please write to us at <a href={EMAIL_HREF}>{EMAIL}</a> with
        the subject line &ldquo;Privacy request&rdquo;.
      </p>

      <h2>What we collect and why</h2>

      <h3>Information you give us through the contact form</h3>
      <p>
        When you complete the &ldquo;Get in touch&rdquo; form, we receive the name, email address
        and message you submit, together with the timestamp of submission. If you arrived on the
        site through a campaign link, we also receive the associated UTM parameters (campaign
        source, medium, name, content and term) so we can understand which conversations brought you
        to us. We use this information solely to reply to your enquiry and, where appropriate, to
        follow up on it. The lawful bases we rely on are your <strong>consent</strong> (you tick the
        consent box before submitting) and our <strong>legitimate interest</strong> in answering
        people who write to us.
      </p>

      <h3>Partner programme application</h3>
      <p>
        When you apply to the Kindness Partner Programme, we receive your name, email, phone,
        location, professional profile, audience description and any optional message you provide.
        We use this solely to review your application, respond to you and, if appropriate, discuss a
        suitable partner path. Lawful bases: <strong>consent</strong> (operational contact checkbox)
        and, where applicable, <strong>legitimate interest</strong> in managing partner enquiries.
        Optional marketing consent is separate and never pre-ticked.
      </p>

      <h3>Guided experiences and the Kindness Partner Assistant</h3>
      <p>
        The Kindness Conversation&trade; and Kindness Partner Assistant are structured, scripted
        experiences on this website — not live human chat and not generative automation at present.
        They may record path selections and short questions you type to help you reach the right
        next step.
        <strong>
          {" "}
          Do not share sensitive personal documents, financial credentials or identity documents in
          these interfaces.
        </strong>{" "}
        If you leave an email address in The Kindness Conversation, we use it only to follow up on
        your reflection request, subject to the consent you give at that point.
      </p>

      <h3>Information collected automatically</h3>
      <p>
        Our hosting provider keeps standard web-server access logs (IP address, user agent,
        requested URL, response code, timestamp) for a limited period in order to operate the site
        securely and diagnose incidents. These logs are not used for profiling or advertising, and
        we do not link them back to individuals.
      </p>

      <h3>Cookie and consent storage</h3>
      <p>
        We store your cookie preferences locally in your browser (<code>kib_consent_v2</code>) —
        including separate analytics and marketing choices — so we do not ask on every visit.
        Essential storage is required to remember this preference. Analytics and marketing
        measurement tools load only if you enable those categories. Details are in our{" "}
        <Link to="/cookie-policy">Cookie Policy</Link>.
      </p>

      <h3>Analytics</h3>
      <p>
        If you consent to analytics, we may prepare privacy-conscious measurement events (for
        example form submissions or path selections) through a data layer ready for tools such as
        Google Tag Manager. We do not send advertising profiles and we avoid placing email addresses
        or message content into analytics payloads. Without analytics consent, those events are not
        recorded.
      </p>

      <h3>Automated assistants and future machine-assisted responses</h3>
      <p>
        Our assistants use predefined decision paths and local classification — not autonomous
        machine decisions about you. If we introduce machine-assisted responses in future, they will
        operate under strict governance: no financial advice, no partner approval, no collection of
        unnecessary sensitive data, and human review for regulated topics. We will update this
        policy before any material change.
      </p>

      <h3>Communications by WhatsApp, phone or email</h3>
      <p>
        If you choose to reach us via WhatsApp, phone or email, the content of that communication
        and the contact handle you use will be processed by us to respond. The platforms themselves
        (Meta Platforms Ireland Ltd for WhatsApp, your telephone operator, your email provider) act
        as their own controllers for the metadata they capture; please consult their privacy notices
        for that detail.
      </p>

      <h2>Sharing with partners and processors</h2>
      <p>We do not sell your personal information. We share data only with:</p>
      <ul>
        <li>
          <strong>Service providers</strong> who help us operate the website and email inbox
          (hosting, SMTP/email delivery) under contract and only on our instructions.
        </li>
        <li>
          <strong>Approved partner paths</strong> — only after you choose to pursue a specific
          programme and we agree the next step with you; any regulated product or service remains
          subject to that partner&rsquo;s authorisation, eligibility and jurisdiction.
        </li>
      </ul>

      <h2>International transfers</h2>
      <p>
        Our primary operations are in the United Kingdom. Email and hosting providers may process
        data on infrastructure outside the UK/EEA. Where that occurs, we rely on appropriate
        safeguards such as Standard Contractual Clauses or adequacy regulations. You may request
        more detail by emailing <a href={EMAIL_HREF}>{EMAIL}</a>.
      </p>

      <h2>Who has access to your information</h2>
      <p>
        Personal information shared through the contact form is sent to the team inbox at{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a>. The transport relies on our email provider, who acts as a
        processor on our behalf. We do not sell, rent or share your information with third parties
        for marketing purposes, and we do not transfer it outside the UK / European Economic Area
        except to the extent that our email provider operates from infrastructure with adequate
        safeguards in place (Standard Contractual Clauses or an adequacy decision).
      </p>

      <h2>Third-party services loaded by this site</h2>
      <p>
        The site loads typography from <strong>Google Fonts</strong> (Google Ireland Ltd). When
        fonts are fetched, Google receives your IP address and basic request metadata.
        Google&rsquo;s use of that information is governed by its own privacy policy. No cookies are
        set on our domain as part of this request.
      </p>

      <h2>How long we keep your information</h2>
      <ul>
        <li>
          <strong>Contact form enquiries</strong> &mdash; up to 24 months from the most recent
          interaction, so we can follow up on conversations that take time to mature. You can ask us
          to delete yours earlier at any time.
        </li>
        <li>
          <strong>Cookie consent choice</strong> &mdash; stored locally in your browser until you
          clear it or change it.
        </li>
        <li>
          <strong>Web-server logs</strong> &mdash; rotated and purged within 30&nbsp;days by our
          hosting provider.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>Under the UK GDPR you have the right to ask us, free of charge, to:</p>
      <ul>
        <li>access the personal information we hold about you;</li>
        <li>have inaccurate information corrected;</li>
        <li>have your information erased (the &ldquo;right to be forgotten&rdquo;);</li>
        <li>restrict or object to certain processing;</li>
        <li>receive your data in a portable, machine-readable form;</li>
        <li>
          withdraw any consent you have given, at any time, without affecting the lawfulness of
          processing carried out before that withdrawal.
        </li>
      </ul>
      <p>
        To exercise any of these rights, please email <a href={EMAIL_HREF}>{EMAIL}</a>. We respond
        within one month. If you are not satisfied with our response, you also have the right to
        complain to the UK Information Commissioner&rsquo;s Office (
        <a href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">
          ico.org.uk
        </a>
        ).
      </p>

      <h2>How we protect your information</h2>
      <p>
        Information in transit between your browser and our server is encrypted with TLS. Access to
        the mailbox that receives enquiries is limited to members of the Consulting team and
        protected by strong authentication. We review our security practices periodically and apply
        security updates to the platform within their published service windows.
      </p>

      <h2>Children</h2>
      <p>
        This site is intended for business professionals and is not directed at children under 16.
        We do not knowingly collect personal information from children. If you believe we have,
        please contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The version you are reading is dated at the top
        of the page. Material changes will be highlighted on the homepage for a reasonable period
        before they take effect.
      </p>

      <h2>Contact</h2>
      <p>
        Kindness in Business Consulting
        <br />
        {ADDRESS_LINES.map((line, i) => (
          <span key={line}>
            {line}
            {i < ADDRESS_LINES.length - 1 ? <br /> : null}
          </span>
        ))}
        <br />
        <a href={EMAIL_HREF}>{EMAIL}</a>
      </p>
    </LegalLayout>
  );
}
