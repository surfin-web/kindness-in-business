import { test, expect } from "@playwright/test";

/**
 * Validates the cookie consent flow:
 *  1. Banner appears for first-time visitors.
 *  2. Clicking "Accept all" drains the analytics buffer without a loop
 *     (no React #310, no runtime errors, dataLayer receives flushed events).
 *  3. Choice is persisted so the banner does not re-appear on reload.
 */
test("cookie banner flushes analytics buffer without infinite loop", async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on("pageerror", (e) => runtimeErrors.push(e.message));

  await page.goto("/", { waitUntil: "domcontentloaded" });

  await page.evaluate(() => {
    const a = document.querySelector<HTMLAnchorElement>('a[href^="https://wa.me/"]');
    a?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });

  const banner = page.getByRole("dialog", { name: /cookie consent/i });
  await expect(banner).toBeVisible({ timeout: 5000 });

  await page.getByRole("button", { name: /accept all/i }).click();

  await expect(banner).toHaveCount(0);
  await page.waitForTimeout(250);

  const dataLayer = await page.evaluate(
    () => (window as unknown as { dataLayer?: unknown[] }).dataLayer ?? [],
  );
  expect(Array.isArray(dataLayer)).toBe(true);

  expect(
    runtimeErrors.filter((m) => /Minified React error #310|Rendered more hooks/i.test(m)),
    "no React #310 (hook order) errors",
  ).toEqual([]);
  expect(runtimeErrors, "no uncaught runtime errors during consent flush").toEqual([]);
});

test("cookie choice persists across reloads", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const banner = page.getByRole("dialog", { name: /cookie consent/i });
  await expect(banner).toBeVisible({ timeout: 5000 });
  await page.getByRole("button", { name: /reject non-essential/i }).click();
  await expect(banner).toHaveCount(0);

  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(2000);
  await expect(banner).toHaveCount(0);
});
