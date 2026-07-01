import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pt/privacy")({
  beforeLoad: () => {
    throw redirect({ to: "/pt/privacy-policy", replace: true });
  },
});
