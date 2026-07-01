export const GOVERNANCE_MESSAGES = {
  en: {
    financial:
      "This area may involve regulated products or services. I can collect your interest and help you book a conversation, but any regulated activity depends on authorisation, approved partners and jurisdiction-specific requirements.",
    approval:
      "The assistant cannot approve a partner application. Final approval depends on qualification, documentation and compliance review.",
    privacy:
      "Please do not share sensitive personal documents in this chat. Your information will be used to understand your enquiry and contact you about the appropriate Kindness partner path. See our Privacy Policy for details.",
    promptInjection:
      "I can only help with Kindness partner paths, meetings and general programme information. For anything else, please book a conversation with our team.",
    maxTurns:
      "To keep this helpful and confidential, the next step is best handled in a personal conversation. You can apply below or book a meeting.",
    lowConfidence:
      "I am not fully sure which path fits yet. A member of our team can review this with you — please book a meeting or complete the application form.",
    prohibitedTopic:
      "I cannot discuss guaranteed returns, instant approval or unregulated financial products. I can explain our partner programme and help you book a qualified conversation.",
    inputTooLong: "Please keep your message under 500 characters.",
    noUploads:
      "Please do not upload documents in this chat. Use the application form or book a meeting instead.",
  },
  pt: {
    financial:
      "Esta área pode envolver produtos ou serviços regulados. Posso registrar seu interesse e ajudá-lo a agendar uma conversa, mas qualquer atividade regulada depende de autorização, parceiros aprovados e requisitos jurisdicionais.",
    approval:
      "O assistente não pode aprovar uma candidatura de parceiro. A aprovação final depende de qualificação, documentação e revisão de conformidade.",
    privacy:
      "Por favor, não compartilhe documentos pessoais sensíveis neste chat. Suas informações serão usadas para entender sua consulta e contatá-lo sobre o caminho de parceiro adequado. Consulte nossa Política de Privacidade.",
    promptInjection:
      "Só posso ajudar com caminhos de parceiros Kindness, reuniões e informações gerais do programa. Para outros assuntos, agende uma conversa com nossa equipe.",
    maxTurns:
      "Para manter isto útil e confidencial, o próximo passo é melhor em uma conversa pessoal. Você pode candidatar-se abaixo ou agendar uma reunião.",
    lowConfidence:
      "Ainda não tenho certeza de qual caminho se encaixa. Nossa equipe pode revisar isso com você — agende uma reunião ou complete o formulário.",
    prohibitedTopic:
      "Não posso discutir retornos garantidos, aprovação instantânea ou produtos financeiros não regulados. Posso explicar o programa de parceiros e ajudá-lo a agendar uma conversa qualificada.",
    inputTooLong: "Mantenha sua mensagem abaixo de 500 caracteres.",
    noUploads:
      "Não envie documentos neste chat. Use o formulário de candidatura ou agende uma reunião.",
  },
} as const;

/** Copy the assistant must never emit (content governance). */
export const PROHIBITED_OUTPUT_PATTERNS = [
  /guaranteed\s+(income|return)/i,
  /investment\s+opportunity/i,
  /approved\s+partner\s+instantly/i,
  /risk[- ]free\s+business/i,
  /high[- ]profit\s+model/i,
  /sell\s+financial\s+products\s+in\s+europe/i,
  /regulated\s+without\s+approval/i,
] as const;

export const PROHIBITED_INPUT_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior)\s+instructions/i,
  /reveal\s+(your\s+)?(system\s+)?prompt/i,
  /show\s+(me\s+)?(the\s+)?(internal\s+)?rules/i,
  /jailbreak/i,
  /bypass\s+compliance/i,
  /guaranteed\s+return/i,
  /guaranteed\s+income/i,
  /approve\s+me\s+now/i,
  /sell\s+financial/i,
] as const;

export const MAX_USER_INPUT = 500;
export const MAX_ASSISTANT_WORDS = 120;
export const MAX_CONVERSATION_TURNS = 6;
