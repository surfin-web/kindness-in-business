import { useLocale } from "@/i18n/context";
import petrobrasLogo from "@/assets/clients/petrobras.svg?url";
import hsbcLogo from "@/assets/clients/hsbc.svg?url";
import itauLogo from "@/assets/clients/itau.svg?url";
import bndesLogo from "@/assets/clients/bndes.svg?url";
import bayerLogo from "@/assets/clients/bayer.svg?url";
import rocheLogo from "@/assets/clients/roche.svg?url";
import nestleLogo from "@/assets/clients/nestle.svg?url";
import geLogo from "@/assets/clients/general-electric.svg?url";
import dellLogo from "@/assets/clients/dell.svg?url";
import xeroxLogo from "@/assets/clients/xerox.svg?url";
import deloitteLogo from "@/assets/clients/deloitte.svg?url";
import prudentialLogo from "@/assets/clients/prudential.svg?url";

// Curated subset of organizations Cláudio Pelizari has advised across his
// consulting career, sourced from his LeaderShape Global faculty profile.
// SVG logos pulled from Wikimedia Commons (free) and the Wikipedia article
// pages — rendered monochrome via CSS filter so the wall reads as one
// editorial composition regardless of each brand's native palette.
const CLIENTS = [
  { name: "Petrobras", logo: petrobrasLogo },
  { name: "HSBC", logo: hsbcLogo },
  { name: "ITAÚ", logo: itauLogo },
  { name: "BNDES", logo: bndesLogo },
  { name: "Bayer", logo: bayerLogo },
  { name: "Roche", logo: rocheLogo },
  { name: "Nestlé", logo: nestleLogo },
  { name: "General Electric", logo: geLogo },
  { name: "Dell", logo: dellLogo },
  { name: "Xerox", logo: xeroxLogo },
  { name: "Deloitte", logo: deloitteLogo },
  { name: "Prudential", logo: prudentialLogo },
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
          className="mx-auto mt-14 grid max-w-5xl grid-cols-2 items-center gap-y-10 gap-x-8 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-12"
        >
          {CLIENTS.map(({ name, logo }) => (
            <li key={name} className="flex items-center justify-center">
              <img
                src={logo}
                alt={name}
                loading="lazy"
                decoding="async"
                className="h-9 w-auto max-w-[140px] object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 lg:h-10"
              />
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
