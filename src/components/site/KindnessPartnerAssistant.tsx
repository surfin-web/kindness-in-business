import { useMemo, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { track } from "@/lib/analytics";
import { localizedPath, useLocale, useLocalizedPath } from "@/i18n/context";
import { classifyUserMessage, pathForIntent } from "@/lib/partner-assistant/classifier";
import { matchFaq } from "@/lib/partner-assistant/faq";
import {
  GOVERNANCE_MESSAGES,
  MAX_USER_INPUT,
  PROHIBITED_OUTPUT_PATTERNS,
} from "@/lib/partner-assistant/governance";
import { PATH_TO_INTENT, type PathKey } from "@/lib/partner-assistant/intents";
import {
  createSession,
  incrementTurn,
  shouldSuggestMeeting,
  type AssistantSession,
} from "@/lib/partner-assistant/session";

type Bubble = { role: "assistant" | "user"; text: string };

const COPY = {
  en: {
    title: "Kindness Partner Assistant",
    open: "Partner Assistant",
    close: "Close",
    privacyLink: "Privacy Policy",
    initial:
      "Hi. I can help you understand which Kindness partner path may fit your profile. Choose a path below or ask a short question.",
    bookMeeting: "Book a meeting",
    apply: "Apply to become a partner",
    approvalQ: "About approval?",
    askPlaceholder: "Ask a short question (max 500 characters)",
    send: "Send",
    paths: {
      certificates: {
        label: "Digital certificates",
        reply:
          "The Digital Certificate Partner path supports Brazilian e-CPF, e-CNPJ, renewals and Brazil-related signing needs abroad. It is separate from financial products.",
      },
      business: {
        label: "Business solutions",
        reply:
          "The Business Solutions Introducer path is for qualified networks only. I cannot recommend financial products or promise returns.",
      },
      platforms: {
        label: "Secure platforms",
        reply:
          "The Secure Platform Partner path covers client portals, onboarding flows and document workflows — not financial advice.",
      },
      unsure: {
        label: "I'm not sure",
        reply:
          "Tell us about your audience in the application form, or book an introduction call for a reviewed recommendation.",
      },
    },
  },
  pt: {
    title: "Assistente de Parceiros Kindness",
    open: "Assistente de Parceiros",
    close: "Fechar",
    privacyLink: "Política de Privacidade",
    initial:
      "Olá. Posso ajudá-lo a entender qual caminho de parceiro Kindness pode combinar com seu perfil. Escolha um caminho abaixo ou faça uma pergunta curta.",
    bookMeeting: "Agendar uma reunião",
    apply: "Candidatar-se a parceiro",
    approvalQ: "Sobre aprovação?",
    askPlaceholder: "Faça uma pergunta curta (máx. 500 caracteres)",
    send: "Enviar",
    paths: {
      certificates: {
        label: "Certificados digitais",
        reply:
          "O caminho de Parceiro de Certificado Digital apoia e-CPF, e-CNPJ, renovações e necessidades de assinatura brasileiras no exterior. É separado de produtos financeiros.",
      },
      business: {
        label: "Soluções de negócios",
        reply:
          "O caminho de Introducer de Soluções de Negócios é apenas para redes qualificadas. Não posso recomendar produtos financeiros nem prometer retornos.",
      },
      platforms: {
        label: "Plataformas seguras",
        reply:
          "O caminho de Parceiro de Plataforma Segura cobre portais, onboarding e fluxos documentais — não assessoria financeira.",
      },
      unsure: {
        label: "Não tenho certeza",
        reply:
          "Conte-nos sobre seu público no formulário de candidatura ou agende uma call de introdução para uma recomendação revisada.",
      },
    },
  },
} as const;

const PATH_KEYS: PathKey[] = ["certificates", "business", "platforms", "unsure"];

function safeReply(text: string, locale: "en" | "pt") {
  if (PROHIBITED_OUTPUT_PATTERNS.some((p) => p.test(text))) {
    return GOVERNANCE_MESSAGES[locale].prohibitedTopic;
  }
  return text;
}

export function KindnessPartnerAssistant() {
  const locale = useLocale();
  const t = COPY[locale];
  const g = GOVERNANCE_MESSAGES[locale];
  const privacyPath = useLocalizedPath("/privacy-policy");
  const contactPath = localizedPath("/contact", locale);

  const [open, setOpen] = useState(false);
  const [session, setSession] = useState<AssistantSession>(() => createSession());
  const [selected, setSelected] = useState<PathKey | null>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [input, setInput] = useState("");
  const [inputError, setInputError] = useState<string | null>(null);

  const showFinancial = selected === "business";
  const suggestMeeting = shouldSuggestMeeting(session);

  const appendAssistant = (text: string) => {
    setBubbles((prev) => [...prev, { role: "assistant", text: safeReply(text, locale) }]);
  };

  const selectPath = (key: PathKey) => {
    if (session.turns === 0) track("partner_assistant_start");
    setSession((s) => incrementTurn(s));
    setSelected(key);
    track("partner_assistant_path_selected", { path: PATH_TO_INTENT[key] });
    appendAssistant(t.paths[key].reply);
    if (key === "business") appendAssistant(g.financial);
  };

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    if (text.length > MAX_USER_INPUT) {
      setInputError(g.inputTooLong);
      return;
    }
    setInputError(null);
    setInput("");
    setBubbles((prev) => [...prev, { role: "user", text }]);
    setSession((s) => incrementTurn(s));
    track("partner_assistant_message", { length: text.length });

    const result = classifyUserMessage(text);
    if (result.kind === "blocked") {
      appendAssistant(result.reason === "injection" ? g.promptInjection : g.prohibitedTopic);
      return;
    }
    if (result.kind === "faq") {
      const faq = matchFaq(text);
      appendAssistant(faq ? (locale === "pt" ? faq.pt : faq.en) : g.lowConfidence);
      const path = pathForIntent(result.intent);
      if (path) setSelected(path);
      return;
    }
    if (result.confidence === "low" || result.intent === "unknown") {
      appendAssistant(g.lowConfidence);
      return;
    }
    const path = pathForIntent(result.intent);
    if (path) {
      setSelected(path);
      appendAssistant(t.paths[path].reply);
      if (path === "business") appendAssistant(g.financial);
      return;
    }
    if (result.intent === "book_meeting" || result.intent === "contact") {
      appendAssistant(g.lowConfidence);
      return;
    }
    if (result.intent === "privacy") {
      appendAssistant(g.privacy);
      return;
    }
    appendAssistant(g.lowConfidence);
  };

  const showApprovalBubble = () => {
    setSession((s) => incrementTurn(s));
    appendAssistant(g.approval);
  };

  const initialBubble = useMemo(() => t.initial, [t.initial]);

  return (
    <aside className="border border-border bg-card lg:sticky lg:top-32" aria-label={t.title}>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-center gap-2 px-5 py-4 text-sm text-foreground hover:bg-secondary transition-colors min-h-11"
        >
          <MessageCircle className="h-4 w-4 text-brass" />
          {t.open}
        </button>
      ) : (
        <div className="flex flex-col max-h-[min(70vh,560px)]">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              {t.title}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.close}
              className="inline-flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-y-auto p-4 space-y-4 text-sm leading-relaxed">
            <p className="text-xs text-muted-foreground border-l border-brass/40 pl-3">
              {g.privacy}{" "}
              <Link to={privacyPath as never} className="text-brass underline underline-offset-2">
                {t.privacyLink}
              </Link>
            </p>

            <AssistantBubble>{initialBubble}</AssistantBubble>

            <div className="flex flex-wrap gap-2">
              {PATH_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectPath(key)}
                  className={`text-xs px-3 py-2 border transition-colors min-h-10 ${
                    selected === key
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-brass"
                  }`}
                >
                  {t.paths[key].label}
                </button>
              ))}
            </div>

            {bubbles.map((b, i) => (
              <AssistantBubble
                key={`${b.role}-${i}-${b.text.slice(0, 12)}`}
                user={b.role === "user"}
              >
                {b.text}
              </AssistantBubble>
            ))}

            {showFinancial && !bubbles.some((b) => b.text === g.financial) && (
              <AssistantBubble>{g.financial}</AssistantBubble>
            )}

            {suggestMeeting && <AssistantBubble>{g.maxTurns}</AssistantBubble>}

            <form
              className="flex flex-col gap-2 pt-2 border-t border-border"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <label htmlFor="partner-assistant-input" className="sr-only">
                {t.askPlaceholder}
              </label>
              <textarea
                id="partner-assistant-input"
                value={input}
                onChange={(e) => setInput(e.target.value.slice(0, MAX_USER_INPUT))}
                maxLength={MAX_USER_INPUT}
                rows={2}
                placeholder={t.askPlaceholder}
                className="w-full resize-none border border-border bg-background px-3 py-2 text-sm text-foreground"
              />
              {inputError && (
                <p className="text-xs text-destructive" role="alert">
                  {inputError}
                </p>
              )}
              <button
                type="submit"
                className="self-start text-xs px-3 py-2 border border-border hover:border-brass min-h-10"
              >
                {t.send}
              </button>
            </form>

            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href="#apply-form"
                onClick={() => track("partner_assistant_meeting_click", { action: "apply" })}
                className="text-xs px-3 py-2 bg-foreground text-background hover:bg-brass hover:text-charcoal transition-colors min-h-10 inline-flex items-center"
              >
                {t.apply}
              </a>
              <Link
                to={contactPath as never}
                onClick={() => track("partner_assistant_meeting_click", { action: "book" })}
                className="text-xs px-3 py-2 border border-border hover:border-brass transition-colors min-h-10 inline-flex items-center"
              >
                {t.bookMeeting}
              </Link>
              <button
                type="button"
                onClick={showApprovalBubble}
                className="text-xs px-3 py-2 border border-border/60 text-muted-foreground hover:border-brass min-h-10"
              >
                {t.approvalQ}
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

function AssistantBubble({
  children,
  user = false,
}: {
  children: React.ReactNode;
  user?: boolean;
}) {
  return (
    <div
      className={`rounded-sm border px-4 py-3 ${
        user
          ? "border-brass/30 bg-background text-foreground ml-6"
          : "border-border bg-secondary text-foreground/90"
      }`}
    >
      {children}
    </div>
  );
}
