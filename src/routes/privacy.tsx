import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF, ADDRESS_LINES } from "@/lib/analytics";

const LAST_UPDATED = "19 June 2026";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Kindness in Business Consulting" },
      {
        name: "description",
        content:
          "How Kindness in Business Consulting collects, uses, and protects the personal information you share with us — GDPR / UK GDPR.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Privacy Policy — Kindness in Business Consulting" },
      {
        property: "og:description",
        content:
          "How we collect, use, and protect the personal information you share with us.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://kindnessinbusiness.co.uk/privacy" },
      { property: "og:image", content: "https://kindnessinbusiness.co.uk/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://kindnessinbusiness.co.uk/privacy" },
      { rel: "alternate", hrefLang: "en", href: "https://kindnessinbusiness.co.uk/privacy" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://kindnessinbusiness.co.uk/pt/privacy" },
      { rel: "alternate", hrefLang: "x-default", href: "https://kindnessinbusiness.co.uk/privacy" },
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
          <strong>our</strong>&rdquo;, &ldquo;<strong>us</strong>&rdquo;) takes the privacy of
          the people who reach out to us seriously. This page explains, in plain English,
          what personal information we collect when you use this website, why we collect it,
          how long we keep it, and the rights you have over it under the UK&nbsp;GDPR and the
          Data Protection Act 2018.
        </>
      }
    >
      <h2>Who is the data controller</h2>
      <p>
        The data controller for personal information collected through this website is
        Kindness in Business Consulting, based at {ADDRESS_LINES.join(", ")}. For any
        question or request relating to your personal data, please write to us at{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a> with the subject line &ldquo;Privacy request&rdquo;.
      </p>

      <h2>What we collect and why</h2>

      <h3>Information you give us through the contact form</h3>
      <p>
        When you complete the &ldquo;Get in touch&rdquo; form, we receive the name, email
        address and message you submit, together with the timestamp of submission. If you
        arrived on the site through a campaign link, we also receive the associated UTM
        parameters (campaign source, medium, name, content and term) so we can understand
        which conversations brought you to us. We use this information solely to reply to
        your enquiry and, where appropriate, to follow up on it. The lawful bases we rely on
        are your <strong>consent</strong> (you tick the consent box before submitting) and
        our <strong>legitimate interest</strong> in answering people who write to us.
      </p>

      <h3>Information collected automatically</h3>
      <p>
        Our hosting provider keeps standard web-server access logs (IP address, user agent,
        requested URL, response code, timestamp) for a limited period in order to operate
        the site securely and diagnose incidents. These logs are not used for profiling or
        advertising, and we do not link them back to individuals.
      </p>

      <h3>Cookie-style storage</h3>
      <p>
        This site does not currently set advertising or analytics cookies. We store a single
        entry in your browser&rsquo;s local storage (<code>kib_consent_v1</code>) to remember
        the choice you make in the cookie banner so we don&rsquo;t ask you again on every
        visit. Full details are in our <Link to="/cookies">Cookie Policy</Link>.
      </p>

      <h3>Communications by WhatsApp, phone or email</h3>
      <p>
        If you choose to reach us via WhatsApp, phone or email, the content of that
        communication and the contact handle you use will be processed by us to respond. The
        platforms themselves (Meta Platforms Ireland Ltd for WhatsApp, your telephone
        operator, your email provider) act as their own controllers for the metadata they
        capture; please consult their privacy notices for that detail.
      </p>

      <h2>Who has access to your information</h2>
      <p>
        Personal information shared through the contact form is sent to the team inbox at{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a>. The transport relies on our email provider, who
        acts as a processor on our behalf. We do not sell, rent or share your information
        with third parties for marketing purposes, and we do not transfer it outside the UK
        / European Economic Area except to the extent that our email provider operates from
        infrastructure with adequate safeguards in place (Standard Contractual Clauses or
        an adequacy decision).
      </p>

      <h2>Third-party services loaded by this site</h2>
      <p>
        The site loads typography from <strong>Google Fonts</strong> (Google Ireland Ltd).
        When fonts are fetched, Google receives your IP address and basic request metadata.
        Google&rsquo;s use of that information is governed by its own privacy policy. No
        cookies are set on our domain as part of this request.
      </p>

      <h2>How long we keep your information</h2>
      <ul>
        <li>
          <strong>Contact form enquiries</strong> &mdash; up to 24 months from the most
          recent interaction, so we can follow up on conversations that take time to mature.
          You can ask us to delete yours earlier at any time.
        </li>
        <li>
          <strong>Cookie consent choice</strong> &mdash; stored locally in your browser
          until you clear it or change it.
        </li>
        <li>
          <strong>Web-server logs</strong> &mdash; rotated and purged within 30&nbsp;days by
          our hosting provider.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>
        Under the UK GDPR you have the right to ask us, free of charge, to:
      </p>
      <ul>
        <li>access the personal information we hold about you;</li>
        <li>have inaccurate information corrected;</li>
        <li>have your information erased (the &ldquo;right to be forgotten&rdquo;);</li>
        <li>restrict or object to certain processing;</li>
        <li>receive your data in a portable, machine-readable form;</li>
        <li>withdraw any consent you have given, at any time, without affecting the
          lawfulness of processing carried out before that withdrawal.</li>
      </ul>
      <p>
        To exercise any of these rights, please email <a href={EMAIL_HREF}>{EMAIL}</a>. We
        respond within one month. If you are not satisfied with our response, you also have
        the right to complain to the UK Information Commissioner&rsquo;s Office (
        <a href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">ico.org.uk</a>
        ).
      </p>

      <h2>How we protect your information</h2>
      <p>
        Information in transit between your browser and our server is encrypted with TLS.
        Access to the mailbox that receives enquiries is limited to members of the
        Consulting team and protected by strong authentication. We review our security
        practices periodically and apply security updates to the platform within their
        published service windows.
      </p>

      <h2>Children</h2>
      <p>
        This site is intended for business professionals and is not directed at children
        under 16. We do not knowingly collect personal information from children. If you
        believe we have, please contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The version you are reading is dated
        at the top of the page. Material changes will be highlighted on the homepage for a
        reasonable period before they take effect.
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
