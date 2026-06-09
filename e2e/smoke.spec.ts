import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');
  // Update this to match your actual app title or a visible element
  await expect(page).toHaveTitle(/Kindness/i);
});

test('navigation works', async ({ page }) => {
  await page.goto('/');
  // Example: Check for a navigation link and click it
  // await page.getByRole('link', { name: 'About' }).click();
  // await expect(page).toHaveURL(/.*about/);
});
