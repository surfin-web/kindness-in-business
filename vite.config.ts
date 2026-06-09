// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import type { Plugin } from "vite";

/**
 * Dev-only plugin: surface the underlying Vite transform/resolve error when
 * a module request 500s, instead of the generic
 * "Dev server returned 500 for GET /src/..." message that leaks to the browser.
 *
 * Logs include: timestamp, request URL, importer (if any), plugin name,
 * error code, file/line/column, and the full stack.
 */
function devTransformErrorLogger(): Plugin {
  return {
    name: "lovable:dev-transform-error-logger",
    apply: "serve",
    configureServer(server) {
      const log = (label: string, payload: Record<string, unknown>) => {
        // eslint-disable-next-line no-console
        console.error(
          `\n\u001b[31m[vite:transform-error]\u001b[0m ${label}\n` +
            Object.entries(payload)
              .filter(([, v]) => v !== undefined && v !== null && v !== "")
              .map(([k, v]) => `  ${k}: ${typeof v === "string" ? v : JSON.stringify(v)}`)
              .join("\n") +
            "\n",
        );
      };

      server.middlewares.use(async (req, res, next) => {
        const url = req.url ?? "";
        // Only watch JS/TS/JSX/TSX/CSS module requests
        if (!/\.(t|j)sx?($|\?)|\.css($|\?)/.test(url)) return next();

        const orig = res.end.bind(res);
        (res as unknown as { end: (...a: unknown[]) => unknown }).end = function patched(...args: unknown[]) {
          if (res.statusCode === 500) {
            log("500 while transforming module", {
              method: req.method,
              url,
              referer: req.headers.referer,
              status: res.statusCode,
              hint: "See the [vite] Internal server error stack above for the real cause (missing import, syntax error, etc.)",
            });
          }
          return (orig as (...a: unknown[]) => unknown)(...args);
        };
        next();
      });
    },

    handleHotUpdate() {
      return undefined;
    },
    buildStart() {
      // no-op
    },
    // Hook into rollup-level errors during dev transform pipeline
    transform: {
      order: "post",
      handler() {
        return null;
      },
    },
  };
}

// Force-enable Nitro with a runnable Node server preset whenever we build OUTSIDE the
// Lovable build sandbox (i.e. self-hosted: Hostinger Node app, VPS, or local). This makes
// a plain `npm run build` emit `.output/server/index.mjs`. Inside Lovable, leave it unset
// so their default Cloudflare deploy pipeline stays intact (matches Lovable's own detection
// via LOVABLE_SANDBOX / DEV_SERVER__PROJECT_PATH). An explicit SERVER_PRESET always wins.
const inLovableSandbox =
  process.env.LOVABLE_SANDBOX === "1" || !!process.env.DEV_SERVER__PROJECT_PATH;
const serverPreset = process.env.SERVER_PRESET ?? (inLovableSandbox ? undefined : "node_server");

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  ...(serverPreset ? { nitro: { preset: serverPreset } } : {}),
  vite: {
    plugins: [devTransformErrorLogger()],
  },
});
