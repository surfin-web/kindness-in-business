import { createFileRoute } from "@tanstack/react-router";
import { logRouteError } from "@/lib/structured-logging";
import { CANONICAL_ORIGIN, SITEMAP_PATHS, SITEMAP_PT_PATHS } from "@/lib/seo";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

const CANONICAL_ORIGIN_LEGACY = CANONICAL_ORIGIN;

export const Route = createFileRoute("/sitemap.xml")({
  beforeLoad: () => {
    console.log(`[route:sitemap.xml] accessing sitemap.xml at ${new Date().toISOString()}`);
  },
  server: {
    handlers: {
      GET: async () => {
        const startedAt = Date.now();
        const requestId = Math.random().toString(36).substring(7);

        try {
          console.log(`[sitemap.xml] [${requestId}] generating canonical sitemap`);

          const priorityFor = (path: string): string => {
            if (path === "/" || path === "/pt") return "1.0";
            if (path.includes("privacy") || path.includes("cookie") || path.includes("terms"))
              return "0.3";
            return "0.8";
          };

          const changefreqFor = (path: string): SitemapEntry["changefreq"] => {
            if (path.includes("privacy") || path.includes("cookie") || path.includes("terms"))
              return "yearly";
            if (path === "/" || path === "/pt") return "weekly";
            return "monthly";
          };

          const entries: SitemapEntry[] = [
            ...SITEMAP_PATHS.map((path) => ({
              path,
              changefreq: changefreqFor(path),
              priority: priorityFor(path),
            })),
            ...SITEMAP_PT_PATHS.map((path) => ({
              path,
              changefreq: changefreqFor(path),
              priority: priorityFor(path),
            })),
          ];

          const lastmod = new Date().toISOString().slice(0, 10);

          const urls = entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${CANONICAL_ORIGIN_LEGACY}${e.path}</loc>`,
              `    <lastmod>${lastmod}</lastmod>`,
              e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
              e.priority ? `    <priority>${e.priority}</priority>` : null,
              `  </url>`,
            ]
              .filter(Boolean)
              .join("\n"),
          );

          const xml = [
            `<?xml version="1.0" encoding="UTF-8"?>`,
            `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
            ...urls,
            `</urlset>`,
          ].join("\n");

          const duration = Date.now() - startedAt;
          console.log(
            `[sitemap.xml] [${requestId}] generated ${entries.length} entry(ies) in ${duration}ms`,
          );

          return new Response(xml, {
            status: 200,
            headers: {
              "Content-Type": "application/xml; charset=utf-8",
              "Cache-Control": "public, max-age=3600",
              "X-Sitemap-Duration": `${duration}ms`,
              "X-Request-ID": requestId,
            },
          });
        } catch (error) {
          logRouteError(error, {
            path: "/sitemap.xml",
            module: "src/routes/sitemap[.]xml.ts",
            requestId,
          });

          const message = error instanceof Error ? error.message : String(error);
          return new Response(
            `<?xml version="1.0" encoding="UTF-8"?>\n<!-- sitemap generation failed: ${message} -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
            {
              status: 500,
              headers: {
                "Content-Type": "application/xml; charset=utf-8",
                "Cache-Control": "no-store",
                "X-Request-ID": requestId,
              },
            },
          );
        }
      },
    },
  },
});
