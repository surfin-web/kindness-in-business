import { beforeEach, describe, expect, test } from "vitest";

import { getValidatedUtmParams, trackContactCtaClick } from "../analytics";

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

  test("does not trigger contact_cta_click before cookie acceptance", () => {
    window.history.replaceState(null, "", "/?utm_source=LinkedIn");

    expect(trackContactCtaClick("hero")).toBe(false);
    expect((window as unknown as { dataLayer: unknown[] }).dataLayer).toEqual([]);
  });

  test("triggers contact_cta_click after cookie acceptance with validated UTM payload", () => {
    window.localStorage.setItem("kib_consent_v1", "accepted");
    window.history.replaceState(null, "", "/?utm_source=LinkedIn&utm_campaign=Executive+Launch");

    expect(trackContactCtaClick("hero")).toBe(true);
    expect((window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer[0]).toMatchObject({
      event: "contact_cta_click",
      location: "hero",
      utm_source: "LinkedIn",
      utm_campaign: "Executive Launch",
    });
  });
});