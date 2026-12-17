import { createFileRoute } from "@tanstack/react-router";

// Cheap, side-effect-free liveness endpoint for uptime monitors.
// It does not touch SMTP or any downstream service: a 200 means
// "the Node process is up and routing requests".
//
// APP_COMMIT / APP_BUILT_AT are optional build metadata injected by whatever
// deploys the container, so a monitor can confirm which version is live.
// Uptime is intentionally not exposed (operational detail of no use to visitors).

const HEADERS: Record<string, string> = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
};

function body() {
  return JSON.stringify({
    status: "ok",
    timestamp: new Date().toISOString(),
    commit: process.env.APP_COMMIT ?? "unknown",
    builtAt: process.env.APP_BUILT_AT ?? "unknown",
  });
}

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => new Response(body(), { status: 200, headers: HEADERS }),
      HEAD: async () => new Response(null, { status: 200, headers: HEADERS }),
    },
  },
});
