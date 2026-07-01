import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pt/cookies")({
  beforeLoad: () => {
    throw redirect({ to: "/pt/cookie-policy", replace: true });
  },
});
