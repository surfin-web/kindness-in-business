import hero720 from "@/assets/hero-conversation-720.jpg?url";
import hero1080 from "@/assets/hero-conversation-1080.jpg?url";
import hero1600 from "@/assets/hero-conversation-1600.jpg?url";
import hero720w from "@/assets/hero-conversation-720.webp?url";
import hero1080w from "@/assets/hero-conversation-1080.webp?url";
import hero1600w from "@/assets/hero-conversation-1600.webp?url";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { useLocale } from "@/i18n/context";

const HERO_WEBP_SRCSET = `${hero720w} 720w, ${hero1080w} 1080w, ${hero1600w} 1600w`;
const HERO_JPG_SRCSET = `${hero720} 720w, ${hero1080} 1080w, ${hero1600} 1600w`;
const HERO_SIZES = "(min-width: 1024px) 42vw, 100vw";

const COPY = {
  en: {
    eyebrow: "Kindness in Business — London",
    titleLine1: "Promoting Kindness",
    titleLine2: "in Business",
    leadIn: "Building a Culture of Respect and Understanding.",
    leadBody:
      "Executive guidance for culture, communication and performance in international business.",
    ctaPrimary: "Request a confidential conversation",
    ctaWhatsapp: "Continue on WhatsApp",
    note: "A new guided conversation about kindness in business is about to begin",
    imageAlt:
      "Two business professionals in attentive conversation in a refined London office, golden hour light through tall windows with classical English architecture beyond",
    pullquote: '"Kindness is an executive capability, not a soft idea."',
  },
  pt: {
    eyebrow: "Kindness in Business — Londres",
    titleLine1: "Promovendo a Gentileza",
    titleLine2: "nos Negócios",
    leadIn: "Construindo uma cultura de respeito e compreensão.",
    leadBody:
      "Consultoria executiva para cultura, comunicação e desempenho em negócios internacionais.",
    ctaPrimary: "Solicitar uma conversa confidencial",
    ctaWhatsapp: "Continuar pelo WhatsApp",
    note: "Está prestes a começar uma nova conversa guiada sobre gentileza nos negócios",
    imageAlt:
      "Dois profissionais em uma conversa atenta num escritório refinado em Londres, com a luz quente do fim de tarde entrando pelas janelas altas com vista para a arquitetura clássica inglesa",
    pullquote: '"Gentileza é uma capacidade executiva — não uma ideia suave."',
  },
} as const;

export function Hero() {
  const t = COPY[useLocale()];
  return (
    <section id="top" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-7 fade-up">
          <span className="eyebrow">{t.eyebrow}</span>
          <span className="brass-rule ml-3 mb-1 align-middle" aria-hidden />

          <h1 className="mt-6 font-serif text-5xl leading-[1.04] text-navy-deep sm:text-6xl lg:text-7xl">
            {t.titleLine1}
            <br />
            <span className="italic text-charcoal">{t.titleLine2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-charcoal/80 lg:text-xl">{t.leadIn}</p>
          <p className="mt-4 max-w-xl text-base text-muted-foreground">{t.leadBody}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              onClick={() => trackContactCtaClick("hero")}
              className="inline-flex items-center bg-navy-deep px-7 py-3.5 text-sm tracking-wide text-ivory hover:bg-charcoal transition-colors"
            >
              {t.ctaPrimary}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "hero" })}
              className="inline-flex items-center gap-2 border border-navy-deep/40 px-7 py-3.5 text-sm text-navy-deep hover:border-navy-deep hover:bg-navy-deep hover:text-ivory transition-colors"
            >
              <MessageCircle className="h-4 w-4" /> {t.ctaWhatsapp}
            </a>
          </div>

          <p className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-6 bg-brass" aria-hidden />
            {t.note}
          </p>
        </div>

        <div className="lg:col-span-5 relative fade-up">
          <div className="relative aspect-[3/2] w-full overflow-hidden border border-border">
            <picture>
              <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes={HERO_SIZES} />
              <img
                src={hero1080}
                srcSet={HERO_JPG_SRCSET}
                sizes={HERO_SIZES}
                alt={t.imageAlt}
                className="h-full w-full object-cover"
                width={1080}
                height={720}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden lg:block max-w-[220px] bg-ivory p-5 border border-border shadow-[0_20px_50px_-30px_rgba(0,0,0,0.35)]">
            <p className="font-serif text-base italic text-navy-deep leading-snug">{t.pullquote}</p>
            <span className="brass-rule mt-3" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

export { hero720w, hero1080w, hero1600w };
