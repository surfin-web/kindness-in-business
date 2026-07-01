import { useLocale } from "@/i18n/context";

/**
 * Two-state language switch (EN ↔ PT). Renders a plain anchor that does a
 * full-page navigation across locales so SSR can swap the entire copy tree
 * on the server. Compact mode is used in the mobile header so it doesn't
 * crowd the menu/burger affordance.
 */
export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const otherLocale: "en" | "pt" = locale === "en" ? "pt" : "en";
  const otherHref = otherLocale === "en" ? "/" : "/pt";
  const otherLabel = otherLocale === "en" ? "EN" : "PT";
  const ariaLabel = otherLocale === "en" ? "Switch to English" : "Mudar para Português";

  return (
    <a
      href={otherHref}
      aria-label={ariaLabel}
      className={
        compact
          ? "inline-flex h-9 min-w-[2.25rem] items-center justify-center border border-border px-2 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:border-brass hover:text-brass transition-colors"
          : "inline-flex h-9 min-w-[2.25rem] items-center justify-center border border-border px-3 text-xs uppercase tracking-[0.22em] text-muted-foreground hover:border-brass hover:text-brass transition-colors"
      }
    >
      <span className="sr-only">{ariaLabel}: </span>
      <span>{otherLabel}</span>
    </a>
  );
}
