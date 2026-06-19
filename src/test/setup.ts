import "@testing-library/jest-dom";
import { vi } from "vitest";
import { createElement, forwardRef } from "react";

// Mock TanStack Router's <Link> in unit tests so components that use it can be
// rendered without a full router context. We render a plain anchor that forwards
// `to`, `href`, className, target, rel, onClick, etc. — that's everything our
// link callsites rely on. Components/tests that need real routing should set up
// their own router provider explicitly and override this mock.
vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  const Link = forwardRef<HTMLAnchorElement, Record<string, unknown>>(function MockLink(
    { to, href, children, ...rest },
    ref,
  ) {
    return createElement(
      "a",
      { ref, href: (href as string) ?? (to as string) ?? "#", ...rest },
      children,
    );
  });
  return { ...actual, Link };
});
