import { createFileRoute } from "@tanstack/react-router";
import nodemailer from "nodemailer";
import { z } from "zod";
import { logRouteError } from "@/lib/structured-logging";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeText } from "@/lib/sanitize";

const LEAD_INBOX = "kindness@kindnessinbusiness.co.uk";

const utmValue = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9 _./:+-]+$/);

const PartnerApplicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().min(5).max(40),
  country: z.string().trim().min(2).max(80),
  city: z.string().trim().min(2).max(80),
  preferredLanguage: z.enum(["English", "Portuguese", "Spanish", "Other"]),
  applyingAs: z.enum([
    "Individual",
    "Company",
    "Consultant",
    "Professional services firm",
    "Community or network owner",
  ]),
  interestedIn: z.enum([
    "Digital Certificate Partner",
    "Business Solutions Introducer",
    "Secure Platform Partner",
    "Not sure yet",
  ]),
  servesClients: z.enum(["Yes", "No"]),
  audience: z.array(z.string().trim().min(1).max(80)).min(1).max(8),
  registeredCompany: z.enum(["Yes", "No", "In progress"]),
  financialAuthorisation: z
    .enum(["Yes", "No", "I only want to introduce leads", "Not sure"])
    .optional(),
  message: z.string().trim().max(4000).optional().default(""),
  consent: z.literal(true),
  marketingConsent: z.boolean().optional().default(false),
  company_website: z.string().max(200).optional().default(""),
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
  source: z.literal("partner_programme").optional().default("partner_programme"),
});

type PartnerPayload = z.infer<typeof PartnerApplicationSchema>;

async function sendPartnerEmail(payload: PartnerPayload, requestId: string): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT ?? "465");
  const to = process.env.LEAD_INBOX ?? LEAD_INBOX;

  if (!host || !user || !pass) {
    console.warn(`[api/partner-application] [${requestId}] SMTP not configured`);
    return false;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const submittedAt = payload.ts ?? new Date().toISOString();
  const lines = [
    `Partner application — ${payload.fullName}`,
    "",
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Location: ${payload.city}, ${payload.country}`,
    `Preferred language: ${payload.preferredLanguage}`,
    `Applying as: ${payload.applyingAs}`,
    `Interested in: ${payload.interestedIn}`,
    `Serves Brazilian/international clients: ${payload.servesClients}`,
    `Audience: ${payload.audience.join(", ")}`,
    `Registered company: ${payload.registeredCompany}`,
    payload.financialAuthorisation
      ? `Financial authorisation: ${payload.financialAuthorisation}`
      : null,
    "",
    payload.message ? `Message:\n${payload.message}` : "Message: (none)",
    "",
    `Submitted: ${submittedAt}`,
    `Request ID: ${requestId}`,
    `Source: partner_programme`,
  ].filter(Boolean);

  await transporter.sendMail({
    from: `"Kindness in Business" <${user}>`,
    to,
    replyTo: payload.email,
    subject: `Partner programme application — ${payload.fullName}`,
    text: lines.join("\n"),
  });

  return true;
}

export const Route = createFileRoute("/api/partner-application")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const requestId = Math.random().toString(36).substring(7);
        const ip = getClientIp(request);
        const rate = checkRateLimit(`partner:${ip}`, { limit: 6, windowMs: 60_000 });
        if (!rate.allowed) {
          return Response.json(
            { ok: false, error: "Too many requests", requestId },
            {
              status: 429,
              headers: {
                "X-Request-ID": requestId,
                "Retry-After": String(rate.retryAfterSec ?? 60),
              },
            },
          );
        }
        try {
          const raw = await request.json();
          const payload = PartnerApplicationSchema.parse({
            ...raw,
            fullName: sanitizeText(String(raw?.fullName ?? ""), 120),
            message: sanitizeText(String(raw?.message ?? ""), 4000),
          });
          if (payload.company_website.trim()) {
            return Response.json({ ok: true, requestId, spam: true });
          }
          console.log(`[api/partner-application] [${requestId}] application received`, {
            interestedIn: payload.interestedIn,
            applyingAs: payload.applyingAs,
          });

          let emailSent = false;
          try {
            emailSent = await sendPartnerEmail(payload, requestId);
          } catch (mailError) {
            console.error(`[api/partner-application] [${requestId}] email failed`, mailError);
          }

          return Response.json(
            { ok: true, destination: LEAD_INBOX, requestId, emailSent },
            { headers: { "X-Request-ID": requestId } },
          );
        } catch (error) {
          logRouteError(error, {
            path: "/api/partner-application",
            module: "src/routes/api/partner-application.ts",
            requestId,
          });
          return Response.json(
            { ok: false, error: "Invalid application payload", requestId },
            { status: 400, headers: { "X-Request-ID": requestId } },
          );
        }
      },
    },
  },
});
