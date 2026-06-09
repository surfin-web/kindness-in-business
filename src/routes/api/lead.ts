import { createFileRoute } from "@tanstack/react-router";
import nodemailer from "nodemailer";
import { z } from "zod";
import { logRouteError } from "@/lib/structured-logging";

// Inbox the contact form submissions should reach.
const LEAD_INBOX = "kindness@kindnessinbusiness.co.uk";

type LeadPayload = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  utm: Record<string, string | undefined>;
  ts?: string;
};

// Sends the lead as an email via SMTP (configured through env vars, see
// /opt/kindness-secrets/app.env on the server). Returns true if an email was
// sent. When SMTP is not configured it logs and returns false so the lead is
// never lost and the request still succeeds.
async function sendLeadEmail(payload: LeadPayload, requestId: string): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? "465");
  const to = process.env.LEAD_INBOX ?? LEAD_INBOX;

  if (!host || !user || !pass) {
    console.warn(`[api/lead] [${requestId}] SMTP not configured — email not sent`);
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const name = [payload.firstName, payload.lastName].filter(Boolean).join(" ").trim() || "(no name)";
  const submittedAt = payload.ts ?? new Date().toISOString();
  const utmEntries = Object.entries(payload.utm).filter(([, v]) => Boolean(v));
  const utmText = utmEntries.length
    ? utmEntries.map(([k, v]) => `${k}: ${v}`).join("\n")
    : "(none)";

  await transporter.sendMail({
    from: `"Kindness in Business" <${user}>`,
    to,
    replyTo: payload.email,
    subject: `New website enquiry — ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${payload.email}`,
      "",
      "Message:",
      payload.message,
      "",
      "UTM:",
      utmText,
      "",
      `Submitted: ${submittedAt}`,
      `Request ID: ${requestId}`,
    ].join("\n"),
  });

  return true;
}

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

          // Deliver the lead by email. A delivery failure must not lose the lead
          // nor fail the request — it is logged and the submission still succeeds.
          let emailSent = false;
          try {
            emailSent = await sendLeadEmail(payload, requestId);
            if (emailSent) console.log(`[api/lead] [${requestId}] email delivered to ${LEAD_INBOX}`);
          } catch (mailError) {
            console.error(`[api/lead] [${requestId}] email delivery failed`, mailError);
          }

          return Response.json(
            { ok: true, destination: LEAD_INBOX, requestId, emailSent },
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
