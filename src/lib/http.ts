/**
 * Small HTTP helpers shared by the /api/* server routes.
 * Server-only usage: imported exclusively from route `server.handlers`.
 */

/** Hard cap for JSON request bodies. The real forms send < 6 KB. */
export const MAX_JSON_BYTES = 32 * 1024;

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export function newRequestId(): string {
  return crypto.randomUUID();
}

/**
 * Read and parse a JSON body without ever buffering more than `maxBytes`.
 *
 * - Requires `Content-Type: application/json`. Besides rejecting junk, this
 *   blocks cross-site HTML form posts (they cannot send JSON without a CORS
 *   preflight, which this API never grants).
 * - Rejects early on an oversized `Content-Length`, and also enforces the cap
 *   while streaming, for chunked bodies that declare no length.
 */
export async function readJsonBody(
  request: Request,
  maxBytes: number = MAX_JSON_BYTES,
): Promise<unknown> {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    throw new HttpError(415, "Unsupported content type");
  }

  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) {
    throw new HttpError(413, "Payload too large");
  }

  const reader = request.body?.getReader();
  if (!reader) throw new HttpError(400, "Empty body");

  const chunks: Uint8Array[] = [];
  let received = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    received += value.byteLength;
    if (received > maxBytes) {
      await reader.cancel();
      throw new HttpError(413, "Payload too large");
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(received);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    throw new HttpError(400, "Invalid JSON");
  }
}

/** JSON response that is never cached and always carries the request id. */
export function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  requestId: string,
  headers: Record<string, string> = {},
): Response {
  return Response.json(
    { ...body, requestId },
    {
      status,
      headers: { "Cache-Control": "no-store", "X-Request-ID": requestId, ...headers },
    },
  );
}
