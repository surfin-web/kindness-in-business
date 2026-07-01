import { chromium } from "playwright";

const url = process.argv[2] || "https://kindnessinbusiness.co.uk/";

const browser = await chromium.launch();
const ctx = await browser.newContext();
const page = await ctx.newPage();

const out = [];
page.on("console", (m) => out.push(`[console.${m.type()}] ${m.text()}`));
page.on("pageerror", (e) => out.push(`[pageerror] ${e.name}: ${e.message}\n${e.stack || ""}`));
page.on("requestfailed", (r) =>
  out.push(`[requestfailed] ${r.url()} -> ${r.failure()?.errorText}`),
);
page.on("response", (r) => {
  if (r.status() >= 400) out.push(`[http ${r.status()}] ${r.url()}`);
});

console.log(`Loading ${url} ...`);
await page
  .goto(url, { waitUntil: "networkidle", timeout: 45000 })
  .catch((e) => out.push(`[goto-error] ${e.message}`));
await page.waitForTimeout(3500);

const title = await page.title().catch(() => "(no title)");
const bodyText = (
  await page
    .locator("body")
    .innerText()
    .catch(() => "")
).slice(0, 400);
const hasErrorPage =
  bodyText.includes("Unexpected Departure") || bodyText.includes("could not be completed");

console.log("=== TITLE ===");
console.log(title);
console.log("=== ERROR PAGE VISIBLE? ===", hasErrorPage);
console.log("=== BODY (first 400 chars) ===");
console.log(bodyText);
console.log("=== CONSOLE / ERRORS ===");
console.log(out.join("\n") || "(none captured)");

await browser.close();
