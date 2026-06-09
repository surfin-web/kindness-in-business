import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { logRouteError } from "@/lib/structured-logging";

// Inbox the contact form submissions should reach.
const LEAD_INBOX = "kindness@kindnessinbusiness.co.uk";

const utmValue = z.string().min(1).max(120).regex(/^[a-zA-Z0-9 _./:+-]+$/);

const LeadSchema = z.object({
  firstName: z.string().trim().max(80).optional().default(""),
  lastName: z.string().trim().max(80).optional().default(""),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(4000),
  consent: z.literal(true),
  utm: z
    .object({
      utm_source: utmValue.optional(),
      utm_medium: utmValue.optional(),
      utm_campaign: utmValue.optional(),
      utm_content: utmValue.optional(),
      utm_term: utmValue.optional(),
    })
    .strict()
    .optional()
    .default({}),
  ts: z.string().datetime().optional(),
});

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const requestId = Math.random().toString(36).substring(7);
        try {
          const payload = LeadSchema.parse(await request.json());
          console.log(`[api/lead] [${requestId}] lead routed to ${LEAD_INBOX}`, {
            hasName: Boolean(payload.firstName || payload.lastName),
            messageLength: payload.message.length,
            utmKeys: Object.keys(payload.utm),
            ts: payload.ts ?? new Date().toISOString(),
          });

          return Response.json(
            { ok: true, destination: LEAD_INBOX, requestId },
            { headers: { "X-Request-ID": requestId, "X-Lead-Inbox": LEAD_INBOX } },
          );
        } catch (error) {
          logRouteError(error, {
            path: "/api/lead",
            module: "src/routes/api/lead.ts",
            requestId,
          });
          return Response.json(
            { ok: false, error: "Invalid lead payload", requestId },
            { status: 400, headers: { "X-Request-ID": requestId } },
          );
        }
      },
    },
  },
});
