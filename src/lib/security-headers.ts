/**
 * Security headers applied to every response by src/server.ts.
 *
 * CSP notes:
 * - 'unsafe-inline' in script-src is required by TanStack Start's SSR
 *   hydration scripts. Accepted residual risk; mitigated by never rendering
 *   unescaped user input (no dangerouslySetInnerHTML with user data).
 * - Google Tag Manager / GA4 hosts are allowed so analytics can load, but the
 *   scripts are only injected after the visitor grants analytics consent.
 */
const GOOGLE_ANALYTICS = [
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
];

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${GOOGLE_ANALYTICS[0]}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: https:",
  `connect-src 'self' ${GOOGLE_ANALYTICS.join(" ")}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' mailto: https://wa.me",
  "object-src 'none'",
].join("; ");

export function applySecurityHeaders(response: Response, request: Request): Response {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
  headers.set("X-Frame-Options", "DENY");
  headers.set("Cross-Origin-Opener-Policy", "same-origin");
  headers.set("Content-Security-Policy", CSP);
  headers.delete("X-Powered-By");

  const url = new URL(request.url);
  const forwardedProto = request.headers.get("x-forwarded-proto");
  if (url.protocol === "https:" || forwardedProto === "https" || process.env.FORCE_HSTS === "1") {
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
