import { PillarCard } from "./PillarCard";

const PILLARS = [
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
] as const;

export function Pillars() {
  return (
    <section id="pillars" className="py-24 lg:py-32" aria-labelledby="pillars-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">Consulting pillars</span>
          <h2 id="pillars-title" className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
            Three areas where kindness becomes business performance.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {PILLARS.map((p) => (
            <PillarCard key={p.number} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}
