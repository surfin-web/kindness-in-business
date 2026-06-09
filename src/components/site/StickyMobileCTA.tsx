import { MessageCircle, Mail } from "lucide-react";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";

export function StickyMobileCTA() {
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
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a
          href="#contact"
          onClick={() => trackContactCtaClick("sticky")}
          className="flex items-center justify-center gap-2 bg-navy-deep py-3.5 text-sm text-ivory"
        >
          <Mail className="h-4 w-4" /> Contact
        </a>
      </div>
    </aside>
  );
}
