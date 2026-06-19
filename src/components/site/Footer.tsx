import { WordMark } from "./WordMark";
import {
  ADDRESS_LINES,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/analytics";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <WordMark tone="light" />
            <p className="mt-6 text-sm text-ivory/65 leading-relaxed max-w-xs">
              Kindness as an executive capability for culture, communication and performance.
            </p>
            <span className="brass-rule mt-6 block" aria-hidden />
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-brass-soft">Navigate</p>
            <ul className="mt-5 space-y-2 text-sm">
              {[
                ["#about", "About"],
                ["#pillars", "Pillars"],
                ["#principles", "Principles"],
                ["#conversation", "The Kindness Conversation"],
                ["#contact", "Contact"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="text-ivory/75 hover:text-brass transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-brass-soft">Studio</p>
            <ul className="mt-5 space-y-2 text-sm text-ivory/75">
              <li>
                <a href={EMAIL_HREF} className="hover:text-brass">{EMAIL}</a>
              </li>
              <li>
                <a href={PHONE_HREF} className="hover:text-brass">{PHONE_DISPLAY}</a>
              </li>
              <li className="pt-2">
                <address className="not-italic leading-relaxed">
                  {ADDRESS_LINES.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-xs text-ivory/55">
          <p>© {year} Kindness in Business Consulting. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href={`${EMAIL_HREF}?subject=${encodeURIComponent("Privacy policy request")}`}
              className="hover:text-brass"
            >
              Privacy Policy
            </a>
            <a
              href={`${EMAIL_HREF}?subject=${encodeURIComponent("Cookie policy request")}`}
              className="hover:text-brass"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
