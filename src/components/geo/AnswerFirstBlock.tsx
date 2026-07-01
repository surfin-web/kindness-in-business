type AnswerFirst = {
  what: string;
  who: string;
  helps: string;
  not: string;
};

const LABELS = {
  en: {
    what: "What this is",
    who: "Who it is for",
    helps: "What it helps with",
    not: "What it is not",
  },
  pt: {
    what: "O que é",
    who: "Para quem é",
    helps: "Com o que ajuda",
    not: "O que não é",
  },
} as const;

export function AnswerFirstBlock({
  content,
  locale = "en",
}: {
  content: AnswerFirst;
  locale?: "en" | "pt";
}) {
  const l = LABELS[locale];
  const rows = [
    { term: l.what, value: content.what },
    { term: l.who, value: content.who },
    { term: l.helps, value: content.helps },
    { term: l.not, value: content.not },
  ];

  return (
    <section
      aria-label={locale === "pt" ? "Resumo direto" : "Direct summary"}
      className="mt-8 max-w-3xl rounded-sm border border-border bg-card p-6 lg:p-8"
    >
      <dl className="space-y-5">
        {rows.map(({ term, value }) => (
          <div key={term}>
            <dt className="text-xs uppercase tracking-[0.18em] text-brass">{term}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-foreground/90">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
