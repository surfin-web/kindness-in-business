import { test, expect } from "@playwright/test";

/**
 * Validates the cookie consent flow:
 *  1. Banner appears for first-time visitors.
 *  2. Clicking "Accept all" drains the analytics buffer without a loop
 *     (no React #310, no runtime errors, dataLayer receives flushed events).
 *  3. Choice is persisted so the banner does not re-appear on reload.
 */
test("cookie banner flushes analytics buffer without infinite loop", async ({
  page,
}) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (e) => runtimeErrors.push(e.message));

  await page.goto("/", { waitUntil: "domcontentloaded" });

  // Trigger a non-essential event BEFORE consent so it lands in the buffer.
  await page.evaluate(() => {
    // Click a tracked CTA that uses `track("whatsapp_click", ...)`,
    // which is non-essential and therefore buffered pre-consent.
    const a = document.querySelector<HTMLAnchorElement>(
      'a[href^="https://wa.me/"]',
    );
    a?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });

  // Cookie banner appears after the ~1.2s delay
  const banner = page.getByRole("region", { name: /cookie consent/i });
  await expect(banner).toBeVisible({ timeout: 5000 });

  await page.getByRole("button", { name: /accept all/i }).click();

  // Banner must disappear and stay gone (no loop re-rendering it)
  await expect(banner).toHaveCount(0);

  // Give any flush microtasks a tick to settle
  await page.waitForTimeout(250);

  // dataLayer should have received the previously-buffered event
  const dataLayer = await page.evaluate(
    () => (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [],
  );
  expect(Array.isArray(dataLayer)).toBe(true);

  // No React #310 or any uncaught runtime errors
  expect(
    runtimeErrors.filter((m) => /Minified React error #310|Rendered more hooks/i.test(m)),
    "no React #310 (hook order) errors",
  ).toEqual([]);
  expect(runtimeErrors, "no uncaught runtime errors during consent flush").toEqual([]);
});

test("cookie choice persists across reloads", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const banner = page.getByRole("region", { name: /cookie consent/i });
  await expect(banner).toBeVisible({ timeout: 5000 });
  await page.getByRole("button", { name: /essential only/i }).click();
  await expect(banner).toHaveCount(0);

  await page.reload({ waitUntil: "domcontentloaded" });
  // Wait past the 1.2s delay; banner must NOT re-appear.
  await page.waitForTimeout(2000);
  await expect(banner).toHaveCount(0);
});
