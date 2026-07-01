import { PillarCard } from "./PillarCard";
import { useLocale } from "@/i18n/context";

const COPY = {
  en: {
    eyebrow: "Consulting pillars",
    heading: "Three areas where kindness becomes business performance.",
    pillars: [
      {
        number: "01",
        eyebrow: "First of all",
        title: "Promoting Cultural Sensitivity",
        body: "Discover strategies to foster cultural sensitivity, embrace diversity, and promote inclusivity in your business. Enhance teamwork, communication, and productivity through cultural awareness.",
      },
      {
        number: "02",
        eyebrow: "Not to mention",
        title: "Executive Performance",
        body: "Individual performance is amplified when leaders model kindness. We guide executives in developing a leadership style that balances high expectations with a supportive environment.",
      },
      {
        number: "03",
        eyebrow: "And let's not forget",
        title: "Customer & Client Experience",
        body: "External kindness reflects internal culture. We help you transform your customer service and client relationship management by embedding kindness into every touchpoint.",
      },
    ],
  },
  pt: {
    eyebrow: "Pilares da consultoria",
    heading: "Três áreas em que a gentileza vira desempenho.",
    pillars: [
      {
        number: "01",
        eyebrow: "Antes de tudo",
        title: "Promovendo Sensibilidade Cultural",
        body: "Descubra estratégias para cultivar a sensibilidade cultural, acolher a diversidade e promover a inclusão na sua empresa. Eleve o trabalho em equipe, a comunicação e a produtividade através da consciência cultural.",
      },
      {
        number: "02",
        eyebrow: "Além disso",
        title: "Desempenho Executivo",
        body: "O desempenho individual é amplificado quando lideranças exercitam a gentileza. Orientamos executivos no desenvolvimento de um estilo de liderança que combina altas expectativas com um ambiente de apoio.",
      },
      {
        number: "03",
        eyebrow: "E não esqueçamos",
        title: "Experiência do Cliente",
        body: "A gentileza externa reflete a cultura interna. Ajudamos você a transformar o atendimento ao cliente e a gestão de relacionamento integrando gentileza a cada ponto de contato.",
      },
    ],
  },
} as const;

export function Pillars() {
  const t = COPY[useLocale()];
  return (
    <section id="pillars" className="py-24 lg:py-32" aria-labelledby="pillars-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2
            id="pillars-title"
            className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl"
          >
            {t.heading}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {t.pillars.map((p) => (
            <PillarCard key={p.number} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
