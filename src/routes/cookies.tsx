import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";

const LAST_UPDATED = "19 June 2026";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Kindness in Business Consulting" },
      {
        name: "description",
        content:
          "What cookies and similar storage Kindness in Business Consulting uses, why, and how to control them.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Cookie Policy — Kindness in Business Consulting" },
      {
        property: "og:description",
        content: "Which cookies and similar storage we use, why, and how to control them.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://kindnessinbusiness.co.uk/cookies" },
      { property: "og:image", content: "https://kindnessinbusiness.co.uk/og-image.jpg" },
    ],
    links: [
      { rel: "canonical", href: "https://kindnessinbusiness.co.uk/cookies" },
      { rel: "alternate", hrefLang: "en", href: "https://kindnessinbusiness.co.uk/cookies" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://kindnessinbusiness.co.uk/pt/cookies" },
      { rel: "alternate", hrefLang: "x-default", href: "https://kindnessinbusiness.co.uk/cookies" },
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
          We keep our use of cookies and similar browser storage to the minimum needed to
          run the site well. This page sets out exactly what is stored, why it is stored,
          and how you can control or remove it.
        </>
      }
    >
      <h2>What we consider a &ldquo;cookie&rdquo;</h2>
      <p>
        For clarity, this policy covers any small piece of information that the site stores
        on your device through your browser. This includes traditional HTTP cookies as well
        as <em>localStorage</em> and <em>sessionStorage</em>, which behave similarly from a
        privacy standpoint.
      </p>

      <h2>Cookies and storage we use today</h2>

      <h3>Strictly necessary</h3>
      <ul>
        <li>
          <strong>
            <code>kib_consent_v1</code>
          </strong>{" "}
          (browser <em>localStorage</em>) &mdash; remembers whether you accepted or
          declined marketing cookies through our banner, so we don&rsquo;t ask you again on
          every visit. Stored locally in your browser. We never read this value from our
          servers.
        </li>
      </ul>
      <p>
        That is the only piece of storage this site sets at present. We do not currently
        deploy any advertising, social-network, or third-party analytics cookies on this
        domain.
      </p>

      <h3>Marketing &amp; analytics &mdash; only if you accept</h3>
      <p>
        If you choose &ldquo;Accept all&rdquo; in the banner, we may, in future, load
        privacy-conscious analytics or marketing-attribution scripts. Until that change is
        made and announced, your acceptance keeps a record of your preference but does not
        load any additional script. We will update this policy and prompt you to renew your
        choice before any such tool goes live.
      </p>

      <h2>Third parties this site loads</h2>
      <ul>
        <li>
          <strong>Google Fonts</strong> &mdash; we load the Cormorant Garamond and Inter
          typefaces from <code>fonts.googleapis.com</code> and{" "}
          <code>fonts.gstatic.com</code>. Google receives your IP address and basic request
          metadata. <strong>No cookies are set on our domain</strong> as part of this
          request.
        </li>
        <li>
          <strong>WhatsApp / wa.me link</strong> &mdash; clicking the &ldquo;Continue on
          WhatsApp&rdquo; button takes you to <code>wa.me</code>, operated by Meta
          Platforms. We do not embed WhatsApp on this page, so nothing is loaded from Meta
          unless you click through.
        </li>
      </ul>

      <h2>How to control or delete cookies</h2>
      <p>
        You can change your choice at any time:
      </p>
      <ul>
        <li>
          <strong>Use the cookie banner</strong>: clear your browser&rsquo;s storage for
          this site (in your browser&rsquo;s privacy settings, look for
          &ldquo;cookies and site data&rdquo; or &ldquo;site settings&rdquo;) and the
          banner will reappear on your next visit.
        </li>
        <li>
          <strong>Block cookies in your browser</strong>: every major browser lets you
          block or delete cookies and local storage globally or per site. Help pages from{" "}
          <a href="https://support.google.com/chrome/answer/95647" rel="noopener noreferrer" target="_blank">
            Chrome
          </a>
          ,{" "}
          <a href="https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox" rel="noopener noreferrer" target="_blank">
            Firefox
          </a>
          ,{" "}
          <a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" rel="noopener noreferrer" target="_blank">
            Safari
          </a>{" "}
          and{" "}
          <a href="https://support.microsoft.com/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" rel="noopener noreferrer" target="_blank">
            Edge
          </a>{" "}
          all walk you through it.
        </li>
        <li>
          <strong>Use private browsing</strong>: any storage set in a private/incognito
          window is discarded when you close it.
        </li>
      </ul>
      <p>
        Blocking the consent entry will not break the site &mdash; you will just see the
        banner on every visit.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we introduce new cookies, we will update this page and reset the consent banner
        so you can review the changes. See our <Link to="/privacy">Privacy Policy</Link>{" "}
        for the broader picture on how we handle personal information.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about cookies or this policy, please write to{" "}
        <a href={EMAIL_HREF}>{EMAIL}</a> with the subject line &ldquo;Cookie
        request&rdquo;.
      </p>
    </LegalLayout>
  );
}
