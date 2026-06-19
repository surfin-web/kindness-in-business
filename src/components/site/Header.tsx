import React, { useEffect, useState, useCallback } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { WordMark } from "./WordMark";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { useLocale } from "@/i18n/context";
import { LangSwitch } from "./LangSwitch";

const COPY = {
  en: {
    nav: [
      { href: "#about", label: "About" },
      { href: "#pillars", label: "Pillars" },
      { href: "#principles", label: "Principles" },
      { href: "#conversation", label: "The Kindness Conversation" },
      { href: "#contact", label: "Contact" },
    ],
    skip: "Skip to main content",
    whatsappAria: "Continue on WhatsApp",
    cta: "Request a conversation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primaryNav: "Primary",
    mobileNav: "Mobile",
  },
  pt: {
    nav: [
      { href: "#about", label: "Sobre" },
      { href: "#pillars", label: "Pilares" },
      { href: "#principles", label: "Princípios" },
      { href: "#conversation", label: "The Kindness Conversation" },
      { href: "#contact", label: "Contato" },
    ],
    skip: "Pular para o conteúdo principal",
    whatsappAria: "Continuar pelo WhatsApp",
    cta: "Solicitar uma conversa",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    primaryNav: "Principal",
    mobileNav: "Móvel",
  },
} as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = COPY[useLocale()];

  const onScroll = useCallback(() => setScrolled(window.scrollY > 12), []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ivory/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10 lg:py-5">
        <WordMark />

        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:bg-ivory focus:p-4 focus:text-navy-deep focus:border focus:border-brass">
          {t.skip}
        </a>

        <nav aria-label={t.primaryNav} className="hidden lg:flex items-center gap-9">
          {t.nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-charcoal/80 hover:text-navy-deep transition-colors relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-brass hover:after:w-full after:transition-all"
            >
              {n.label}
            </a>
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-charcoal/80 hover:border-brass hover:text-brass transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            onClick={() => trackContactCtaClick("header")}
            className="inline-flex items-center bg-navy-deep px-5 py-2.5 text-sm text-ivory hover:bg-charcoal transition-colors"
          >
            {t.cta}
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch compact />
          <button
            className="inline-flex h-10 w-10 items-center justify-center text-navy-deep"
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
        <div className="lg:hidden border-t border-border bg-ivory">
          <nav aria-label={t.mobileNav} className="flex flex-col px-6 py-4">
            {t.nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-charcoal/85 border-b border-border/60 last:border-0"
              >
                {n.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center bg-navy-deep px-5 py-3 text-sm text-ivory"
            >
              {t.cta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
