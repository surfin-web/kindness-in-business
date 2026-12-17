/**
 * In-memory fixed-window rate limiter for the public form endpoints.
 *
 * Scope: a single Node process. That is enough for this site (one container);
 * if it is ever scaled horizontally, move the store to Redis or similar.
 */

type Bucket = { count: number; resetAt: number };

const store = new Map<string, Bucket>();

/** Upper bound on tracked keys, so a flood of unique keys cannot exhaust memory. */
const MAX_KEYS = 10_000;
const SWEEP_INTERVAL_MS = 30_000;
let lastSweep = 0;

function sweepExpired(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS && store.size < MAX_KEYS) return;
  lastSweep = now;
  for (const [key, bucket] of store) {
    if (now >= bucket.resetAt) store.delete(key);
  }
}

/**
 * Resolve the client IP used as the rate-limit key.
 *
 * Which header can be trusted depends on the hosting topology, so it is
 * configured, never guessed from client input:
 *   - TRUSTED_IP_HEADER=cf-connecting-ip  → behind Cloudflare (origin locked to Cloudflare IPs)
 *   - TRUSTED_IP_HEADER=x-real-ip         → behind nginx/Caddy that sets it
 *   - unset → the RIGHT-most X-Forwarded-For hop, i.e. the address seen by the
 *     nearest proxy. The left-most hop is client-controlled and must not be used.
 */
export function getClientIp(request: Request): string {
  const trustedHeader = process.env.TRUSTED_IP_HEADER?.trim().toLowerCase();
  if (trustedHeader) {
    return request.headers.get(trustedHeader)?.split(",")[0]?.trim() || "unknown";
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    return hops.at(-1) ?? "unknown";
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function checkRateLimit(
  key: string,
  { limit = 12, windowMs = 60_000 }: { limit?: number; windowMs?: number } = {},
): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  sweepExpired(now);

  const bucket = store.get(key);
  if (!bucket || now >= bucket.resetAt) {
    // Fail closed when the table is full of live keys (likely an attack).
    if (!bucket && store.size >= MAX_KEYS) {
      return { allowed: false, retryAfterSec: Math.ceil(SWEEP_INTERVAL_MS / 1000) };
    }
    store.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (bucket.count >= limit) {
    return { allowed: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  bucket.count += 1;
  return { allowed: true };
}

/** Test helper. */
export function __resetRateLimitStore() {
  store.clear();
  lastSweep = 0;
}
