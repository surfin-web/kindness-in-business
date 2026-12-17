import { Link } from "@tanstack/react-router";
import { useLocale, localizedPath } from "@/i18n/context";
import { AnswerFirstBlock } from "@/components/geo/AnswerFirstBlock";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { WHO_HOW_WHY } from "@/content/geo/high-intent-pages";
import {
  EXECUTIVE_ADVISORY_ANSWER_FIRST,
  EXECUTIVE_ADVISORY_ANSWER_FIRST_PT,
} from "@/lib/geo/content";

const COPY = {
  en: {
    eyebrow: "Advisory",
    heading: "Executive guidance for cross-border clarity.",
    body: "We advise international professionals and companies on executive communication, cultural sensitivity and responsible growth between Europe and Brazil — with discretion, structure and commercial focus.",
    points: [
      "Executive communication and stakeholder alignment",
      "Cultural sensitivity for leadership teams",
      "Secure process design for international operations",
      "Guided assistant paths for qualified opportunities",
    ],
    cta: "Book a confidential conversation",
  },
  pt: {
    eyebrow: "Assessoria",
    heading: "Orientação executiva para clareza transfronteiriça.",
    body: "Assessoramos profissionais e empresas internacionais em comunicação executiva, sensibilidade cultural e crescimento responsável entre Europa e Brasil — com discrição, estrutura e foco comercial.",
    points: [
      "Comunicação executiva e alinhamento de stakeholders",
      "Sensibilidade cultural para times de liderança",
      "Design de processos seguros para operações internacionais",
      "Caminhos assistidos para oportunidades qualificadas",
    ],
    cta: "Agendar uma conversa confidencial",
  },
} as const;

export function AdvisorySection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const locale = useLocale();
  const t = COPY[locale];
  const HeadingTag = headingLevel;
  const contactHref = localizedPath("/contact", locale);
  return (
    <section id="advisory" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="lg:col-span-5">
          <span className="eyebrow">{t.eyebrow}</span>
          <HeadingTag className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {t.heading}
          </HeadingTag>
          <span className="brass-rule mt-6 block" aria-hidden />
        </div>
        <div className="lg:col-span-7 lg:pt-2">
          {headingLevel === "h1" ? (
            <AnswerFirstBlock
              content={
                locale === "pt"
                  ? EXECUTIVE_ADVISORY_ANSWER_FIRST_PT
                  : EXECUTIVE_ADVISORY_ANSWER_FIRST
              }
              locale={locale}
            />
          ) : null}
          <p className="text-lg leading-relaxed text-muted-foreground lg:text-xl">{t.body}</p>
          <ul className="mt-8 space-y-3">
            {t.points.map((point) => (
              <li key={point} className="flex gap-3 text-sm text-foreground/85">
                <span className="mt-2 h-px w-4 shrink-0 bg-brass" aria-hidden />
                {point}
              </li>
            ))}
          </ul>
          <Link
            to={contactHref as never}
            className="mt-10 inline-flex items-center bg-foreground px-7 py-3.5 text-sm tracking-wide text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
          >
            {t.cta}
          </Link>
          {headingLevel === "h1" ? (
            <WhoHowWhySection content={WHO_HOW_WHY.advisory} locale={locale} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
