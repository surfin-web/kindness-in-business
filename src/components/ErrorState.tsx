import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { AlertTriangle, RefreshCw, Home, Mail } from "lucide-react";

interface ErrorStateProps {
  /** Anything can be thrown in JS; the router types it as `unknown`. */
  error: unknown;
  reset: () => void;
  title?: string;
  message?: string;
}

function toError(value: unknown): Error {
  return value instanceof Error ? value : new Error(String(value));
}

export function ErrorState({
  error: thrown,
  reset,
  title = "An Unexpected Departure",
  message = "The request could not be completed as intended. Our systems have logged this occurrence for review.",
}: ErrorStateProps) {
  const router = useRouter();
  const error = toError(thrown);

  useEffect(() => {
    // Consistent logging format for monitoring
    const timestamp = new Date().toISOString();
    const errorLog = {
      timestamp,
      boundary: "global_error_boundary",
      message: error.message,
      name: error.name,
      stack: error.stack,
      url: typeof window !== "undefined" ? window.location.href : "server-side",
    };

    console.error(`[CRITICAL_ERROR]`, errorLog);
    // Depend on the thrown value: `error` is re-created when a non-Error was thrown.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thrown]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-background px-6 py-12 text-center animate-in fade-in duration-700">
      <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-navy/5 text-navy/40">
        <AlertTriangle className="h-10 w-10" />
      </div>

      <div className="max-w-md">
        <h1 className="mb-4 font-serif text-3xl italic text-navy sm:text-4xl">{title}</h1>
        <p className="mb-8 text-muted-foreground leading-relaxed">{message}</p>

        {/* Technical details are shown only in local development, never in production. */}
        {import.meta.env.DEV && (
          <div className="mb-8 max-w-2xl overflow-auto rounded-lg bg-red-50 p-4 text-left text-xs font-mono text-red-800 border border-red-100 space-y-2">
            <div>
              <p className="font-bold text-[10px] uppercase tracking-widest opacity-60">Error</p>
              <p className="font-bold break-all">
                {error.name}: {error.message || "(no message)"}
              </p>
            </div>
            {typeof window !== "undefined" && (
              <div>
                <p className="font-bold text-[10px] uppercase tracking-widest opacity-60">Route</p>
                <p className="break-all">
                  {window.location.pathname}
                  {window.location.search}
                  {window.location.hash}
                </p>
                <p className="break-all opacity-70">{window.location.href}</p>
              </div>
            )}
            {(() => {
              const anyErr = error as unknown as {
                status?: number;
                statusText?: string;
                response?: { status?: number; statusText?: string; url?: string };
                url?: string;
                cause?: unknown;
              };
              const status = anyErr.status ?? anyErr.response?.status;
              const statusText = anyErr.statusText ?? anyErr.response?.statusText;
              const failingUrl = anyErr.url ?? anyErr.response?.url;
              if (!status && !failingUrl && !anyErr.cause) return null;
              return (
                <div>
                  <p className="font-bold text-[10px] uppercase tracking-widest opacity-60">
                    Failed Request
                  </p>
                  {status && (
                    <p>
                      HTTP {status} {statusText ?? ""}
                    </p>
                  )}
                  {failingUrl && <p className="break-all">{failingUrl}</p>}
                  {anyErr.cause != null && (
                    <p className="break-all">
                      cause:{" "}
                      {String((anyErr.cause as { message?: string }).message ?? anyErr.cause)}
                    </p>
                  )}
                </div>
              );
            })()}
            <div>
              <p className="font-bold text-[10px] uppercase tracking-widest opacity-60">
                User Agent
              </p>
              <p className="break-all opacity-70">
                {typeof navigator !== "undefined" ? navigator.userAgent : "n/a"}
              </p>
            </div>
            <div>
              <p className="font-bold text-[10px] uppercase tracking-widest opacity-60">Stack</p>
              <pre className="whitespace-pre-wrap opacity-80">
                {error.stack?.split("\n").slice(0, 8).join("\n") ?? "(no stack)"}
              </pre>
            </div>
          </div>
        )}

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-navy px-8 py-3 text-sm font-medium text-white transition-all hover:bg-navy-deep active:scale-95 sm:w-auto"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>

          <a
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-navy/20 bg-transparent px-8 py-3 text-sm font-medium text-navy transition-all hover:bg-navy/5 active:scale-95 sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Return Home
          </a>
        </div>

        <div className="mt-12 flex flex-col items-center gap-2 text-xs text-muted-foreground uppercase tracking-widest">
          <a
            href="mailto:kindness@kindnessinbusiness.co.uk"
            className="flex items-center gap-2 transition-colors hover:text-navy"
          >
            <Mail className="h-3 w-3" />
            Report Issue
          </a>
          <span className="brass-rule mt-4 opacity-30"></span>
          <p className="mt-2 eyebrow italic opacity-60">Kindness in Business Consulting</p>
        </div>
      </div>
    </div>
  );
}
