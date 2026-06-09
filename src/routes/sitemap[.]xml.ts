import { createFileRoute } from "@tanstack/react-router";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  beforeLoad: () => {
    console.log(`[route] accessing sitemap.xml at ${new Date().toISOString()}`);
  },
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        const startedAt = Date.now();
        const requestId = Math.random().toString(36).substring(7);
        try {
          const host =
            request?.headers?.get("host") || "kindnessinbusiness.co.uk";
          const origin = `https://${host}`;

          console.log(`[sitemap.xml] [${requestId}] starting generation for host=${host}`);

          const entries: SitemapEntry[] = [
            { path: "/", changefreq: "weekly", priority: "1.0" },
          ];

          const urls = entries.map((e) =>
            [
              `  <url>`,
              `    <loc>${origin}${e.path}</loc>`,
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
            `[sitemap.xml] [${requestId}] successfully generated ${entries.length} entry(ies) in ${duration}ms`,
          );

          return new Response(xml, {
            headers: {
              "Content-Type": "application/xml",
              "Cache-Control": "public, max-age=3600",
              "X-Sitemap-Duration": `${duration}ms`,
            },
          });
        } catch (error) {
          console.error(`[sitemap.xml] [${requestId}] generation failed`, error);
          const message =
            error instanceof Error ? `${error.name}: ${error.message}` : String(error);
          return new Response(
            `<?xml version="1.0" encoding="UTF-8"?>\n<!-- sitemap generation failed: ${message} -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>`,
            {
              status: 500,
              headers: {
                "Content-Type": "application/xml",
                "Cache-Control": "no-store",
              },
            },
          );
        }
      },
    },
  },
});
