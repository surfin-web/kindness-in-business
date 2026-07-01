import { beforeEach, describe, expect, test } from "vitest";

import { getValidatedUtmParams, trackContactCtaClick } from "../analytics";

function setMarketingConsent() {
  window.localStorage.setItem(
    "kib_consent_v2",
    JSON.stringify({
      version: 2,
      essential: true,
      analytics: false,
      marketing: true,
      updatedAt: new Date().toISOString(),
    }),
  );
}

describe("analytics consent and UTM validation", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState(null, "", "/");
    (window as unknown as { dataLayer?: unknown[] }).dataLayer = [];
  });

  test("validates UTM parameters before analytics payloads use them", () => {
    const utm = getValidatedUtmParams(
      "?utm_source=LinkedIn&utm_medium=paid-social&utm_campaign=Executive+Launch&utm_content=<script>&utm_term=kindness",
    );

    expect(utm).toEqual({
      utm_source: "LinkedIn",
      utm_medium: "paid-social",
      utm_campaign: "Executive Launch",
      utm_term: "kindness",
    });
  });

  test("does not trigger contact_cta_click before marketing consent", () => {
    window.history.replaceState(null, "", "/?utm_source=LinkedIn");

    expect(trackContactCtaClick("hero")).toBe(false);
    expect((window as unknown as { dataLayer: unknown[] }).dataLayer).toEqual([]);
  });

  test("triggers contact_cta_click after marketing consent with validated UTM payload", () => {
    setMarketingConsent();
    window.history.replaceState(null, "", "/?utm_source=LinkedIn&utm_campaign=Executive+Launch");

    expect(trackContactCtaClick("hero")).toBe(true);
    expect(
      (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer[0],
    ).toMatchObject({
      event: "contact_cta_click",
      location: "hero",
      utm_source: "LinkedIn",
      utm_campaign: "Executive Launch",
    });
  });
});
