import { MessageCircle, Mail } from "lucide-react";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { useLocale } from "@/i18n/context";

const COPY = {
  en: { whatsapp: "WhatsApp", contact: "Contact" },
  pt: { whatsapp: "WhatsApp", contact: "Contato" },
} as const;

export function StickyMobileCTA() {
  const t = COPY[useLocale()];
  return (
    <aside className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-border bg-ivory/95 backdrop-blur-md">
      <div className="grid grid-cols-2">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { location: "sticky" })}
          className="flex items-center justify-center gap-2 py-3.5 text-sm text-navy-deep border-r border-border"
        >
          <MessageCircle className="h-4 w-4" /> {t.whatsapp}
        </a>
        <a
          href="#contact"
          onClick={() => trackContactCtaClick("sticky")}
          className="flex items-center justify-center gap-2 bg-navy-deep py-3.5 text-sm text-ivory"
        >
          <Mail className="h-4 w-4" /> {t.contact}
        </a>
      </div>
    </aside>
  );
}
