import { Link } from "@tanstack/react-router";
import { MessageCircle, Mail } from "lucide-react";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { localizedPath, useLocale } from "@/i18n/context";

const COPY = {
  en: { whatsapp: "WhatsApp", contact: "Book a conversation" },
  pt: { whatsapp: "WhatsApp", contact: "Agendar conversa" },
} as const;

export function StickyMobileCTA() {
  const locale = useLocale();
  const t = COPY[locale];
  const contactPath = localizedPath("/contact", locale);
  return (
    <aside className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-2">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { location: "sticky" })}
          className="flex items-center justify-center gap-2 py-3.5 text-sm text-foreground border-r border-border"
        >
          <MessageCircle className="h-4 w-4" /> {t.whatsapp}
        </a>
        <Link
          to={contactPath as never}
          onClick={() => trackContactCtaClick("sticky")}
          className="flex items-center justify-center gap-2 bg-foreground py-3.5 text-sm text-background min-h-11"
        >
          <Mail className="h-4 w-4" /> {t.contact}
        </Link>
      </div>
    </aside>
  );
}
