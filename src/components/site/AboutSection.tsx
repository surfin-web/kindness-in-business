import claudio720 from "@/assets/claudio-portrait-720.jpg?url";
import claudio1080 from "@/assets/claudio-portrait-1080.jpg?url";
import claudio1600 from "@/assets/claudio-portrait-1600.jpg?url";
import claudio720w from "@/assets/claudio-portrait-720.webp?url";
import claudio1080w from "@/assets/claudio-portrait-1080.webp?url";
import claudio1600w from "@/assets/claudio-portrait-1600.webp?url";
import { useLocale } from "@/i18n/context";

const ABOUT_WEBP_SRCSET = `${claudio720w} 720w, ${claudio1080w} 1080w, ${claudio1600w} 1600w`;
const ABOUT_JPG_SRCSET = `${claudio720} 720w, ${claudio1080} 1080w, ${claudio1600} 1600w`;
const ABOUT_SIZES = "(min-width: 1024px) 36vw, 100vw";

const COPY = {
  en: {
    eyebrow: "About",
    heading: "About Kindness in Business Consulting",
    imageAlt: "Cláudio Pelizari, founder of Kindness in Business Consulting",
    p1:
      "At Kindness in Business Consulting, we believe that kindness is not just a personal virtue, but a powerful tool for success in the business world.",
    p2:
      "Our mission is to help organizations promote cultural sensitivity, manage interpersonal relationships, improve individual performance and deliver great experiences to the customers.",
    p3Before: "Led by ",
    p3LeaderAfter: ", Member of ",
    p3LinkLabel: "LeaderShape Global",
    p3After:
      ", the practice draws on decades of international experience advising senior executives across banking, technology, energy and consumer sectors.",
    location: "London · International",
  },
  pt: {
    eyebrow: "Sobre",
    heading: "Sobre a Kindness in Business Consulting",
    imageAlt: "Cláudio Pelizari, fundador da Kindness in Business Consulting",
    p1:
      "Na Kindness in Business Consulting, acreditamos que a gentileza não é apenas uma virtude pessoal, mas uma ferramenta poderosa para o sucesso no mundo dos negócios.",
    p2:
      "Nossa missão é ajudar organizações a promover sensibilidade cultural, conduzir relações interpessoais, elevar o desempenho individual e oferecer experiências marcantes aos clientes.",
    p3Before: "Liderada por ",
    p3LeaderAfter: ", Membro do ",
    p3LinkLabel: "LeaderShape Global",
    p3After:
      ", a prática reúne décadas de experiência internacional na assessoria de executivos seniores nos setores de banca, tecnologia, energia e consumo.",
    location: "Londres · Internacional",
  },
} as const;

export function AboutSection() {
  const t = COPY[useLocale()];
  return (
    <section id="about" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-border">
            <picture>
              <source type="image/webp" srcSet={ABOUT_WEBP_SRCSET} sizes={ABOUT_SIZES} />
              <img
                src={claudio1080}
                srcSet={ABOUT_JPG_SRCSET}
                sizes={ABOUT_SIZES}
                alt={t.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
                width={1080}
                height={1350}
              />
            </picture>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-8">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-navy-deep lg:text-5xl">
            {t.heading}
          </h2>
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-charcoal/85 lg:text-xl">{t.p1}</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{t.p2}</p>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {t.p3Before}
            <strong className="text-charcoal/90">Cláudio Pelizari</strong>
            {t.p3LeaderAfter}
            <a
              href="https://www.leadershapeglobal.com/claudio-pelizari"
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy-deep underline decoration-brass decoration-1 underline-offset-2 hover:text-brass"
            >
              {t.p3LinkLabel}
            </a>
            {t.p3After}
          </p>
          <div className="mt-10 flex items-center gap-4 text-sm text-charcoal/70">
            <span className="h-px w-10 bg-brass" aria-hidden />
            <span className="uppercase tracking-[0.22em] text-xs">{t.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
