import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { HttpError, jsonResponse, newRequestId, readJsonBody } from "@/lib/http";
import { getMailConfig, getTransporter, isAutoReplyEnabled, type MailConfig } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { safeGreetingName, sanitizeText, singleLine } from "@/lib/sanitize";
import { logRouteError } from "@/lib/structured-logging";

const utmValue = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9 _./:+-]+$/);

/** Contract shared by the contact form and The Kindness Conversation. */
const LeadSchema = z.object({
  firstName: z.string().trim().max(80).optional().default(""),
  lastName: z.string().trim().max(80).optional().default(""),
  email: z.email().trim().max(254),
  message: z.string().trim().min(10).max(4000),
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
  source: z.enum(["contact", "kindness_conversation"]).optional().default("contact"),
  reflectionPath: z.string().trim().max(120).optional(),
});

type LeadPayload = z.infer<typeof LeadSchema>;

/** Notify the business inbox. The visitor's message only ever goes to the inbox. */
async function sendLeadToInbox(config: MailConfig, lead: LeadPayload, requestId: string) {
  const name = singleLine([lead.firstName, lead.lastName].filter(Boolean).join(" "), 160);
  const utmEntries = Object.entries(lead.utm).filter(([, v]) => Boolean(v));
  const isConversation = lead.source === "kindness_conversation";
  const reflection = lead.reflectionPath ? singleLine(lead.reflectionPath, 120) : undefined;

  await getTransporter(config).sendMail({
    from: { name: "Kindness in Business", address: config.from },
    to: config.inbox,
    replyTo: lead.email,
    subject: isConversation
      ? `Kindness Conversation reflection — ${reflection ?? "general"}`
      : `New website enquiry — ${name || "(no name)"}`,
    text: [
      `Name: ${name || "(no name)"}`,
      `Email: ${lead.email}`,
      isConversation ? "Source: Kindness Conversation" : null,
      reflection ? `Reflection path: ${reflection}` : null,
      `Marketing consent: ${lead.marketingConsent ? "yes" : "no"}`,
      "",
      "Message:",
      lead.message,
      "",
      "UTM:",
      utmEntries.length ? utmEntries.map(([k, v]) => `${k}: ${v}`).join("\n") : "(none)",
      "",
      `Submitted: ${lead.ts ?? new Date().toISOString()}`,
      `Request ID: ${requestId}`,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });
}

/**
 * Optional confirmation to the visitor (LEAD_AUTOREPLY=true).
 * Fixed wording only: nothing the visitor typed is echoed except a name that
 * passes safeGreetingName(), so the endpoint cannot be used to relay
 * attacker-written content from the company's mailbox. At most one per
 * recipient address per 24h.
 */
async function sendAutoReply(config: MailConfig, lead: LeadPayload, requestId: string) {
  const perRecipient = checkRateLimit(`autoreply:${lead.email.toLowerCase()}`, {
    limit: 1,
    windowMs: 24 * 60 * 60 * 1000,
  });
  if (!perRecipient.allowed) return;

  const name = safeGreetingName(lead.firstName);
  const greeting = name ? `Dear ${name},` : "Hello,";
  const text = [
    greeting,
    "",
    "Thank you for reaching out to Kindness in Business Consulting. Your message has arrived and a member of our team will respond personally, usually within one business day.",
    "",
    "If you did not contact us, you can safely ignore this email.",
    "",
    "With warm regards,",
    "Kindness in Business Consulting",
    "London",
  ].join("\n");

  try {
    await getTransporter(config).sendMail({
      from: { name: "Kindness in Business Consulting", address: config.from },
      to: lead.email,
      subject: "Thank you for reaching out to Kindness in Business",
      text,
    });
  } catch (error) {
    // Non-fatal: the enquiry already reached the inbox.
    console.error(`[api/lead] [${requestId}] auto-reply failed`, error);
  }
}

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const requestId = newRequestId();
        const rate = checkRateLimit(`lead:${getClientIp(request)}`, { limit: 8, windowMs: 60_000 });
        if (!rate.allowed) {
          return jsonResponse({ ok: false, error: "Too many requests" }, 429, requestId, {
            "Retry-After": String(rate.retryAfterSec ?? 60),
          });
        }

        let lead: LeadPayload;
        try {
          const raw = (await readJsonBody(request)) as Record<string, unknown> | null;
          lead = LeadSchema.parse({
            ...raw,
            firstName: singleLine(String(raw?.firstName ?? ""), 80),
            lastName: singleLine(String(raw?.lastName ?? ""), 80),
            message: sanitizeText(String(raw?.message ?? ""), 4000),
          });
        } catch (error) {
          const status = error instanceof HttpError ? error.status : 400;
          logRouteError(error, { path: "/api/lead", module: "src/routes/api/lead.ts", requestId });
          return jsonResponse({ ok: false, error: "Invalid lead payload" }, status, requestId);
        }

        if (lead.company_website.trim()) {
          // Honeypot hit: answer like a success so bots learn nothing.
          return jsonResponse({ ok: true, emailSent: false }, 200, requestId);
        }

        // Log metadata only — never the visitor's name, email or message.
        console.log(`[api/lead] [${requestId}] lead received`, {
          source: lead.source,
          messageLength: lead.message.length,
          utmKeys: Object.keys(lead.utm),
          marketingConsent: lead.marketingConsent,
        });

        const config = getMailConfig();
        if (!config) {
          console.warn(`[api/lead] [${requestId}] SMTP not configured — email not sent`);
          return jsonResponse({ ok: true, emailSent: false }, 200, requestId);
        }

        let emailSent = false;
        try {
          await sendLeadToInbox(config, lead, requestId);
          emailSent = true;
        } catch (error) {
          // Delivery failure must not fail the visitor's submission.
          console.error(`[api/lead] [${requestId}] inbox delivery failed`, error);
        }

        if (emailSent && isAutoReplyEnabled()) {
          await sendAutoReply(config, lead, requestId);
        }

        return jsonResponse({ ok: true, emailSent }, 200, requestId);
      },
    },
  },
});
