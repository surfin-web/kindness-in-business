import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { HttpError, MAX_JSON_BYTES, readJsonBody } from "../http";
import { __resetRateLimitStore, checkRateLimit, getClientIp } from "../rate-limit";
import { safeGreetingName, singleLine } from "../sanitize";
import { applySecurityHeaders } from "../security-headers";

const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("http://localhost/api/lead", { method: "POST", body, headers });

describe("readJsonBody", () => {
  test("parses a normal JSON body", async () => {
    const req = post(JSON.stringify({ a: 1 }), { "content-type": "application/json" });
    await expect(readJsonBody(req)).resolves.toEqual({ a: 1 });
  });

  test("rejects non-JSON content types with 415 (blocks cross-site form posts)", async () => {
    const req = post("a=1", { "content-type": "application/x-www-form-urlencoded" });
    await expect(readJsonBody(req)).rejects.toMatchObject({ status: 415 });
  });

  test("rejects bodies larger than the cap with 413", async () => {
    const big = JSON.stringify({ m: "x".repeat(MAX_JSON_BYTES) });
    const req = post(big, { "content-type": "application/json" });
    await expect(readJsonBody(req)).rejects.toBeInstanceOf(HttpError);
    await expect(
      readJsonBody(post(big, { "content-type": "application/json" })),
    ).rejects.toMatchObject({ status: 413 });
  });

  test("rejects malformed JSON with 400", async () => {
    const req = post("{not json", { "content-type": "application/json" });
    await expect(readJsonBody(req)).rejects.toMatchObject({ status: 400 });
  });
});

describe("getClientIp", () => {
  afterEach(() => {
    delete process.env.TRUSTED_IP_HEADER;
  });

  test("ignores the client-controlled left-most X-Forwarded-For hop", () => {
    const req = new Request("http://localhost", {
      headers: { "x-forwarded-for": "1.2.3.4, 203.0.113.7" },
    });
    expect(getClientIp(req)).toBe("203.0.113.7");
  });

  test("uses the configured trusted header when set", () => {
    process.env.TRUSTED_IP_HEADER = "cf-connecting-ip";
    const req = new Request("http://localhost", {
      headers: { "cf-connecting-ip": "198.51.100.9", "x-forwarded-for": "1.2.3.4" },
    });
    expect(getClientIp(req)).toBe("198.51.100.9");
  });
});

describe("checkRateLimit", () => {
  beforeEach(() => __resetRateLimitStore());

  test("blocks after the limit within the window", () => {
    for (let i = 0; i < 3; i++) expect(checkRateLimit("k", { limit: 3 }).allowed).toBe(true);
    const blocked = checkRateLimit("k", { limit: 3 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBeGreaterThan(0);
  });
});

describe("email header safety", () => {
  test("singleLine removes CR/LF so values cannot inject email headers", () => {
    const value = singleLine("Ana\r\nBcc: victim@example.com", 120);
    expect(value).not.toMatch(/[\r\n]/);
  });

  test("safeGreetingName never echoes links or contact details", () => {
    for (const hostile of [
      "Visit https://evil.example",
      "www.evil.example",
      "call +44 20 0000 0000",
      "a@b.co",
      "<b>Hi</b>",
      "x".repeat(200),
    ]) {
      expect(safeGreetingName(hostile)).toBeNull();
    }
  });
});

describe("security headers", () => {
  test("sets CSP, anti-framing and nosniff on every response", () => {
    const res = applySecurityHeaders(new Response("ok"), new Request("https://example.com/"));
    expect(res.headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
    expect(res.headers.get("x-frame-options")).toBe("DENY");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("strict-transport-security")).toContain("max-age=");
  });
});
