import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { KindnessConversation } from "../KindnessConversation";
import { track } from "@/lib/analytics";

// Partial mock: keep the real helpers (e.g. getValidatedUtmParams) and only
// spy on `track`, so the test does not drift when the module gains exports.
vi.mock(import("@/lib/analytics"), async (importOriginal) => ({
  ...(await importOriginal()),
  track: vi.fn(),
}));

const paths = [
  "Cultural Sensitivity",
  "Interpersonal Relationships",
  "Individual Performance",
  "Customer Experience",
] as const;

describe("The Kindness Conversation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders the four reflection paths", () => {
    render(<KindnessConversation />);

    paths.forEach((path) => {
      expect(screen.getByRole("button", { name: path })).toBeInTheDocument();
    });
  });

  test("selecting paths shows structured reflections and analytics payloads", async () => {
    const user = userEvent.setup();
    render(<KindnessConversation />);

    for (const path of paths) {
      await user.click(screen.getByRole("button", { name: path }));
      expect(track).toHaveBeenCalledWith("conversation_path_selected", { path });
      expect(screen.getByRole("button", { name: path })).toHaveClass("bg-navy-deep");
      expect(
        screen.getByText(/Would you like to receive a structured reflection/i),
      ).toBeInTheDocument();
    }

    expect(track).toHaveBeenCalledWith("guided_conversation_start");
    expect(
      vi.mocked(track).mock.calls.filter(([event]) => event === "guided_conversation_start"),
    ).toHaveLength(1);
  });

  test("CTAs render and lead submission fires expected analytics payloads", async () => {
    const user = userEvent.setup();
    render(<KindnessConversation />);

    await user.click(screen.getByRole("button", { name: "Customer Experience" }));

    const whatsApp = screen.getByRole("link", { name: /WhatsApp/i });
    expect(whatsApp).toHaveAttribute("href", "https://wa.me/447454581866");
    whatsApp.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(whatsApp);
    expect(track).toHaveBeenCalledWith("whatsapp_click", { location: "kindness_conversation" });

    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);

    await user.type(screen.getByLabelText("Your professional email"), "leader@example.com");
    // GDPR: submission requires explicit contact consent.
    await user.click(screen.getByRole("checkbox", { name: /I consent to being contacted/i }));
    await user.click(screen.getByRole("button", { name: "Begin the conversation" }));

    expect(track).toHaveBeenCalledWith("guided_reflection_requested", {
      path: "Customer Experience",
    });
    expect(track).toHaveBeenCalledWith("conversation_lead_submitted", {
      path: "Customer Experience",
    });
    // Privacy guard: the visitor's email must never be sent to analytics.
    expect(JSON.stringify(vi.mocked(track).mock.calls)).not.toContain("leader@example.com");
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/lead",
      expect.objectContaining({ method: "POST" }),
    );
    vi.unstubAllGlobals();

    const emailLink = screen.getByRole("link", { name: /write to us directly/i });
    expect(emailLink).toHaveAttribute("href", "mailto:kindness@kindnessinbusiness.co.uk");
    emailLink.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(emailLink);
    expect(track).toHaveBeenCalledWith("email_click", { location: "kindness_conversation" });
  });
});
