const ITEMS = [
  { k: "I", t: "Global teams are diverse", d: "International talent brings perspective — and complexity that must be led with intent." },
  { k: "II", t: "Communication can be fragile", d: "Tone, language and context shape every decision across borders and time zones." },
  { k: "III", t: "Culture shapes performance", d: "What teams tolerate, repeat and reward becomes the operating system of the business." },
  { k: "IV", t: "Respect is a business system", d: "Designed properly, kindness compounds in trust, retention and customer experience." },
];

export function ExecutiveTension() {
  return (
    <section className="bg-navy-deep text-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <span className="eyebrow text-brass-soft">The executive view</span>
            <h2 className="mt-5 font-serif text-4xl leading-tight lg:text-5xl">
              A quiet capability with measurable consequences.
            </h2>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 gap-px sm:grid-cols-2 bg-ivory/10">
            {ITEMS.map((it) => (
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
