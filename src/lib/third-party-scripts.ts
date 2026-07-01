import { hasAnalyticsConsent } from "./consent";

let analyticsBootstrapped = false;

function injectScript(id: string, src: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function injectInlineScript(id: string, code: string) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.text = code;
  document.head.appendChild(script);
}

/** Load GTM / GA4 only after analytics consent — IDs from env at build time. */
export function loadAnalyticsScripts() {
  if (typeof window === "undefined" || !hasAnalyticsConsent() || analyticsBootstrapped) return;

  const gtmId = import.meta.env.VITE_GTM_ID?.trim();
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim();

  if (gtmId) {
    injectInlineScript(
      "kib-gtm-bootstrap",
      `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`,
    );
    analyticsBootstrapped = true;
    return;
  }

  if (gaId) {
    injectScript("kib-gtag-loader", `https://www.googletagmanager.com/gtag/js?id=${gaId}`);
    injectInlineScript(
      "kib-gtag-config",
      `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`,
    );
    analyticsBootstrapped = true;
  }
}

export function getGoogleSiteVerificationMeta(): { name: string; content: string } | null {
  const token = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION?.trim();
  if (!token) return null;
  return { name: "google-site-verification", content: token };
}
