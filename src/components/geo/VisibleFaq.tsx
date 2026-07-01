type FaqItem = { question: string; answer: string };

export function VisibleFaq({ title, items }: { title: string; items: readonly FaqItem[] }) {
  return (
    <section className="mt-16 max-w-3xl" aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-serif text-2xl text-foreground lg:text-3xl">
        {title}
      </h2>
      <span className="brass-rule mt-4 block" aria-hidden />
      <dl className="mt-8 space-y-8">
        {items.map((item) => (
          <div key={item.question}>
            <dt className="font-serif text-lg text-foreground">{item.question}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
