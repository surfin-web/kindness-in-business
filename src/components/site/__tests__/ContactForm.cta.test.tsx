import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "../ContactForm";
import { EMAIL, EMAIL_HREF, PHONE_HREF, WHATSAPP_URL } from "@/lib/analytics";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(
    "kib_consent_v2",
    JSON.stringify({
      version: 2,
      essential: true,
      analytics: true,
      marketing: true,
      updatedAt: new Date().toISOString(),
    }),
  );
  (window as unknown as { dataLayer: unknown[] }).dataLayer = [];
});

function lastEvent(name: string) {
  const layer = (window as unknown as { dataLayer: Record<string, unknown>[] }).dataLayer;
  return [...layer].reverse().find((e) => e.event === name);
}

describe("ContactForm CTA links and analytics", () => {
  it("uses canonical mailto, tel and wa.me URLs", () => {
    render(<ContactForm />);

    expect(EMAIL_HREF).toBe(`mailto:${EMAIL}`);
    expect(EMAIL).toBe("kindness@kindnessinbusiness.co.uk");
    expect(PHONE_HREF).toBe("tel:+447454581866");
    expect(WHATSAPP_URL).toBe("https://wa.me/447454581866");

    const mailto = screen.getAllByRole("link", { name: /email us|kindness@/i });
    expect(mailto.length).toBeGreaterThan(0);
    expect(mailto[0].getAttribute("href")).toBe(EMAIL_HREF);

    const wa = screen.getByRole("link", { name: /whatsapp/i });
    expect(wa.getAttribute("href")).toBe(WHATSAPP_URL);
    expect(wa.getAttribute("target")).toBe("_blank");
    expect(wa.getAttribute("rel")).toContain("noopener");

    const tel = screen.getByRole("link", { name: /\+44/ });
    expect(tel.getAttribute("href")).toBe(PHONE_HREF);
  });

  it("fires email_click with the contact_cta location", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    const cta = screen.getByRole("link", { name: /email us/i });
    await user.click(cta);
    const evt = lastEvent("email_click");
    expect(evt).toMatchObject({ event: "email_click", location: "contact_cta" });
  });

  it("fires whatsapp_click with the contact_cta location", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    const cta = screen.getByRole("link", { name: /whatsapp/i });
    // userEvent.click on an anchor with target=_blank may try to navigate; prevent default.
    cta.addEventListener("click", (e) => e.preventDefault());
    await user.click(cta);
    const evt = lastEvent("whatsapp_click");
    expect(evt).toMatchObject({ event: "whatsapp_click", location: "contact_cta" });
  });

  it("fires email_click from the inline contact link", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    const inline = screen.getByRole("link", { name: EMAIL });
    inline.addEventListener("click", (e) => e.preventDefault());
    await user.click(inline);
    const evt = lastEvent("email_click");
    expect(evt).toMatchObject({ event: "email_click", location: "contact" });
  });
});
