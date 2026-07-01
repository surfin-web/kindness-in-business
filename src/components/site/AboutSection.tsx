import claudio720 from "@/assets/claudio-portrait-720.jpg?url";
import claudio1080 from "@/assets/claudio-portrait-1080.jpg?url";
import claudio1600 from "@/assets/claudio-portrait-1600.jpg?url";
import claudio720w from "@/assets/claudio-portrait-720.webp?url";
import claudio1080w from "@/assets/claudio-portrait-1080.webp?url";
import claudio1600w from "@/assets/claudio-portrait-1600.webp?url";
import { MessageCircle } from "lucide-react";
import { EMAIL, EMAIL_HREF, WHATSAPP_URL } from "@/lib/analytics";
import { useLocale } from "@/i18n/context";
import { DefinitionBlock } from "@/components/geo/DefinitionBlock";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { DEFINITIONS, WHO_HOW_WHY } from "@/content/geo/high-intent-pages";

const ABOUT_WEBP_SRCSET = `${claudio720w} 720w, ${claudio1080w} 1080w, ${claudio1600w} 1600w`;
const ABOUT_JPG_SRCSET = `${claudio720} 720w, ${claudio1080} 1080w, ${claudio1600} 1600w`;
const ABOUT_SIZES = "(min-width: 1024px) 36vw, 100vw";

const COPY = {
  en: {
    eyebrow: "About",
    heading: "About Kindness in Business",
    imageAlt: "Cláudio Pelizari, founder of Kindness in Business",
    paragraphs: [
      "Kindness in Business is a London-based advisory and digital trust practice helping people, companies and partners operate with more clarity between Europe and Brazil.",
      "The practice combines executive communication, cultural sensitivity, digital identity support and secure business processes for international clients.",
      "Our work is built around one principle: trust is not only a human value. It is a business system.",
      "Through our advisory, digital certificate support and partner programme, we help selected professionals and companies create safer, clearer and more responsible cross-border opportunities.",
    ],
    founderEyebrow: "Founder / Leadership",
    founderName: "Cláudio Pelizari",
    founderBio:
      "Executive advisor with 25+ years supporting leadership, culture and communication across Brazil and international markets — combining discretion, commercial clarity and responsible growth.",
    leadershape: "LeaderShape Global",
    digital: "Certificado Digital Global",
    whatsapp: "WhatsApp",
    email: "Email",
    location: "London · Europe & Brazil",
  },
  pt: {
    eyebrow: "Sobre",
    heading: "Sobre a Kindness in Business",
    imageAlt: "Cláudio Pelizari, fundador da Kindness in Business",
    paragraphs: [
      "A Kindness in Business é uma prática de assessoria e confiança digital sediada em Londres, ajudando pessoas, empresas e parceiros a operar com mais clareza entre Europa e Brasil.",
      "A prática combina comunicação executiva, sensibilidade cultural, apoio à identidade digital e processos seguros de negócios para clientes internacionais.",
      "Nosso trabalho se baseia em um princípio: confiança não é apenas um valor humano. É um sistema de negócios.",
      "Por meio de assessoria, apoio a certificados digitais e programa de parceiros, ajudamos profissionais e empresas selecionados a criar oportunidades transfronteiriças mais seguras, claras e responsáveis.",
    ],
    founderEyebrow: "Fundador / Liderança",
    founderName: "Cláudio Pelizari",
    founderBio:
      "Assessor executivo com mais de 25 anos apoiando liderança, cultura e comunicação no Brasil e em mercados internacionais — combinando discrição, clareza comercial e crescimento responsável.",
    leadershape: "LeaderShape Global",
    digital: "Certificado Digital Global",
    whatsapp: "WhatsApp",
    email: "E-mail",
    location: "Londres · Europa e Brasil",
  },
} as const;

export function AboutSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const t = COPY[useLocale()];
  const locale = useLocale();
  const HeadingTag = headingLevel;
  return (
    <section id="about" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden border border-border transition-image-reveal">
            <picture>
              <source type="image/webp" srcSet={ABOUT_WEBP_SRCSET} sizes={ABOUT_SIZES} />
              <img
                src={claudio1080}
                srcSet={ABOUT_JPG_SRCSET}
                sizes={ABOUT_SIZES}
                alt={t.imageAlt}
                className="h-full w-full object-cover hover-zoom-premium"
                loading="lazy"
                decoding="async"
                width={1080}
                height={1350}
              />
            </picture>
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-8 relative bg-glow-radial">
          <span className="eyebrow">{t.eyebrow}</span>
          <HeadingTag className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {t.heading}
          </HeadingTag>
          <span className="brass-rule mt-6 block" aria-hidden />
          {t.paragraphs.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="mt-6 text-base leading-relaxed text-muted-foreground lg:text-lg"
            >
              {p}
            </p>
          ))}

          <div className="mt-12 border border-border bg-card p-8 relative bg-glow-radial">
            <span className="eyebrow">{t.founderEyebrow}</span>
            <h3 className="mt-4 font-serif text-2xl text-foreground">{t.founderName}</h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.founderBio}</p>
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              <li>
                <a
                  href="https://www.leadershapeglobal.com/claudio-pelizari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass-soft underline decoration-brass decoration-1 underline-offset-2 hover:text-brass"
                >
                  {t.leadershape}
                </a>
              </li>
              <li>
                <a
                  href="https://www.certificadodigitalglobal.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brass-soft underline decoration-brass decoration-1 underline-offset-2 hover:text-brass"
                >
                  {t.digital}
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brass-soft underline decoration-brass decoration-1 underline-offset-2 hover:text-brass"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> {t.whatsapp}
                </a>
              </li>
              <li>
                <a
                  href={EMAIL_HREF}
                  className="text-brass-soft underline decoration-brass decoration-1 underline-offset-2 hover:text-brass"
                >
                  {t.email}: {EMAIL}
                </a>
              </li>
            </ul>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="h-px w-10 bg-brass" aria-hidden />
            <span className="uppercase tracking-[0.22em] text-xs">{t.location}</span>
          </div>

          {headingLevel === "h1" ? (
            <>
              <DefinitionBlock
                term="Digital trust between Europe and Brazil"
                definition={DEFINITIONS.digitalTrust}
              />
              <WhoHowWhySection content={WHO_HOW_WHY.about} locale={locale} />
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
