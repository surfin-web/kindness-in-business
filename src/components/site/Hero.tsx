import hero720 from "@/assets/hero-conversation-720.jpg?url";
import hero1080 from "@/assets/hero-conversation-1080.jpg?url";
import hero1600 from "@/assets/hero-conversation-1600.jpg?url";
import hero720w from "@/assets/hero-conversation-720.webp?url";
import hero1080w from "@/assets/hero-conversation-1080.webp?url";
import hero1600w from "@/assets/hero-conversation-1600.webp?url";
import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_URL, track, trackContactCtaClick } from "@/lib/analytics";
import { localizedPath, useLocale } from "@/i18n/context";

const HERO_WEBP_SRCSET = `${hero720w} 720w, ${hero1080w} 1080w, ${hero1600w} 1600w`;
const HERO_JPG_SRCSET = `${hero720} 720w, ${hero1080} 1080w, ${hero1600} 1600w`;
const HERO_SIZES = "(min-width: 1024px) 42vw, 100vw";

const COPY = {
  en: {
    eyebrow: "Kindness in Business — London",
    title: "Business trust for a cross-border world.",
    subtitle:
      "Kindness in Business helps international professionals and companies build trust across cultures, documents and digital operations.",
    ctaPrimary: "Book a confidential conversation",
    ctaPartner: "Explore the Partner Programme",
    imageAlt:
      "Two business professionals in attentive conversation in a refined London office, golden hour light through tall windows with classical English architecture beyond",
    pullquote: '"Trust is not only a human value. It is a business system."',
  },
  pt: {
    eyebrow: "Kindness in Business — Londres",
    title: "Confiança nos negócios para um mundo transfronteiriço.",
    subtitle:
      "A Kindness in Business ajuda profissionais e empresas internacionais a construir confiança entre culturas, documentos e operações digitais.",
    ctaPrimary: "Agendar uma conversa confidencial",
    ctaPartner: "Conhecer o Programa de Parceiros",
    imageAlt:
      "Dois profissionais em uma conversa atenta num escritório refinado em Londres, com a luz quente do fim de tarde entrando pelas janelas altas com vista para a arquitetura clássica inglesa",
    pullquote: '"Confiança não é apenas um valor humano. É um sistema de negócios."',
  },
} as const;

export function Hero() {
  const locale = useLocale();
  const t = COPY[locale];
  const partnerHref = localizedPath("/partner-programme", locale);
  const contactHref = localizedPath("/contact", locale);
  return (
    <section id="top" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        <div className="lg:col-span-7 fade-up relative bg-glow-radial">
          <span className="eyebrow">{t.eyebrow}</span>
          <span className="brass-rule ml-3 mb-1 align-middle" aria-hidden />

          <h1 className="mt-6 font-serif text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-6xl">
            {t.title}
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted-foreground lg:text-xl">{t.subtitle}</p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              to={contactHref as never}
              onClick={() => trackContactCtaClick("hero")}
              className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm tracking-wide text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              to={partnerHref as never}
              className="inline-flex items-center border border-border px-7 py-3.5 text-sm text-foreground hover:border-brass hover:text-brass transition-colors min-h-11"
            >
              {t.ctaPartner}
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("whatsapp_click", { location: "hero" })}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground underline decoration-brass/50 underline-offset-4 hover:text-brass transition-colors min-h-11"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 relative fade-up">
          <div className="relative aspect-[3/2] w-full overflow-hidden border border-border transition-image-reveal">
            <picture>
              <source type="image/webp" srcSet={HERO_WEBP_SRCSET} sizes={HERO_SIZES} />
              <img
                src={hero1080}
                srcSet={HERO_JPG_SRCSET}
                sizes={HERO_SIZES}
                alt={t.imageAlt}
                className="h-full w-full object-cover hover-zoom-premium"
                width={1080}
                height={720}
                fetchPriority="high"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
          <div className="absolute -bottom-6 -left-6 hidden lg:block max-w-[240px] bg-card p-5 border border-border shadow-[0_20px_50px_-30px_rgba(0,0,0,0.5)]">
            <p className="font-serif text-base italic text-foreground leading-snug">
              {t.pullquote}
            </p>
            <span className="brass-rule mt-3" aria-hidden />
          </div>
        </div>
      </div>
    </section>
  );
}

export { hero720w, hero1080w, hero1600w };
