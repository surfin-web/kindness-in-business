import React, { useEffect, useState, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { getConsent, setConsent } from "@/lib/consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();
    if (consent === null) {
      // Small delay so it doesn't pop on the LCP frame
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  // IMPORTANT: hooks MUST be called before any early return to satisfy
  // the Rules of Hooks. Returning before useCallback caused React error #310
  // ("Rendered more hooks than during the previous render") when `visible`
  // flipped from false to true on a re-render.
  const choose = useCallback((v: "accepted" | "rejected") => {
    setConsent(v);
    setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-20 lg:bottom-6 lg:right-6 lg:left-auto z-50 max-w-md bg-charcoal text-ivory border border-brass/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]"
    >
      <div className="p-6">
        <p className="font-serif text-lg text-ivory">A note on cookies</p>
        <span className="brass-rule mt-2 mb-4 block" aria-hidden />
        <p className="text-sm text-ivory/75 leading-relaxed">
          We use essential cookies to run this site. With your consent, we also use marketing
          cookies to understand which conversations lead to enquiries. You can change this any
          time &mdash; see our{" "}
          <Link to="/cookies" className="underline decoration-brass underline-offset-2 hover:text-brass">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => choose("accepted")}
            className="bg-ivory text-charcoal px-5 py-2.5 text-sm hover:bg-brass-soft transition-colors"
          >
            Accept all
          </button>
          <button
            onClick={() => choose("rejected")}
            className="border border-ivory/40 px-5 py-2.5 text-sm text-ivory hover:border-brass hover:text-brass transition-colors"
          >
            Essential only
          </button>
        </div>
      </div>
    </div>
  );
}
