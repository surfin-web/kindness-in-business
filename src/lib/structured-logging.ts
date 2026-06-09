/**
 * Structured logging helper for consistent error diagnostics in production.
 * 
 * Outputs JSON-shaped logs that include the request path, route module name,
 * timestamp, and full stack trace — making it easy to filter and trace 
 * route failures in log aggregators.
 */

interface LogContext {
  path?: string;
  module?: string;
  requestId?: string;
  [key: string]: unknown;
}

export interface StructuredErrorLog {
  level: "error" | "warn" | "info";
  timestamp: string;
  message: string;
  name?: string;
  stack?: string;
  path?: string;
  module?: string;
  requestId?: string;
  context?: Record<string, unknown>;
}

/**
 * Log a route or runtime error in a consistent, parseable format.
 */
export function logRouteError(
  error: unknown,
  context: LogContext = {}
): StructuredErrorLog {
  const err = error instanceof Error ? error : new Error(String(error));
  const { path, module, requestId, ...rest } = context;

  const entry: StructuredErrorLog = {
    level: "error",
    timestamp: new Date().toISOString(),
    message: err.message,
    name: err.name,
    stack: err.stack,
    path,
    module,
    requestId,
    context: Object.keys(rest).length > 0 ? rest : undefined,
  };

  // Single-line structured output for log aggregators to parse.
  console.error(`[ROUTE_ERROR]`, JSON.stringify(entry));
  return entry;
}

/**
 * Log a structured warn-level event for non-fatal route issues.
 */
export function logRouteWarning(
  message: string,
  context: LogContext = {}
): void {
  const { path, module, requestId, ...rest } = context;
  const entry = {
    level: "warn" as const,
    timestamp: new Date().toISOString(),
    message,
    path,
    module,
    requestId,
    context: Object.keys(rest).length > 0 ? rest : undefined,
  };
  console.warn(`[ROUTE_WARN]`, JSON.stringify(entry));
}
