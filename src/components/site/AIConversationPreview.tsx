import { useMemo, useState } from "react";
import { Mail, MessageCircle, Sparkle } from "lucide-react";
import { EMAIL_HREF, WHATSAPP_URL, track } from "@/lib/analytics";

const PATHS = [
  "Cultural Sensitivity",
  "Interpersonal Relationships",
  "Individual Performance",
  "Customer Experience",
] as const;

type Path = (typeof PATHS)[number];

const REFLECTIONS: Record<Path, { intro: string; points: string[] }> = {
  "Cultural Sensitivity": {
    intro:
      "Let's begin with context, respect and performance. Three structured reflections to start with:",
    points: [
      "Map the cultural backgrounds, languages and communication norms present on the team — not as labels, but as working preferences.",
      "Audit which meeting rituals reward dominant voices and which create room for quieter, equally senior contributions.",
      "Define one behaviour you will personally model this quarter — for example, naming assumptions before decisions.",
    ],
  },
  "Interpersonal Relationships": {
    intro:
      "Strong relationships are built in small, repeated moments. Three reflections to begin:",
    points: [
      "Identify the three relationships inside the business that, if strengthened, would unlock the most performance.",
      "Notice where you tend to bypass discomfort — that is usually where trust is being quietly eroded.",
      "Schedule one unstructured conversation per week with someone two levels away from your role.",
    ],
  },
  "Individual Performance": {
    intro:
      "Performance is a function of clarity, energy and meaning. Three reflections to start:",
    points: [
      "Name the single outcome you are accountable for this quarter — and the one decision only you can make.",
      "Map where your time goes against where your highest contribution lives. Where is the gap?",
      "Identify one personal practice — rest, reading, reflection — that you protect without negotiation.",
    ],
  },
  "Customer Experience": {
    intro:
      "Customer experience is the visible expression of internal culture. Three reflections:",
    points: [
      "Walk one full customer journey as a stranger would. Where does the experience lose its dignity?",
      "Identify the front-line moments where staff are asked to be kind without authority — and remove that gap.",
      "Define one promise you make to every customer that you would refuse to compromise on under pressure.",
    ],
  },
};

export function AIConversationPreview() {
  const [path, setPath] = useState<Path | null>(null);
  const [started, setStarted] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePath = (p: Path) => {
    if (!started) {
      track("ai_chat_start");
      setStarted(true);
    }
    setPath(p);
    setSubmitted(false);
    setError(null);
    track("ai_path_selected", { path: p });
  };

  const reflection = useMemo(() => (path ? REFLECTIONS[path] : null), [path]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    track("ai_lead_submitted", { path, email: trimmed });
    // TODO: POST to /api/lead once Lovable Cloud / CRM is connected.
    setSubmitted(true);
  };

  return (
    <section id="ai" className="bg-navy-deep text-ivory py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-brass/50" aria-hidden />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <span className="eyebrow text-brass-soft">AI Conversation · Coming soon</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl">
            A new conversation about kindness in business is about to begin.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/75 lg:text-lg">
            A private AI-guided experience designed to offer structured reflections on cultural
            sensitivity, interpersonal relationships, individual performance and customer
            experience.
          </p>
          <p className="mt-6 text-xs text-ivory/55 leading-relaxed border-l border-brass/40 pl-4">
            This experience offers structured reflections and is not a substitute for professional
            legal, HR or clinical advice.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-ivory text-charcoal border border-brass/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <Sparkle className="h-4 w-4 text-brass" />
                <span className="text-xs uppercase tracking-[0.22em] text-charcoal/70">
                  Kindness · Conversation preview
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-brass">Preview</span>
            </div>

            <div className="p-6 lg:p-8 space-y-5">
              <Bubble role="ai">
                What leadership challenge would you like to approach with more clarity?
              </Bubble>

              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/55 mb-3">
                  Choose a path
                </p>
                <div className="flex flex-wrap gap-2">
                  {PATHS.map((p) => (
                    <button
                      key={p}
                      onClick={() => handlePath(p)}
                      className={`text-xs px-3.5 py-2 border transition-colors ${
                        path === p
                          ? "bg-navy-deep text-ivory border-navy-deep"
                          : "border-border hover:border-brass hover:text-navy-deep"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {reflection && (
                <div className="fade-up space-y-4 border-t border-border pt-5">
                  <Bubble role="user">I'd like to reflect on {path?.toLowerCase()}.</Bubble>
                  <Bubble role="ai">
                    <span className="block">{reflection.intro}</span>
                    <ol className="mt-3 space-y-2 list-decimal pl-5 text-charcoal/85">
                      {reflection.points.map((pt, i) => (
                        <li key={i} className="leading-relaxed">{pt}</li>
                      ))}
                    </ol>
                  </Bubble>

                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="border-t border-border pt-5">
                      <p className="text-sm text-charcoal/80">
                        To continue this reflection privately — including a tailored follow-up
                        for your context — leave your email or move to WhatsApp.
                      </p>
                      <div className="mt-3 flex flex-col sm:flex-row gap-2">
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-label="Your email"
                          placeholder="your@email.com"
                          maxLength={254}
                          className="flex-1 border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:border-brass"
                        />
                        <button
                          type="submit"
                          className="bg-navy-deep px-5 py-3 text-sm text-ivory hover:bg-charcoal transition-colors"
                        >
                          Continue
                        </button>
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => track("whatsapp_click", { location: "ai_chat" })}
                          className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm hover:border-brass transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" /> WhatsApp
                        </a>
                      </div>
                      {error && (
                        <p className="mt-2 text-xs text-destructive">{error}</p>
                      )}
                    </form>
                  ) : (
                    <div className="border-t border-border pt-5 fade-up">
                      <p className="text-sm text-charcoal/85">
                        Thank you. We will be in touch with a private invitation when the experience
                        opens. In the meantime, your reflections above are yours to keep.
                      </p>
                      <a
                        href={EMAIL_HREF}
                        onClick={() => track("email_click", { location: "ai_chat" })}
                        className="mt-3 inline-flex items-center gap-2 text-sm text-brass hover:text-navy-deep"
                      >
                        <Mail className="h-4 w-4" /> Or write to us directly
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Bubble({ role, children }: { role: "ai" | "user"; children: React.ReactNode }) {
  if (role === "ai") {
    return (
      <div className="flex gap-3">
        <span className="mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center border border-brass/50 text-brass">
          <Sparkle className="h-3.5 w-3.5" />
        </span>
        <div className="text-[15px] leading-relaxed text-charcoal/90 max-w-[92%]">{children}</div>
      </div>
    );
  }
  return (
    <div className="flex justify-end">
      <p className="bg-secondary text-charcoal text-[15px] leading-relaxed px-4 py-3 max-w-[80%] border border-border">
        {children}
      </p>
    </div>
  );
}
