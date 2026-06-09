import { test, expect } from '@playwright/test';

const ERROR_FALLBACK_MARKERS = [
  'An Unexpected Departure',
  '[CRITICAL_ERROR]',
  '[ROUTE_ERROR]',
];

test('homepage renders without error fallback', async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));

  const response = await page.goto('/', { waitUntil: 'networkidle' });
  expect(response?.status(), 'GET / status').toBe(200);

  await expect(page).toHaveTitle(/Kindness in Business Consulting/i);

  const bodyText = await page.locator('body').innerText();
  for (const marker of ERROR_FALLBACK_MARKERS) {
    expect(bodyText, `homepage must not show error fallback (${marker})`).not.toContain(marker);
  }

  // Hero must render (sentinel that the React tree mounted)
  await expect(page.locator('h1').first()).toBeVisible();

  expect(runtimeErrors, 'no uncaught runtime errors').toEqual([]);
});

test('/sitemap.xml returns 200 with canonical URLs and lastmod', async ({ request }) => {
  const response = await request.get('/sitemap.xml');
  expect(response.status(), '/sitemap.xml status').toBe(200);
  expect(response.headers()['content-type']).toContain('application/xml');

  const xml = await response.text();
  expect(xml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');

  // Canonical URLs must use the production origin, never the test host
  expect(xml).toMatch(/<loc>https:\/\/kindnessinbusiness\.co\.uk\/<\/loc>/);

  // lastmod must be present in ISO date format (YYYY-MM-DD)
  expect(xml).toMatch(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

  // Must not show error markers inline
  expect(xml).not.toContain('sitemap generation failed');
});

test('/sitemap.xml does not trigger error boundary', async ({ page }) => {
  const response = await page.goto('/sitemap.xml');
  expect(response?.status()).toBe(200);
  const content = await page.content();
  for (const marker of ERROR_FALLBACK_MARKERS) {
    expect(content).not.toContain(marker);
  }
});

test('robots.txt is valid and references sitemap', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  const robotsText = await robots.text();
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(robotsText).toContain('Sitemap:');
  expect(robotsText).toContain('/sitemap.xml');
});

test('homepage has complete OG/canonical metadata', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/);
  for (const property of ['og:title', 'og:description', 'og:image']) {
    const content = await page
      .locator(`meta[property="${property}"]`)
      .first()
      .getAttribute('content');
    expect(content, `${property} content`).toBeTruthy();
  }
});

test('contact form is wired to kindness@kindnessinbusiness.co.uk', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  // The visible Email-us CTA must mailto the canonical inbox
  const mailto = page.locator('a[href^="mailto:kindness@kindnessinbusiness.co.uk"]').first();
  await expect(mailto).toHaveCount(1);
});
