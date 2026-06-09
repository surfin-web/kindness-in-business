import React from "react";
import { ErrorState } from "./ErrorState";
import { reportLovableError } from "@/lib/lovable-error-reporting";

interface State {
  error: Error | null;
}

/**
 * Top-level class-based error boundary that catches render-time errors
 * thrown anywhere in the React tree (including those that bypass
 * TanStack Router's per-route errorComponent during the initial render).
 * Logs the full stack trace to the console for fast browser inspection.
 */
export class GlobalErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Full, non-truncated stack for browser DevTools.
    // eslint-disable-next-line no-console
    console.error("[GLOBAL_ERROR_BOUNDARY]", {
      name: error.name,
      message: error.message,
      stack: error.stack,
      componentStack: info.componentStack,
      url: typeof window !== "undefined" ? window.location.href : "ssr",
      ts: new Date().toISOString(),
    });
    reportLovableError(error, {
      boundary: "global_error_boundary",
      componentStack: info.componentStack,
    });
  }

  reset = () => this.setState({ error: null });

  render() {
    if (this.state.error) {
      return <ErrorState error={this.state.error} reset={this.reset} />;
    }
    return this.props.children;
  }
}
