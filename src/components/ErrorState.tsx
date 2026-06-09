import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";
import { AlertCircle, RefreshCw, Home } from "lucide-react";
import { reportLovableError } from "@/lib/lovable-error-reporting";

interface ErrorStateProps {
  error: Error;
  reset: () => void;
}

export function ErrorState({ error, reset }: ErrorStateProps) {
  const router = useRouter();

  useEffect(() => {
    reportLovableError(error, { boundary: "global_error_boundary" });
    console.error("Global Error Boundary caught:", error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-12 text-center animate-in fade-in duration-700">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertCircle className="h-8 w-8" />
      </div>
      
      <h1 className="mb-3 text-3xl font-serif text-navy md:text-4xl">Something unexpected occurred</h1>
      
      <p className="mb-8 max-w-md text-muted-foreground leading-relaxed">
        We apologize for the inconvenience. The page could not be displayed. 
        Our team has been notified of the issue.
      </p>

      {typeof process !== 'undefined' && process.env.NODE_ENV === "development" && (
        <div className="mb-8 max-w-2xl overflow-auto rounded-lg bg-muted p-4 text-left text-xs font-mono">
          <p className="font-bold text-destructive mb-2">{error.name}: {error.message}</p>
          <pre className="whitespace-pre-wrap">{error.stack}</pre>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-medium text-white transition-all hover:bg-navy-deep active:scale-95"
        >
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
        
        <a
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-navy/20 bg-transparent px-6 py-3 text-sm font-medium text-navy transition-all hover:bg-navy/5 active:scale-95"
        >
          <Home className="h-4 w-4" />
          Return Home
        </a>
      </div>

      <div className="mt-12">
        <span className="brass-rule mb-4"></span>
        <p className="text-xs eyebrow">Kindness in Business Consulting</p>
      </div>
    </div>
  );
}
