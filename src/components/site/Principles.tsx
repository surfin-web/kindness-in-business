import { useLocale } from "@/i18n/context";

const COPY = {
  en: {
    eyebrow: "Our principles",
    heading: "The disciplines that shape our work.",
    items: [
      {
        title: "Cultural Sensitivity",
        body: "Embrace diversity and foster an inclusive environment to promote cultural sensitivity in the workplace.",
      },
      {
        title: "Interpersonal Relationships",
        body: "Build strong and positive relationships with customers and staff to enhance communication and collaboration.",
      },
      {
        title: "Individual Performance",
        body: "Empower individuals to reach their full potential and achieve high performance through personalized development strategies.",
      },
    ],
  },
  pt: {
    eyebrow: "Nossos princípios",
    heading: "As disciplinas que orientam o nosso trabalho.",
    items: [
      {
        title: "Sensibilidade Cultural",
        body: "Acolha a diversidade e cultive um ambiente inclusivo para promover a sensibilidade cultural no trabalho.",
      },
      {
        title: "Relações Interpessoais",
        body: "Construa relações sólidas e positivas com clientes e colaboradores para aprimorar a comunicação e a colaboração.",
      },
      {
        title: "Desempenho Individual",
        body: "Capacite cada pessoa a alcançar seu pleno potencial e atingir alto desempenho por meio de estratégias personalizadas de desenvolvimento.",
      },
    ],
  },
} as const;

export function Principles() {
  const t = COPY[useLocale()];
  return (
    <section id="principles" className="py-24 lg:py-32" aria-labelledby="principles-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 id="principles-title" className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
              {t.heading}
            </h2>
          </div>
          <span className="brass-rule" aria-hidden />
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-px bg-border md:grid-cols-3">
          {t.items.map((p, i) => (
            <li
              key={p.title}
              className="bg-background p-8 lg:p-12 flex flex-col"
            >
              <span className="font-serif text-brass text-sm tracking-widest">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 font-serif text-2xl text-navy-deep lg:text-[1.7rem]">
                {p.title}
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
