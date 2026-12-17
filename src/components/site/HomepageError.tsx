import { ErrorState } from "@/components/ErrorState";

export function HomepageError({ error, reset }: { error: unknown; reset: () => void }) {
  console.error("[route:/] homepage route error", error);
  return <ErrorState error={error} reset={reset} />;
}
