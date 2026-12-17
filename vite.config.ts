import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, loadEnv } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

/**
 * Explicit, vendor-neutral Vite configuration.
 *
 * - `bun run dev`   → Vite dev server bound to localhost only (not exposed to the LAN).
 * - `bun run build` → Nitro emits a self-contained Node server at .output/server/index.mjs.
 *   Override the target with SERVER_PRESET (e.g. `SERVER_PRESET=cloudflare-module`).
 */
export default defineConfig(({ command, mode }) => {
  // Only VITE_* variables are ever exposed to the browser bundle. Server
  // secrets (SMTP_*, etc.) are read at runtime via process.env and never bundled.
  const publicEnv = loadEnv(mode, process.cwd(), "VITE_");
  const define = Object.fromEntries(
    Object.entries(publicEnv).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  );

  return {
    define,
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },
    server: {
      host: process.env.HOST ?? "localhost",
      port: Number(process.env.PORT ?? 8080),
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        // src/server.ts wraps the TanStack handler with security headers + SSR error page.
        server: { entry: "server" },
        // Fail the build if browser code imports server-only modules.
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
      }),
      ...(command === "build"
        ? [nitro({ preset: process.env.SERVER_PRESET ?? "node_server" })]
        : []),
      viteReact(),
    ],
  };
});
