import { createContext, useContext, useEffect, type ReactNode } from "react";

export type Locale = "en" | "pt";

export const LOCALES: readonly Locale[] = ["en", "pt"] as const;

export const LocaleContext = createContext<Locale>("en");

/**
 * Wraps a route subtree so every descendant component can call `useLocale()`
 * to know which language it's being rendered in. Routes set this once at the
 * top of their tree; individual components don't need to thread the locale
 * through props.
 */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en-GB";
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/**
 * Convert an English path (the canonical) to the active locale's path.
 * EN routes keep their original path; PT-BR routes are prefixed with `/pt`.
 *
 * Anchor links (e.g. `#about`) are left untouched — they're page-internal,
 * not route changes, so they remain the same in any locale.
 */
export function localizedPath(path: string, locale: Locale): string {
  if (locale === "en") return path;
  if (
    path.startsWith("#") ||
    path.startsWith("http") ||
    path.startsWith("mailto:") ||
    path.startsWith("tel:")
  ) {
    return path;
  }
  if (path === "/") return "/pt";
  return `/pt${path}`;
}

export function useLocalizedPath(path: string): string {
  return localizedPath(path, useLocale());
}
