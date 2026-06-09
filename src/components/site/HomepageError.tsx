import { ErrorState } from "@/components/ErrorState";

export function HomepageError({ error, reset }: { error: Error; reset: () => void }) {
  console.error("[route:/] homepage route error", error);
  return <ErrorState error={error} reset={reset} />;
}
