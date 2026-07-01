import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { localizedPath, type Locale } from "@/i18n/context";
import { AnswerFirstBlock } from "./AnswerFirstBlock";
import { DefinitionBlock } from "./DefinitionBlock";
import { VisibleFaq } from "./VisibleFaq";
import { WhoHowWhySection } from "./WhoHowWhySection";

type AnswerFirst = {
  what: string;
  who: string;
  helps: string;
  not: string;
};

type FaqItem = { question: string; answer: string };

export function GeoPageBody({
  locale,
  eyebrow,
  title,
  intro,
  answerFirst,
  definition,
  children,
  faq,
  whoHowWhy,
  parentLink,
  cta,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  intro: string;
  answerFirst: AnswerFirst;
  definition?: { term: string; text: string };
  children?: ReactNode;
  faq?: { title: string; items: readonly FaqItem[] };
  whoHowWhy?: { who: string; how: string; why: string };
  parentLink?: { path: string; label: string };
  cta?: { path: string; label: string };
}) {
  const contact = localizedPath("/contact", locale);

  return (
    <article className="mx-auto max-w-7xl px-6 lg:px-10 pb-8">
      {parentLink ? (
        <Link
          to={localizedPath(parentLink.path, locale) as never}
          className="text-sm text-brass hover:text-brass-soft underline underline-offset-4"
        >
          ← {parentLink.label}
        </Link>
      ) : null}

      <span className="eyebrow mt-6 block">{eyebrow}</span>
      <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
        {title}
      </h1>
      <span className="brass-rule mt-6 block" aria-hidden />
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">{intro}</p>

      <AnswerFirstBlock content={answerFirst} locale={locale} />

      {definition ? <DefinitionBlock term={definition.term} definition={definition.text} /> : null}

      {children}

      {faq ? <VisibleFaq title={faq.title} items={faq.items} /> : null}

      {whoHowWhy ? <WhoHowWhySection content={whoHowWhy} locale={locale} /> : null}

      <div className="mt-12 flex flex-wrap gap-4">
        {cta?.path?.includes("#") ? (
          <a
            href={cta.path}
            className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
          >
            {cta.label}
          </a>
        ) : (
          <Link
            to={(cta?.path ?? contact) as never}
            className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
          >
            {cta?.label ?? (locale === "pt" ? "Agendar uma conversa" : "Book a conversation")}
          </Link>
        )}
      </div>
    </article>
  );
}
