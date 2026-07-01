import { useLocale } from "@/i18n/context";

const COPY = {
  en: {
    eyebrow: "The executive view",
    heading: "A quiet capability with measurable consequences.",
    items: [
      {
        k: "I",
        t: "Global teams are diverse",
        d: "International talent brings perspective — and complexity that must be led with intent.",
      },
      {
        k: "II",
        t: "Communication can be fragile",
        d: "Tone, language and context shape every decision across borders and time zones.",
      },
      {
        k: "III",
        t: "Culture shapes performance",
        d: "What teams tolerate, repeat and reward becomes the operating system of the business.",
      },
      {
        k: "IV",
        t: "Respect is a business system",
        d: "Designed properly, kindness compounds in trust, retention and customer experience.",
      },
    ],
  },
  pt: {
    eyebrow: "O olhar executivo",
    heading: "Uma capacidade silenciosa com consequências mensuráveis.",
    items: [
      {
        k: "I",
        t: "Times globais são diversos",
        d: "O talento internacional traz perspectiva — e uma complexidade que precisa ser conduzida com intenção.",
      },
      {
        k: "II",
        t: "A comunicação é frágil",
        d: "Tom, idioma e contexto moldam cada decisão entre fronteiras e fusos horários.",
      },
      {
        k: "III",
        t: "A cultura modela o desempenho",
        d: "O que as equipes toleram, repetem e recompensam vira o sistema operacional do negócio.",
      },
      {
        k: "IV",
        t: "Respeito é um sistema de negócios",
        d: "Desenhado com propósito, a gentileza compõe-se em confiança, retenção e experiência do cliente.",
      },
    ],
  },
} as const;

export function ExecutiveTension() {
  const t = COPY[useLocale()];
  return (
    <section className="bg-navy-deep text-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="eyebrow text-brass-soft">{t.eyebrow}</span>
            <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl">{t.heading}</h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 gap-px sm:grid-cols-2 bg-ivory/10">
            {t.items.map((it) => (
              <div key={it.k} className="bg-navy-deep p-8 lg:p-10">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-brass text-lg">{it.k}</span>
                  <span className="h-px w-6 bg-brass/60" aria-hidden />
                </div>
                <h3 className="mt-4 font-serif text-2xl">{it.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/70">{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
