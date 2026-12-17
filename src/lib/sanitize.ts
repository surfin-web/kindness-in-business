/** Strip control chars (keeps \n and \r for multi-line text) and trim. */
export function sanitizeText(input: string, maxLen: number): string {
  return (
    input
      // Intentional: strip ASCII control characters from user input
      // eslint-disable-next-line no-control-regex -- security sanitization
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
      .trim()
      .slice(0, maxLen)
  );
}

/**
 * Collapse to a single line. Use for any user value placed in an email
 * header (Subject, display names): a CR/LF there is a header-injection vector.
 */
export function singleLine(input: string, maxLen: number): string {
  return sanitizeText(input.replace(/[\r\n\u2028\u2029]+/g, " "), maxLen).replace(/\s{2,}/g, " ");
}

/**
 * Decide whether a submitted first name is safe to print in the automatic
 * confirmation email ("Dear <name>,").
 *
 * That email goes to an address typed by an anonymous visitor, so anything
 * echoed into it can be abused to send attacker-written text (links,
 * "click here", phone numbers) from the company's own mailbox.
 *
 * Return the name to print, or null to fall back to a generic greeting.
 */
export function safeGreetingName(firstName: string): string | null {
  // TODO(human): decide which names are safe to echo back. Until then the
  // greeting is always generic ("Hello,"), which is the safest behaviour.
  void firstName;
  return null;
}
