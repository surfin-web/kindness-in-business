import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/pt/terms")({
  beforeLoad: () => {
    throw redirect({ to: "/pt/terms-of-use", replace: true });
  },
});
