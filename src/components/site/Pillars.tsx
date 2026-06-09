import { PillarCard } from "./PillarCard";

const PILLARS = [
  {
    number: "01",
    eyebrow: "First of all",
    title: "Promoting Cultural Sensitivity in the Workplace",
    body: "Discover strategies to foster cultural sensitivity, embrace diversity, and promote inclusivity in your business. Enhance teamwork, communication, and productivity through cultural awareness.",
  },
  {
    number: "02",
    eyebrow: "Not to mention",
    title: "Cultural Sensitivity in the Workplace",
    body: "Learn how to foster a culture of cultural sensitivity in the workplace, promoting inclusivity and respect among employees. Enhance your understanding of diverse perspectives and create a harmonious work environment.",
  },
  {
    number: "03",
    eyebrow: "And let's not forget",
    title: "Building Strong Interpersonal Relationships",
    body: "Discover strategies to build strong interpersonal relationships with customers and staff. Improve communication skills, resolve conflicts, and foster collaboration to enhance productivity and create positive working relationships.",
  },
];

export function Pillars() {
  return (
    <section id="pillars" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <span className="eyebrow">Consulting pillars</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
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
