import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { EMAIL_HREF, WHATSAPP_URL, getValidatedUtmParams, track } from "@/lib/analytics";
import { useLocale, useLocalizedPath } from "@/i18n/context";

type PathKey = "cultural" | "interpersonal" | "individual" | "customer";
const PATH_KEYS: readonly PathKey[] = ["cultural", "interpersonal", "individual", "customer"];

type PathContent = { label: string; intro: string; points: readonly string[] };

const COPY = {
  en: {
    eyebrow: "The Kindness Conversation™",
    heading:
      "A private guided experience shaped by real business practice, cultural understanding and human insight.",
    intro1:
      "A refined conversational journey designed to help leaders reflect on cultural sensitivity, interpersonal relationships, individual performance and customer experience.",
    intro2:
      "Rooted in experience, respect and practical results, The Kindness Conversation™ offers structured reflections for executives and organisations seeking a more thoughtful way to improve how people work together.",
    disclaimer:
      "This experience offers structured reflections and is not a substitute for professional legal, HR or clinical advice.",
    previewLabel: "The Kindness Conversation™ · Preview",
    confidential: "Confidential",
    welcome:
      "Welcome to The Kindness Conversation™. What business relationship would you like to approach with more clarity?",
    chooseAPath: "Choose a path",
    visitorPrefix: "I'd like to reflect on ",
    inviteEmail:
      "Would you like to receive a structured reflection by email or continue this conversation confidentially?",
    leaveEmailPrompt:
      "Leave your professional email to receive a tailored structured reflection, or continue privately on WhatsApp.",
    emailPlaceholder: "your@email.com",
    emailAria: "Your professional email",
    submitButton: "Begin the conversation",
    whatsappLabel: "WhatsApp",
    successMessage:
      "Thank you. A structured reflection will be sent to you privately. In the meantime, your reflections above are yours to keep.",
    writeUsLink: "Or write to us directly",
    errorEmail: "Please enter a valid email address.",
    errorConsent: "Please confirm consent before submitting.",
    errorSubmit: "We could not send your request. Please try again or email us directly.",
    consentBefore: "I consent to being contacted about this reflection in line with the ",
    consentPrivacy: "Privacy Policy",
    consentAfter: ". I will not share sensitive documents here.",
    paths: {
      cultural: {
        label: "Cultural Sensitivity",
        intro:
          "Let's begin with three points of reflection: context, respect and consistency. In international business, misunderstanding is often not a lack of goodwill, but a lack of shared reference.",
        points: [
          "Map the cultural backgrounds, languages and communication norms present on the team — not as labels, but as working preferences.",
          "Audit which meeting rituals reward dominant voices and which create room for quieter, equally senior contributions.",
          "Define one behaviour you will personally model this quarter — for example, naming assumptions before decisions.",
        ],
      },
      interpersonal: {
        label: "Interpersonal Relationships",
        intro:
          "Strong relationships are built in small, repeated moments. Three reflections to begin:",
        points: [
          "Identify the three relationships inside the business that, if strengthened, would unlock the most performance.",
          "Notice where you tend to bypass discomfort — that is usually where trust is being quietly eroded.",
          "Schedule one unstructured conversation per week with someone two levels away from your role.",
        ],
      },
      individual: {
        label: "Individual Performance",
        intro:
          "Performance is a function of clarity, energy and meaning. Three reflections to start:",
        points: [
          "Name the single outcome you are accountable for this quarter — and the one decision only you can make.",
          "Map where your time goes against where your highest contribution lives. Where is the gap?",
          "Identify one personal practice — rest, reading, reflection — that you protect without negotiation.",
        ],
      },
      customer: {
        label: "Customer Experience",
        intro:
          "Customer experience is the visible expression of internal culture. Three reflections:",
        points: [
          "Walk one full customer journey as a stranger would. Where does the experience lose its dignity?",
          "Identify the front-line moments where staff are asked to be kind without authority — and remove that gap.",
          "Define one promise you make to every customer that you would refuse to compromise on under pressure.",
        ],
      },
    } satisfies Record<PathKey, PathContent>,
  },
  pt: {
    eyebrow: "The Kindness Conversation™",
    heading:
      "Uma experiência guiada e privada construída a partir de prática real, entendimento cultural e percepção humana.",
    intro1:
      "Uma jornada conversacional refinada, desenhada para ajudar líderes a refletir sobre sensibilidade cultural, relações interpessoais, desempenho individual e experiência do cliente.",
    intro2:
      "Enraizada em experiência, respeito e resultados práticos, a The Kindness Conversation™ oferece reflexões estruturadas para executivos e organizações que buscam uma forma mais cuidadosa de melhorar como as pessoas trabalham juntas.",
    disclaimer:
      "Esta experiência oferece reflexões estruturadas e não substitui aconselhamento profissional jurídico, de RH ou clínico.",
    previewLabel: "The Kindness Conversation™ · Prévia",
    confidential: "Confidencial",
    welcome:
      "Bem-vindo à The Kindness Conversation™. Qual relação de negócio você gostaria de abordar com mais clareza?",
    chooseAPath: "Escolha um caminho",
    visitorPrefix: "Gostaria de refletir sobre ",
    inviteEmail:
      "Você gostaria de receber uma reflexão estruturada por e-mail ou continuar essa conversa de forma confidencial?",
    leaveEmailPrompt:
      "Deixe seu e-mail profissional para receber uma reflexão estruturada e personalizada, ou continue de forma privada pelo WhatsApp.",
    emailPlaceholder: "seu@email.com",
    emailAria: "Seu e-mail profissional",
    submitButton: "Iniciar a conversa",
    whatsappLabel: "WhatsApp",
    successMessage:
      "Obrigado. Uma reflexão estruturada será enviada a você de forma privada. Enquanto isso, as reflexões acima são suas para guardar.",
    writeUsLink: "Ou escreva-nos diretamente",
    errorEmail: "Por favor, digite um e-mail válido.",
    errorConsent: "Confirme o consentimento antes de enviar.",
    errorSubmit: "Não foi possível enviar seu pedido. Tente novamente ou escreva-nos diretamente.",
    consentBefore: "Eu concordo em ser contatado sobre esta reflexão conforme a ",
    consentPrivacy: "Política de Privacidade",
    consentAfter: ". Não compartilharei documentos sensíveis aqui.",
    paths: {
      cultural: {
        label: "Sensibilidade Cultural",
        intro:
          "Vamos começar com três pontos de reflexão: contexto, respeito e consistência. Em negócios internacionais, mal-entendidos costumam ser, mais do que falta de boa vontade, falta de referência compartilhada.",
        points: [
          "Mapeie as origens culturais, idiomas e normas de comunicação presentes na equipe — não como rótulos, mas como preferências de trabalho.",
          "Avalie quais rituais de reunião recompensam vozes dominantes e quais abrem espaço para contribuições mais discretas e igualmente seniores.",
          "Defina um comportamento que você modelará pessoalmente neste trimestre — por exemplo, nomear premissas antes de decisões.",
        ],
      },
      interpersonal: {
        label: "Relações Interpessoais",
        intro:
          "Relações sólidas são construídas em pequenos momentos repetidos. Três reflexões para começar:",
        points: [
          "Identifique as três relações dentro do negócio que, se fortalecidas, destravariam o maior ganho de desempenho.",
          "Note onde você tende a evitar o desconforto — geralmente é ali que a confiança vem sendo silenciosamente corroída.",
          "Marque uma conversa sem pauta por semana com alguém a dois níveis de distância do seu cargo.",
        ],
      },
      individual: {
        label: "Desempenho Individual",
        intro: "Desempenho é função de clareza, energia e sentido. Três reflexões para começar:",
        points: [
          "Nomeie o único resultado pelo qual você é responsável neste trimestre — e a única decisão que só você pode tomar.",
          "Mapeie onde seu tempo vai versus onde está a sua contribuição mais alta. Onde está a lacuna?",
          "Identifique uma prática pessoal — descanso, leitura, reflexão — que você protege sem negociar.",
        ],
      },
      customer: {
        label: "Experiência do Cliente",
        intro: "A experiência do cliente é a expressão visível da cultura interna. Três reflexões:",
        points: [
          "Percorra uma jornada completa de cliente como um estranho faria. Onde a experiência perde sua dignidade?",
          "Identifique os momentos de linha de frente em que se pede à equipe que seja gentil sem autoridade — e remova essa lacuna.",
          "Defina uma promessa que você faz a cada cliente e que se recusaria a comprometer sob pressão.",
        ],
      },
    } satisfies Record<PathKey, PathContent>,
  },
} as const;

export function KindnessConversation({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [pathKey, setPathKey] = useState<PathKey | null>(null);
  const HeadingTag = headingLevel;
  const [started, setStarted] = useState(false);
  const [email, setEmail] = useState("");
  const [consentContact, setConsentContact] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [utm, setUtm] = useState<Record<string, string>>({});
  const t = COPY[useLocale()];
  const privacyPath = useLocalizedPath("/privacy-policy");

  useEffect(() => {
    if (typeof window === "undefined") return;
    setUtm(getValidatedUtmParams());
  }, []);

  const handlePath = (p: PathKey) => {
    if (!started) {
      track("guided_conversation_start");
      setStarted(true);
    }
    setPathKey(p);
    setSubmitted(false);
    setError(null);
    // Keep the EN label as the analytics dimension so reports stay consistent
    // across locales.
    track("conversation_path_selected", { path: COPY.en.paths[p].label });
  };

  const reflection = useMemo(() => (pathKey ? t.paths[pathKey] : null), [pathKey, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError(t.errorEmail);
      return;
    }
    if (!consentContact) {
      setError(t.errorConsent);
      return;
    }
    setError(null);
    const enLabel = pathKey ? COPY.en.paths[pathKey].label : null;
    track("guided_reflection_requested", { path: enLabel });
    track("conversation_lead_submitted", { path: enLabel });

    setSubmitting(true);
    const payload = {
      firstName: "",
      lastName: "",
      email: trimmed,
      message: `The Kindness Conversation — reflection path: ${enLabel ?? "general"}. Please send the structured reflection privately.`,
      consent: true as const,
      marketingConsent: false,
      source: "kindness_conversation" as const,
      reflectionPath: enLabel ?? undefined,
      utm,
      ts: new Date().toISOString(),
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true,
      });
      if (!res.ok) throw new Error("lead_failed");
      setSubmitted(true);
    } catch {
      setError(t.errorSubmit);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="conversation"
      className="bg-navy-deep text-ivory py-24 lg:py-32 relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-brass/50" aria-hidden />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-5">
          <span className="eyebrow text-brass-soft">{t.eyebrow}</span>
          <HeadingTag className="mt-5 font-serif text-4xl leading-tight lg:text-5xl">
            {t.heading}
          </HeadingTag>
          <p className="mt-6 text-base leading-relaxed text-ivory/75 lg:text-lg">{t.intro1}</p>
          <p className="mt-5 text-base leading-relaxed text-ivory/70">{t.intro2}</p>
          <p className="mt-6 text-xs text-ivory/55 leading-relaxed border-l border-brass/40 pl-4">
            {t.disclaimer}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-ivory text-charcoal border border-brass/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="h-px w-5 bg-brass" aria-hidden />
                <span className="text-xs uppercase tracking-[0.22em] text-charcoal/70">
                  {t.previewLabel}
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-widest text-brass">
                {t.confidential}
              </span>
            </div>

            <div className="p-6 lg:p-8 space-y-5">
              <Bubble role="guide">{t.welcome}</Bubble>

              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-charcoal/55 mb-3">
                  {t.chooseAPath}
                </p>
                <div className="flex flex-wrap gap-2">
                  {PATH_KEYS.map((key) => (
                    <button
                      key={key}
                      onClick={() => handlePath(key)}
                      className={`text-xs px-3.5 py-2 border transition-colors text-left max-w-full break-words min-h-10 ${
                        pathKey === key
                          ? "bg-navy-deep text-ivory border-navy-deep"
                          : "border-border hover:border-brass hover:text-navy-deep"
                      }`}
                    >
                      {t.paths[key].label}
                    </button>
                  ))}
                </div>
              </div>

              {reflection && (
                <div className="fade-up space-y-4 border-t border-border pt-5">
                  <Bubble role="visitor">
                    {t.visitorPrefix}
                    {reflection.label.toLowerCase()}.
                  </Bubble>
                  <Bubble role="guide">
                    <span className="block">{reflection.intro}</span>
                    <ol className="mt-3 space-y-2 list-decimal pl-5 text-charcoal/85">
                      {reflection.points.map((pt, i) => (
                        <li key={i} className="leading-relaxed">
                          {pt}
                        </li>
                      ))}
                    </ol>
                  </Bubble>
                  <Bubble role="guide">{t.inviteEmail}</Bubble>

                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="border-t border-border pt-5">
                      <p className="text-sm text-charcoal/80">{t.leaveEmailPrompt}</p>
                      <label className="mt-3 flex items-start gap-3 text-xs text-charcoal/75">
                        <input
                          type="checkbox"
                          required
                          checked={consentContact}
                          onChange={(e) => setConsentContact(e.target.checked)}
                          className="mt-1 h-4 w-4 accent-brass"
                        />
                        <span>
                          {t.consentBefore}
                          <Link
                            to={privacyPath as never}
                            className="underline decoration-brass underline-offset-2"
                          >
                            {t.consentPrivacy}
                          </Link>
                          {t.consentAfter}
                        </span>
                      </label>
                      <div className="mt-3 flex flex-col sm:flex-row gap-2">
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-label={t.emailAria}
                          placeholder={t.emailPlaceholder}
                          maxLength={254}
                          className="flex-1 border border-border bg-white text-charcoal px-4 py-3 text-sm focus:outline-none focus:border-brass"
                        />
                        <button
                          type="submit"
                          disabled={submitting}
                          className="bg-navy-deep px-5 py-3 text-sm text-ivory hover:bg-charcoal transition-colors disabled:opacity-60"
                        >
                          {submitting ? "…" : t.submitButton}
                        </button>
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            track("whatsapp_click", { location: "kindness_conversation" })
                          }
                          className="inline-flex items-center justify-center gap-2 border border-border px-5 py-3 text-sm hover:border-brass transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" /> {t.whatsappLabel}
                        </a>
                      </div>
                      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
                    </form>
                  ) : (
                    <div className="border-t border-border pt-5 fade-up">
                      <p className="text-sm text-charcoal/85">{t.successMessage}</p>
                      <a
                        href={EMAIL_HREF}
                        onClick={() => track("email_click", { location: "kindness_conversation" })}
                        className="mt-3 inline-flex items-center gap-2 text-sm text-brass hover:text-navy-deep"
                      >
                        <Mail className="h-4 w-4" /> {t.writeUsLink}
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

function Bubble({ role, children }: { role: "guide" | "visitor"; children: React.ReactNode }) {
  if (role === "guide") {
    return (
      <div className="flex gap-3">
        <span className="mt-1 inline-flex h-7 w-7 flex-shrink-0 items-center justify-center border border-brass/50 text-[10px] uppercase tracking-wider text-brass">
          KB
        </span>
        <div className="text-[15px] leading-relaxed text-charcoal/90 max-w-[92%]">{children}</div>
      </div>
    );
  }
  return (
    <div className="flex justify-end">
      <p className="bg-navy-deep text-ivory text-[15px] leading-relaxed px-4 py-3 max-w-[80%] border border-navy-deep">
        {children}
      </p>
    </div>
  );
}
