import { createFileRoute } from "@tanstack/react-router";

// Cheap, side-effect-free liveness/readiness endpoint for external monitoring
// (UptimeRobot, BetterStack, k8s-style probes, etc.). Intentionally does NOT
// touch the database, SMTP or any downstream — those have their own probes —
// so a 200 here means "the Node process is up and routing requests".
//
// Build/runtime metadata (commit SHA, build time) is read from environment
// variables that the Coolify deploy script populates so monitors can verify
// they're hitting the version they expect.

const STARTED_AT = Date.now();

type HealthBody = {
  status: "ok";
  timestamp: string;
  uptimeSeconds: number;
  commit: string;
  builtAt: string;
};

function buildBody(): HealthBody {
  return {
    status: "ok",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round((Date.now() - STARTED_AT) / 1000),
    commit: process.env.APP_COMMIT ?? process.env.GITHUB_SHA ?? "unknown",
    builtAt: process.env.APP_BUILT_AT ?? "unknown",
  };
}

const HEADERS: Record<string, string> = {
  "Content-Type": "application/json; charset=utf-8",
  // Do not let any intermediary cache the health check — staleness here would
  // hide outages.
  "Cache-Control": "no-store, no-cache, must-revalidate",
};

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () =>
        new Response(JSON.stringify(buildBody()), { status: 200, headers: HEADERS }),
      // HEAD is what most uptime monitors use because it skips the body
      // download. Mirror the GET headers but return no body.
      HEAD: async () => new Response(null, { status: 200, headers: HEADERS }),
    },
  },
});
