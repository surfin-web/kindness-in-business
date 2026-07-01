/** Strip control chars and trim — server-side input hygiene. */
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
