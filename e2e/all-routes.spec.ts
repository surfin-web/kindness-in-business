import { expect, test } from "@playwright/test";

/**
 * Every public page must render, hydrate and run without console errors
 * (uncaught exceptions, hydration mismatches or Content-Security-Policy violations).
 */
const ROUTES = [
  "/",
  "/about",
  "/advisory",
  "/contact",
  "/cookie-policy",
  "/digital-trust",
  "/digital-trust/brazilian-digital-certificate-uk",
  "/digital-trust/e-cnpj-abroad",
  "/digital-trust/e-cpf-abroad",
  "/partner-programme",
  "/partner-programme/business-solutions-introducer",
  "/partner-programme/digital-certificate-partner",
  "/privacy-policy",
  "/secure-platforms",
  "/secure-platforms/client-portals-cross-border-business",
  "/terms-of-use",
  "/the-kindness-conversation",
  "/pt",
  "/pt/about",
  "/pt/advisory",
  "/pt/contact",
  "/pt/cookie-policy",
  "/pt/digital-trust",
  "/pt/partner-programme",
  "/pt/privacy-policy",
  "/pt/secure-platforms",
  "/pt/terms-of-use",
  "/pt/the-kindness-conversation",
];

const REDIRECTS: Record<string, string> = {
  "/cookies": "/cookie-policy",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-of-use",
};

for (const route of ROUTES) {
  test(`renders cleanly: ${route}`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(`pageerror: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(`console.error: ${message.text()}`);
    });

    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status(), `${route} status`).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();
    await expect(page.locator("body")).not.toContainText("An Unexpected Departure");
    expect(problems, `${route} must not log errors`).toEqual([]);
  });
}

for (const [from, to] of Object.entries(REDIRECTS)) {
  test(`redirects ${from} → ${to}`, async ({ page }) => {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(`${to}$`));
  });
}
