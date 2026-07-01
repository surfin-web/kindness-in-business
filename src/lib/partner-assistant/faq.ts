import type { PartnerIntent } from "./intents";

type FaqEntry = { match: RegExp; intent: PartnerIntent; en: string; pt: string };

export const PARTNER_FAQ: FaqEntry[] = [
  {
    match: /\b(e-?cpf|e-?cnpj|certificate|certificado|icp)\b/i,
    intent: "digital_certificate_partner",
    en: "The Digital Certificate Partner path supports Brazilian e-CPF, e-CNPJ and related signing needs abroad. It is not a financial product path.",
    pt: "O caminho de Parceiro de Certificado Digital apoia e-CPF, e-CNPJ e necessidades de assinatura brasileiras no exterior. Não é um caminho de produto financeiro.",
  },
  {
    match: /\b(commission|comiss[aã]o|earn|ganho|return|retorno|invest)\b/i,
    intent: "unknown",
    en: "I cannot promise returns, commissions or financial outcomes. Regulated activity depends on authorisation, approved partners and jurisdiction-specific requirements.",
    pt: "Não posso prometer retornos, comissões ou resultados financeiros. Atividade regulada depende de autorização, parceiros aprovados e requisitos jurisdicionais.",
  },
  {
    match: /\b(approve|approval|aprov(a|ar|ação))\b/i,
    intent: "unknown",
    en: "The assistant cannot approve a partner application. Final approval depends on qualification, documentation and compliance review.",
    pt: "O assistente não pode aprovar uma candidatura. A aprovação final depende de qualificação, documentação e revisão de conformidade.",
  },
  {
    match: /\b(meeting|reuni[aã]o|call|conversa|book|agendar)\b/i,
    intent: "book_meeting",
    en: "You can book a confidential introduction using the contact page or complete the partner application below.",
    pt: "Você pode agendar uma introdução confidencial pela página de contato ou completar a candidatura abaixo.",
  },
  {
    match: /\b(privacy|privacidade|gdpr|data protection|dados pessoais)\b/i,
    intent: "privacy",
    en: "Please do not share sensitive documents here. See our Privacy Policy for how we handle personal information.",
    pt: "Não compartilhe documentos sensíveis aqui. Consulte nossa Política de Privacidade sobre tratamento de dados.",
  },
  {
    match: /\b(what is kindness|sobre|about|programme|programa)\b/i,
    intent: "general_about",
    en: "Kindness in Business connects responsible partner paths between Europe and Brazil — digital trust, secure platforms and qualified introductions, subject to eligibility and review.",
    pt: "A Kindness in Business conecta caminhos de parceiros responsáveis entre Europa e Brasil — confiança digital, plataformas seguras e introduções qualificadas, sujeitas a elegibilidade e revisão.",
  },
];

export function matchFaq(text: string): FaqEntry | null {
  for (const entry of PARTNER_FAQ) {
    if (entry.match.test(text)) return entry;
  }
  return null;
}
