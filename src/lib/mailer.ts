import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";

/**
 * Outbound email for the contact and partner forms.
 * Credentials come only from runtime environment variables (never from the repo).
 */

export const DEFAULT_LEAD_INBOX = "kindness@kindnessinbusiness.co.uk";

export type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  inbox: string;
};

/** Returns null when SMTP is not configured; callers then skip sending. */
export function getMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT ?? "465");
  return {
    host,
    port,
    secure: port === 465,
    user,
    pass,
    from: process.env.SMTP_FROM?.trim() || user,
    inbox: process.env.LEAD_INBOX?.trim() || DEFAULT_LEAD_INBOX,
  };
}

/** The confirmation email to the visitor is opt-in (LEAD_AUTOREPLY=true). */
export function isAutoReplyEnabled(): boolean {
  return process.env.LEAD_AUTOREPLY === "true";
}

let cached: { key: string; transporter: Transporter } | undefined;

export function getTransporter(config: MailConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.user}`;
  if (!cached || cached.key !== key) {
    cached = {
      key,
      transporter: nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        // STARTTLS is mandatory on non-465 ports: never send credentials in clear text.
        requireTLS: !config.secure,
        auth: { user: config.user, pass: config.pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      }),
    };
  }
  return cached.transporter;
}
