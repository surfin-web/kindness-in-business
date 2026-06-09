import { createFileRoute } from "@tanstack/react-router";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }: { request: Request }) => {
        const startedAt = Date.now();
        try {
          const host =
            request?.headers?.get("host") || "kindnessinbusiness.co.uk";
          const origin = `https://${host}`;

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

          console.log(
            `[sitemap.xml] generated ${entries.length} entry(ies) for host=${host} in ${Date.now() - startedAt}ms`,
          );

          return new Response(xml, {
            headers: {
              "Content-Type": "application/xml",
              "Cache-Control": "public, max-age=3600",
            },
          });
        } catch (error) {
          // Surface the underlying error to dev/server logs so future failures
          // don't appear as a generic 500 with no stack.
          console.error("[sitemap.xml] generation failed", error);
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
