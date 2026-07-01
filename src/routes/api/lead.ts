import { createFileRoute } from "@tanstack/react-router";
import nodemailer from "nodemailer";
import { z } from "zod";
import { logRouteError } from "@/lib/structured-logging";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { sanitizeText } from "@/lib/sanitize";

// Inbox the contact form submissions should reach.
const LEAD_INBOX = "kindness@kindnessinbusiness.co.uk";

type LeadPayload = {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
  utm: Record<string, string | undefined>;
  ts?: string;
  source?: "contact" | "kindness_conversation";
  reflectionPath?: string;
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

  const name =
    [payload.firstName, payload.lastName].filter(Boolean).join(" ").trim() || "(no name)";
  const submittedAt = payload.ts ?? new Date().toISOString();
  const utmEntries = Object.entries(payload.utm).filter(([, v]) => Boolean(v));
  const utmText = utmEntries.length
    ? utmEntries.map(([k, v]) => `${k}: ${v}`).join("\n")
    : "(none)";

  // 1) Notify the business inbox of the new enquiry.
  await transporter.sendMail({
    from: `"Kindness in Business" <${user}>`,
    to,
    replyTo: payload.email,
    subject:
      payload.source === "kindness_conversation"
        ? `Kindness Conversation reflection — ${payload.reflectionPath ?? "general"}`
        : `New website enquiry — ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${payload.email}`,
      payload.source === "kindness_conversation" ? `Source: Kindness Conversation` : null,
      payload.reflectionPath ? `Reflection path: ${payload.reflectionPath}` : null,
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

  // 2) Auto-reply / confirmation to the person who wrote in. A failure here is
  //    non-fatal: the enquiry has already reached the inbox.
  try {
    const firstName = payload.firstName?.trim() || "there";
    const replyText = [
      `Dear ${firstName},`,
      "",
      "Thank you for reaching out to Kindness in Business Consulting. Your message has arrived with us and a member of our team will respond personally, usually within one business day.",
      "",
      "For your reference, this is what you sent:",
      `“${payload.message}”`,
      "",
      "If your enquiry is time-sensitive, you are welcome to reach us on WhatsApp at +44 7454 581866.",
      "",
      "With warm regards,",
      "Kindness in Business Consulting",
      "London · kindness@kindnessinbusiness.co.uk",
    ].join("\n");

    const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const replyHtml = `
<div style="font-family:Georgia,'Times New Roman',serif;color:#1a2238;line-height:1.6;max-width:560px;margin:0 auto;padding:8px 4px">
  <p style="font-size:18px;margin:0 0 16px">Dear ${esc(firstName)},</p>
  <p style="margin:0 0 16px">Thank you for reaching out to <strong>Kindness in Business Consulting</strong>. Your message has arrived with us and a member of our team will respond personally, usually within one business day.</p>
  <p style="margin:0 0 8px;color:#6b7280;font-size:13px;letter-spacing:.04em;text-transform:uppercase">For your reference</p>
  <blockquote style="margin:0 0 16px;padding:12px 16px;border-left:3px solid #b08d57;background:#faf8f4;color:#374151;font-style:italic">${esc(payload.message)}</blockquote>
  <p style="margin:0 0 16px">If your enquiry is time-sensitive, you are welcome to reach us on <a href="https://wa.me/447454581866" style="color:#1a2238">WhatsApp</a> at +44 7454 581866.</p>
  <p style="margin:24px 0 0">With warm regards,<br/><strong>Kindness in Business Consulting</strong><br/>
  <span style="color:#6b7280;font-size:13px">London · <a href="mailto:kindness@kindnessinbusiness.co.uk" style="color:#1a2238">kindness@kindnessinbusiness.co.uk</a></span></p>
</div>`.trim();

    await transporter.sendMail({
      from: `"Kindness in Business Consulting" <${user}>`,
      to: payload.email,
      replyTo: user,
      subject: "Thank you for reaching out to Kindness in Business",
      text: replyText,
      html: replyHtml,
    });
    console.log(`[api/lead] [${requestId}] auto-reply sent`);
  } catch (replyError) {
    console.error(`[api/lead] [${requestId}] auto-reply failed`, replyError);
  }

  return true;
}

const utmValue = z
  .string()
  .min(1)
  .max(120)
  .regex(/^[a-zA-Z0-9 _./:+-]+$/);

const LeadSchema = z.object({
  firstName: z.string().trim().max(80).optional().default(""),
  lastName: z.string().trim().max(80).optional().default(""),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(4000),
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
  source: z.enum(["contact", "kindness_conversation"]).optional().default("contact"),
  reflectionPath: z.string().trim().max(120).optional(),
});

export const Route = createFileRoute("/api/lead")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        const requestId = Math.random().toString(36).substring(7);
        const ip = getClientIp(request);
        const rate = checkRateLimit(`lead:${ip}`, { limit: 8, windowMs: 60_000 });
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
          const payload = LeadSchema.parse({
            ...raw,
            firstName: sanitizeText(String(raw?.firstName ?? ""), 80),
            lastName: sanitizeText(String(raw?.lastName ?? ""), 80),
            message: sanitizeText(String(raw?.message ?? ""), 4000),
          });
          if (payload.company_website.trim()) {
            return Response.json({ ok: true, requestId, spam: true });
          }
          console.log(`[api/lead] [${requestId}] lead routed to ${LEAD_INBOX}`, {
            hasName: Boolean(payload.firstName || payload.lastName),
            messageLength: payload.message.length,
            utmKeys: Object.keys(payload.utm),
            marketingConsent: payload.marketingConsent,
            ts: payload.ts ?? new Date().toISOString(),
          });

          // Deliver the lead by email. A delivery failure must not lose the lead
          // nor fail the request — it is logged and the submission still succeeds.
          let emailSent = false;
          try {
            emailSent = await sendLeadEmail(payload, requestId);
            if (emailSent)
              console.log(`[api/lead] [${requestId}] email delivered to ${LEAD_INBOX}`);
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
