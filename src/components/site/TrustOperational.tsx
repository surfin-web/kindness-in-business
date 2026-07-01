import { useLocale } from "@/i18n/context";

const COPY = {
  en: {
    eyebrow: "Digital trust",
    heading: "Trust is now operational.",
    intro:
      "International business depends on people, documents, platforms and partnerships working together with clarity and responsibility.",
    cards: [
      { title: "Culture", body: "Lead better across borders." },
      { title: "Identity", body: "Support Brazil-related digital certificate needs abroad." },
      { title: "Platforms", body: "Build secure client journeys and document flows." },
      { title: "Partnerships", body: "Grow through qualified and responsible channels." },
    ],
  },
  pt: {
    eyebrow: "Confiança digital",
    heading: "A confiança agora é operacional.",
    intro:
      "Negócios internacionais dependem de pessoas, documentos, plataformas e parcerias funcionando juntos com clareza e responsabilidade.",
    cards: [
      { title: "Cultura", body: "Lidere melhor através das fronteiras." },
      { title: "Identidade", body: "Apoio a certificados digitais brasileiros no exterior." },
      { title: "Plataformas", body: "Jornadas seguras para clientes e fluxos documentais." },
      { title: "Parcerias", body: "Crescimento por canais qualificados e responsáveis." },
    ],
  },
} as const;

export function TrustOperational() {
  const t = COPY[useLocale()];
  return (
    <section id="trust" className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {t.heading}
          </h2>
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground lg:text-xl">{t.intro}</p>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.cards.map((card) => (
            <li key={card.title} className="h-full">
              <div className="flex h-full flex-col border border-border bg-card p-8 transition-colors hover:border-brass/40">
                <h3 className="font-serif text-2xl text-foreground">{card.title}</h3>
                <span className="brass-rule mt-4 block" aria-hidden />
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
