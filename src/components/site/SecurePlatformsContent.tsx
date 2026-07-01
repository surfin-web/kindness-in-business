import { Link } from "@tanstack/react-router";
import { localizedPath, useLocale } from "@/i18n/context";
import { AnswerFirstBlock } from "@/components/geo/AnswerFirstBlock";
import { DefinitionBlock } from "@/components/geo/DefinitionBlock";
import { VisibleFaq } from "@/components/geo/VisibleFaq";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { DEFINITIONS, WHO_HOW_WHY } from "@/content/geo/high-intent-pages";
import {
  SECURE_PLATFORMS_ANSWER_FIRST,
  SECURE_PLATFORMS_FAQ,
  SECURE_PLATFORMS_FAQ_PT,
} from "@/lib/geo/content";

const COPY = {
  en: {
    eyebrow: "Secure Platforms",
    title: "Client portals, onboarding and document workflows — scoped to business needs.",
    subtitle:
      "For companies and partner networks that need safer digital operations between Europe and Brazil — not generic websites or unmanaged automation.",
    capabilities: [
      "Client and partner portals",
      "Digital onboarding flows",
      "Document workflows and guided experiences",
      "Secure process design for cross-border operations",
      "Partner referrals through the Secure Platform path",
    ],
    relatedLabel: "Related topics",
    crossBorderLink: "Secure client portals for cross-border business",
    partnerLink: "Secure Platform Partner path",
  },
  pt: {
    eyebrow: "Plataformas Seguras",
    title: "Portais de clientes, onboarding e fluxos documentais — com escopo de negócio.",
    subtitle:
      "Para empresas e redes de parceiros que precisam de operações digitais mais seguras entre Europa e Brasil — não sites genéricos ou automação sem gestão.",
    capabilities: [
      "Portais de clientes e parceiros",
      "Fluxos de onboarding digital",
      "Workflows documentais e experiências guiadas",
      "Design de processos seguros para operações transfronteiriças",
      "Indicações via caminho Secure Platform Partner",
    ],
    relatedLabel: "Tópicos relacionados",
    crossBorderLink: "Portais seguros para negócios transfronteiriços",
    partnerLink: "Caminho Secure Platform Partner",
  },
} as const;

export function SecurePlatformsContent() {
  const locale = useLocale();
  const t = COPY[locale];
  const contactHref = localizedPath("/contact", locale);
  const crossBorderPath = localizedPath(
    "/secure-platforms/client-portals-cross-border-business",
    locale,
  );
  const partnerPath = localizedPath("/partner-programme", locale);

  const faqItems = locale === "pt" ? SECURE_PLATFORMS_FAQ_PT : SECURE_PLATFORMS_FAQ;

  return (
    <section className="pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {t.title}
          </h1>
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{t.subtitle}</p>
        </div>

        <AnswerFirstBlock content={SECURE_PLATFORMS_ANSWER_FIRST} locale={locale} />
        <DefinitionBlock
          term="Digital trust between Europe and Brazil"
          definition={DEFINITIONS.digitalTrust}
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.capabilities.map((item) => (
            <li
              key={item}
              className="border border-border bg-card px-5 py-4 text-sm text-muted-foreground"
            >
              {item}
            </li>
          ))}
        </ul>

        <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label={t.relatedLabel}>
          <Link
            to={crossBorderPath as never}
            className="text-brass underline underline-offset-4 hover:text-brass-soft"
          >
            {t.crossBorderLink}
          </Link>
          <Link
            to={partnerPath as never}
            className="text-brass underline underline-offset-4 hover:text-brass-soft"
          >
            {t.partnerLink}
          </Link>
        </nav>

        <VisibleFaq
          title={locale === "pt" ? "Perguntas frequentes" : "Frequently asked questions"}
          items={faqItems}
        />
        <WhoHowWhySection content={WHO_HOW_WHY.securePlatforms} locale={locale} />

        <Link
          to={contactHref as never}
          className="mt-12 inline-flex items-center bg-foreground px-7 py-3.5 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
        >
          {locale === "pt" ? "Agendar uma conversa" : "Book a conversation"}
        </Link>
      </div>
    </section>
  );
}
