export function DefinitionBlock({ term, definition }: { term: string; definition: string }) {
  return (
    <figure className="mt-8 max-w-3xl border-l-2 border-brass/60 pl-5">
      <figcaption className="text-xs uppercase tracking-[0.18em] text-brass">{term}</figcaption>
      <blockquote className="mt-2 text-sm leading-relaxed text-muted-foreground not-italic">
        {definition}
      </blockquote>
    </figure>
  );
}
