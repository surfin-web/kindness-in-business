import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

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
        try {
          const payload = LeadSchema.parse(await request.json());
          console.log("[api/lead] validated placeholder lead", {
            hasName: Boolean(payload.firstName || payload.lastName),
            hasMessage: payload.message.length > 0,
            utmKeys: Object.keys(payload.utm),
          });

          return Response.json({ ok: true, destination: "placeholder_crm_queue" });
        } catch (error) {
          console.error("[api/lead] validation failed", error);
          return Response.json({ ok: false, error: "Invalid lead payload" }, { status: 400 });
        }
      },
    },
  },
});