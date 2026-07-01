interface Props {
  number: string;
  eyebrow: string;
  title: string;
  body: string;
}

import React from "react";

export const PillarCard = React.memo(function PillarCard({ number, eyebrow, title, body }: Props) {
  return (
    <article className="group relative flex flex-col bg-card p-8 lg:p-10 border border-border hover:border-brass/60 transition-colors">
      <div className="flex items-center justify-between">
        <span className="font-serif text-brass text-2xl">{number}</span>
        <span
          className="h-px flex-1 ml-6 bg-border group-hover:bg-brass/60 transition-colors"
          aria-hidden
        />
      </div>
      <p className="mt-8 eyebrow">{eyebrow}</p>
      <h3 className="mt-3 font-serif text-2xl leading-snug text-navy-deep lg:text-[1.7rem]">
        {title}
      </h3>
      <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </article>
  );
});
