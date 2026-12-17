import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { HttpError, jsonResponse, newRequestId, readJsonBody } from "@/lib/http";
import { getMailConfig, getTransporter } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeText, singleLine } from "@/lib/sanitize";
import { logRouteError } from "@/lib/structured-logging";

const utmValue = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9 _./:+-]+$/);

/** Contract of the Partner Programme application form. */
const PartnerApplicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.email().trim().max(254),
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
  /** Honeypot: hidden from humans; bots that fill it are silently dropped. */
  company_website: z.string().max(200).optional().default(""),
  utm: z
    .strictObject({
      utm_source: utmValue.optional(),
      utm_medium: utmValue.optional(),
      utm_campaign: utmValue.optional(),
      utm_content: utmValue.optional(),
      utm_term: utmValue.optional(),
    })
    .optional()
    .default({}),
  ts: z.iso.datetime().optional(),
  source: z.literal("partner_programme").optional().default("partner_programme"),
});

type PartnerPayload = z.infer<typeof PartnerApplicationSchema>;

export const Route = createFileRoute("/api/partner-application")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const requestId = newRequestId();
        const rate = checkRateLimit(`partner:${getClientIp(request)}`, {
          limit: 6,
          windowMs: 60_000,
        });
        if (!rate.allowed) {
          return jsonResponse({ ok: false, error: "Too many requests" }, 429, requestId, {
            "Retry-After": String(rate.retryAfterSec ?? 60),
          });
        }

        let application: PartnerPayload;
        try {
          const raw = (await readJsonBody(request)) as Record<string, unknown> | null;
          application = PartnerApplicationSchema.parse({
            ...raw,
            fullName: singleLine(String(raw?.fullName ?? ""), 120),
            phone: singleLine(String(raw?.phone ?? ""), 40),
            country: singleLine(String(raw?.country ?? ""), 80),
            city: singleLine(String(raw?.city ?? ""), 80),
            message: sanitizeText(String(raw?.message ?? ""), 4000),
          });
        } catch (error) {
          const status = error instanceof HttpError ? error.status : 400;
          logRouteError(error, {
            path: "/api/partner-application",
            module: "src/routes/api/partner-application.ts",
            requestId,
          });
          return jsonResponse(
            { ok: false, error: "Invalid application payload" },
            status,
            requestId,
          );
        }

        if (application.company_website.trim()) {
          return jsonResponse({ ok: true, emailSent: false }, 200, requestId);
        }

        console.log(`[api/partner-application] [${requestId}] application received`, {
          interestedIn: application.interestedIn,
          applyingAs: application.applyingAs,
        });

        const config = getMailConfig();
        if (!config) {
          console.warn(`[api/partner-application] [${requestId}] SMTP not configured`);
          return jsonResponse({ ok: true, emailSent: false }, 200, requestId);
        }

        const a = application;
        const lines = [
          `Partner application — ${a.fullName}`,
          "",
          `Name: ${a.fullName}`,
          `Email: ${a.email}`,
          `Phone: ${a.phone}`,
          `Location: ${a.city}, ${a.country}`,
          `Preferred language: ${a.preferredLanguage}`,
          `Applying as: ${a.applyingAs}`,
          `Interested in: ${a.interestedIn}`,
          `Serves Brazilian/international clients: ${a.servesClients}`,
          `Audience: ${a.audience.map((x) => singleLine(x, 80)).join(", ")}`,
          `Registered company: ${a.registeredCompany}`,
          a.financialAuthorisation ? `Financial authorisation: ${a.financialAuthorisation}` : null,
          `Marketing consent: ${a.marketingConsent ? "yes" : "no"}`,
          "",
          a.message ? `Message:\n${a.message}` : "Message: (none)",
          "",
          `Submitted: ${a.ts ?? new Date().toISOString()}`,
          `Request ID: ${requestId}`,
          "Source: partner_programme",
        ].filter((line) => line !== null);

        let emailSent = false;
        try {
          await getTransporter(config).sendMail({
            from: { name: "Kindness in Business", address: config.from },
            to: config.inbox,
            replyTo: a.email,
            subject: `Partner programme application — ${a.fullName}`,
            text: lines.join("\n"),
          });
          emailSent = true;
        } catch (error) {
          console.error(`[api/partner-application] [${requestId}] email failed`, error);
        }

        return jsonResponse({ ok: true, emailSent }, 200, requestId);
      },
    },
  },
});
