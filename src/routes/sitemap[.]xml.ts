import { createFileRoute } from "@tanstack/react-router";
import { logRouteError } from "@/lib/structured-logging";

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

// Canonical production origin — sitemap URLs MUST use this regardless of host.
const CANONICAL_ORIGIN = "https://kindnessinbusiness.co.uk";

export const Route = createFileRoute("/sitemap.xml")({
  beforeLoad: () => {
    console.log(`[route:sitemap.xml] accessing sitemap.xml at ${new Date().toISOString()}`);
  },
  server: {
    handlers: {
      GET: async () => {
        const startedAt = Date.now();
        const requestId = Math.random().toString(36).substring(7);
        const lastmod = new Date().toISOString().split("T")[0];

        try {
          console.log(`[sitemap.xml] [${requestId}] generating canonical sitemap`);

          const entries: SitemapEntry[] = [
            { path: "/", changefreq: "weekly", priority: "1.0", lastmod },
            { path: "/pt", changefreq: "weekly", priority: "1.0", lastmod },
            { path: "/privacy", changefreq: "yearly", priority: "0.3", lastmod },
            { path: "/cookies", changefreq: "yearly", priority: "0.3", lastmod },
            { path: "/pt/privacy", changefreq: "yearly", priority: "0.3", lastmod },
            { path: "/pt/cookies", changefreq: "yearly", priority: "0.3", lastmod },
          ];

          const urls = entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${CANONICAL_ORIGIN}${e.path}</loc>`,
              e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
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
