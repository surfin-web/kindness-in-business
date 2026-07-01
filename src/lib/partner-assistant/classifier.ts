import { PROHIBITED_INPUT_PATTERNS } from "./governance";
import { matchFaq } from "./faq";
import type { PartnerIntent } from "./intents";
import { INTENT_TO_PATH } from "./intents";

export type ClassifierResult =
  | { kind: "blocked"; reason: "injection" | "prohibited" }
  | { kind: "faq"; intent: PartnerIntent; faqKey: string }
  | { kind: "intent"; intent: PartnerIntent; confidence: "high" | "low" };

const RULES: { intent: PartnerIntent; pattern: RegExp }[] = [
  {
    intent: "digital_certificate_partner",
    pattern: /\b(e-?cpf|e-?cnpj|certificado|certificate|icp)\b/i,
  },
  { intent: "secure_platform_partner", pattern: /\b(platform|portal|onboarding|plataforma)\b/i },
  {
    intent: "business_solutions_introducer",
    pattern: /\b(introduc|network|rede|consultant|consultor|business solution)\b/i,
  },
  { intent: "book_meeting", pattern: /\b(book|agendar|meeting|reuni[aã]o|call|conversa)\b/i },
  { intent: "contact", pattern: /\b(contact|contato|email|telefone|whatsapp)\b/i },
  { intent: "privacy", pattern: /\b(privacy|privacidade|gdpr|cookie|dados)\b/i },
  {
    intent: "general_about",
    pattern: /\b(kindness|partner programme|programa de parceiros|about|sobre)\b/i,
  },
];

export function classifyUserMessage(text: string): ClassifierResult {
  const normalized = text.trim();
  if (!normalized) return { kind: "intent", intent: "unknown", confidence: "low" };

  if (PROHIBITED_INPUT_PATTERNS.some((p) => p.test(normalized))) {
    return { kind: "blocked", reason: "injection" };
  }

  if (
    /\b(guaranteed|investment opportunity|risk[- ]free|high profit|instantly approved)\b/i.test(
      normalized,
    )
  ) {
    return { kind: "blocked", reason: "prohibited" };
  }

  const faq = matchFaq(normalized);
  if (faq) return { kind: "faq", intent: faq.intent, faqKey: faq.match.source };

  for (const rule of RULES) {
    if (rule.pattern.test(normalized)) {
      return { kind: "intent", intent: rule.intent, confidence: "high" };
    }
  }

  return { kind: "intent", intent: "unknown", confidence: "low" };
}

export function pathForIntent(intent: PartnerIntent) {
  return INTENT_TO_PATH[intent] ?? null;
}
