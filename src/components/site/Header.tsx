import React, { useEffect, useState, useCallback } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X, MessageCircle } from "lucide-react";
import { WordMark } from "./WordMark";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { localizedPath, useLocale, type Locale } from "@/i18n/context";
import { LangSwitch } from "./LangSwitch";

type NavItem =
  | { kind: "anchor"; href: string; label: string }
  | { kind: "route"; path: string; label: string };

const COPY = {
  en: {
    nav: [
      { kind: "route", path: "/about", label: "About" },
      { kind: "route", path: "/advisory", label: "Advisory" },
      { kind: "route", path: "/digital-trust", label: "Digital Trust" },
      { kind: "route", path: "/partner-programme", label: "Partner Programme" },
      { kind: "route", path: "/the-kindness-conversation", label: "Kindness Conversation" },
      { kind: "route", path: "/contact", label: "Contact" },
    ] satisfies NavItem[],
    skip: "Skip to main content",
    whatsappAria: "Continue on WhatsApp",
    cta: "Book a conversation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primaryNav: "Primary",
    mobileNav: "Mobile",
  },
  pt: {
    nav: [
      { kind: "route", path: "/about", label: "Sobre" },
      { kind: "route", path: "/advisory", label: "Assessoria" },
      { kind: "route", path: "/digital-trust", label: "Confiança Digital" },
      { kind: "route", path: "/partner-programme", label: "Programa de Parceiros" },
      { kind: "route", path: "/the-kindness-conversation", label: "Kindness Conversation" },
      { kind: "route", path: "/contact", label: "Contato" },
    ] satisfies NavItem[],
    skip: "Pular para o conteúdo principal",
    whatsappAria: "Continuar pelo WhatsApp",
    cta: "Agendar uma conversa",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    primaryNav: "Principal",
    mobileNav: "Móvel",
  },
} as const;

function anchorHref(href: string, locale: Locale, isHome: boolean) {
  if (!href.startsWith("#") || isHome) return href;
  return `${localizedPath("/", locale)}${href}`;
}

function NavLink({
  item,
  className,
  onClick,
  locale,
  isHome,
}: {
  item: NavItem;
  className: string;
  onClick?: () => void;
  locale: Locale;
  isHome: boolean;
}) {
  if (item.kind === "route") {
    return (
      <Link to={localizedPath(item.path, locale) as never} className={className} onClick={onClick}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={anchorHref(item.href, locale, isHome)} className={className} onClick={onClick}>
      {item.label}
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const locale = useLocale();
  const t = COPY[locale];
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/" || pathname === "/pt";

  const onScroll = useCallback(() => setScrolled(window.scrollY > 12), []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  const linkClass =
    "text-sm text-muted-foreground hover:text-foreground transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brass hover:after:w-full after:transition-all";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10 lg:py-5">
        <WordMark tone="light" />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-card focus:p-4 focus:text-foreground focus:border focus:border-brass"
        >
          {t.skip}
        </a>

        <nav aria-label={t.primaryNav} className="hidden lg:flex items-center gap-3 xl:gap-7">
          {t.nav.map((n) => (
            <NavLink
              key={n.label}
              item={n}
              className={`${linkClass} text-xs xl:text-sm whitespace-nowrap`}
              locale={locale}
              isHome={isHome}
            />
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LangSwitch />
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location: "header" })}
            aria-label={t.whatsappAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-brass hover:text-brass transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <Link
            to={localizedPath("/contact", locale) as never}
            onClick={() => trackContactCtaClick("header")}
            className="inline-flex items-center bg-foreground px-5 py-2.5 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors"
          >
            {t.cta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch compact />
          <button
            className="inline-flex h-10 w-10 items-center justify-center text-foreground"
            aria-label={open ? t.menuClose : t.menuOpen}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            type="button"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav aria-label={t.mobileNav} className="flex flex-col px-6 py-4">
            {t.nav.map((n) => (
              <NavLink
                key={n.label}
                item={n}
                className="py-3 text-sm text-muted-foreground border-b border-border/60 last:border-0"
                onClick={() => setOpen(false)}
                locale={locale}
                isHome={isHome}
              />
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center gap-2 border border-border px-5 py-3 text-sm text-foreground"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <Link
              to={localizedPath("/contact", locale) as never}
              onClick={() => {
                setOpen(false);
                trackContactCtaClick("header");
              }}
              className="mt-3 inline-flex justify-center bg-foreground px-5 py-3 text-sm text-background"
            >
              {t.cta}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
