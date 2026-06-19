import { useLocale } from "@/i18n/context";

// Curated subset of organizations Cláudio Pelizari has advised across his
// consulting career, sourced from his LeaderShape Global faculty profile.
// Kept text-only (no logos) on purpose: cleaner for a consultancy brand,
// avoids third-party trademark licensing, and renders perfectly at any size.
const CLIENTS = [
  "Petrobras",
  "HSBC",
  "ITAÚ",
  "BNDES",
  "Bayer",
  "Roche",
  "Nestlé",
  "General Electric",
  "Dell",
  "Xerox",
  "Deloitte",
  "Prudential",
] as const;

const COPY = {
  en: {
    eyebrow: "Trusted by",
    heading: "Leadership teams across industry.",
    aria: "A selection of organizations advised",
    caption:
      "A selection of organizations Cláudio Pelizari has advised over 25+ years of work on leadership, culture and communication, in Brazil and internationally.",
  },
  pt: {
    eyebrow: "Confiado por",
    heading: "Times de liderança em diversos setores.",
    aria: "Uma seleção de organizações assessoradas",
    caption:
      "Uma seleção de organizações que Cláudio Pelizari assessorou em mais de 25 anos de trabalho em liderança, cultura e comunicação, no Brasil e no exterior.",
  },
} as const;

export function ExperienceSection() {
  const t = COPY[useLocale()];
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-border bg-background py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2
            id="experience-heading"
            className="mt-4 font-serif text-3xl leading-tight text-navy-deep lg:text-4xl"
          >
            {t.heading}
          </h2>
          <span className="brass-rule mt-4" aria-hidden />
        </div>

        <ul
          aria-label={t.aria}
          className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-y-6 gap-x-6 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-8"
        >
          {CLIENTS.map((name) => (
            <li
              key={name}
              className="flex items-center justify-center text-center text-sm uppercase tracking-[0.18em] text-charcoal/70 transition-colors hover:text-navy-deep lg:text-[15px]"
            >
              {name}
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-14 max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
          {t.caption}
        </p>
      </div>
    </section>
  );
}
