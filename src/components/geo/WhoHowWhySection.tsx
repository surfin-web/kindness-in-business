type WhoHowWhy = {
  who: string;
  how: string;
  why: string;
};

const LABELS = {
  en: { who: "Who", how: "How", why: "Why" },
  pt: { who: "Quem", how: "Como", why: "Por quê" },
} as const;

export function WhoHowWhySection({
  content,
  locale = "en",
}: {
  content: WhoHowWhy;
  locale?: "en" | "pt";
}) {
  const l = LABELS[locale];
  return (
    <section
      className="mt-16 max-w-3xl border-t border-border pt-12"
      aria-label={locale === "pt" ? "Governança de conteúdo" : "Content governance"}
    >
      <dl className="grid gap-8 sm:grid-cols-3">
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-brass">{l.who}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{content.who}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-brass">{l.how}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{content.how}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.18em] text-brass">{l.why}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{content.why}</dd>
        </div>
      </dl>
    </section>
  );
}
