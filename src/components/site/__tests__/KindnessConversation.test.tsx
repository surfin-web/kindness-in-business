import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, test, vi } from "vitest";

import { KindnessConversation } from "../KindnessConversation";
import { track } from "@/lib/analytics";

vi.mock("@/lib/analytics", () => ({
  EMAIL_HREF: "mailto:kindness@kindnessinbusiness.co.uk",
  WHATSAPP_URL: "https://wa.me/447454581866",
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

    await user.type(screen.getByLabelText("Your professional email"), "leader@example.com");
    await user.click(screen.getByRole("button", { name: "Begin the conversation" }));

    expect(track).toHaveBeenCalledWith("guided_reflection_requested", {
      path: "Customer Experience",
    });
    expect(track).toHaveBeenCalledWith("conversation_lead_submitted", {
      path: "Customer Experience",
      email: "leader@example.com",
    });

    const emailLink = screen.getByRole("link", { name: /write to us directly/i });
    expect(emailLink).toHaveAttribute("href", "mailto:kindness@kindnessinbusiness.co.uk");
    emailLink.addEventListener("click", (event) => event.preventDefault());
    fireEvent.click(emailLink);
    expect(track).toHaveBeenCalledWith("email_click", { location: "kindness_conversation" });
  });
});
