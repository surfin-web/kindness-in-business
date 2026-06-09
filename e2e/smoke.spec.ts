import { test, expect } from '@playwright/test';

test('key deployment routes return HTTP 200', async ({ request }) => {
  for (const path of ['/', '/robots.txt', '/sitemap.xml']) {
    const response = await request.get(path);
    expect(response.status(), `${path} status`).toBe(200);
  }
});

test('sitemap and robots files are valid', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml');
  const sitemapXml = await sitemap.text();
  expect(sitemap.headers()['content-type']).toContain('application/xml');
  expect(sitemapXml).toMatch(/^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  expect(sitemapXml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
  expect(sitemapXml).toContain('<loc>');

  const robots = await request.get('/robots.txt');
  const robotsText = await robots.text();
  expect(robots.headers()['content-type']).toContain('text/plain');
  expect(robotsText).toContain('Sitemap:');
  expect(robotsText).toContain('/sitemap.xml');
});

test('homepage has complete metadata and no runtime errors', async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') runtimeErrors.push(message.text());
  });

  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle(/Kindness in Business Consulting/i);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/$/);

  for (const property of ['og:title', 'og:description', 'og:image']) {
    const content = await page.locator(`meta[property="${property}"]`).first().getAttribute('content');
    expect(content, `${property} content`).toBeTruthy();
  }

  expect(runtimeErrors).toEqual([]);
});
