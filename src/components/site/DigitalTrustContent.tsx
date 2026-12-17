import { Link } from "@tanstack/react-router";
import { localizedPath, useLocale } from "@/i18n/context";
import { trackContactCtaClick } from "@/lib/analytics";
import { AnswerFirstBlock } from "@/components/geo/AnswerFirstBlock";
import { CitableTable } from "@/components/geo/CitableTable";
import { DefinitionBlock } from "@/components/geo/DefinitionBlock";
import { VisibleFaq } from "@/components/geo/VisibleFaq";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { CERT_COMPARE_TABLE, DEFINITIONS, WHO_HOW_WHY } from "@/content/geo/high-intent-pages";
import {
  DIGITAL_TRUST_ANSWER_FIRST,
  DIGITAL_TRUST_ANSWER_FIRST_PT,
  DIGITAL_TRUST_FAQ,
  DIGITAL_TRUST_FAQ_PT,
} from "@/lib/geo/content";

const COPY = {
  en: {
    eyebrow: "Digital Trust",
    title: "Brazilian digital certificates for people and companies abroad.",
    subtitle:
      "Support for e-CPF, e-CNPJ and Brazil-related digital signing needs for international clients.",
    care: "This service focuses on Brazilian digital certificates and Brazil-related identity needs. It does not replace UK or EU qualified trust services unless expressly provided by an authorised and applicable provider.",
    cards: [
      "e-CPF",
      "e-CNPJ",
      "Renewals",
      "Digital signing support",
      "Business support",
      "Partner referrals",
    ],
    ctaPrimary: "Check your certificate path",
    ctaSecondary: "Talk to a consultant",
    homeCta: "View full Digital Trust page",
  },
  pt: {
    eyebrow: "Confiança Digital",
    title: "Certificados digitais brasileiros para pessoas e empresas no exterior.",
    subtitle:
      "Apoio a e-CPF, e-CNPJ e necessidades de assinatura digital relacionadas ao Brasil para clientes internacionais.",
    care: "Este serviço foca certificados digitais brasileiros e necessidades de identidade relacionadas ao Brasil. Não substitui serviços qualificados do Reino Unido ou da UE, salvo quando expressamente fornecidos por um provedor autorizado e aplicável.",
    cards: [
      "e-CPF",
      "e-CNPJ",
      "Renovações",
      "Apoio à assinatura digital",
      "Suporte empresarial",
      "Indicações de parceiros",
    ],
    ctaPrimary: "Verificar seu caminho de certificado",
    ctaSecondary: "Falar com um consultor",
    homeCta: "Ver página completa de Confiança Digital",
  },
} as const;

export function DigitalTrustContent({ variant = "page" }: { variant?: "page" | "teaser" }) {
  const locale = useLocale();
  const t = COPY[locale];
  const digitalTrustPath = localizedPath("/digital-trust", locale);
  const contactHref = localizedPath("/contact", locale);

  return (
    <section
      id={variant === "teaser" ? "digital-trust" : undefined}
      className={variant === "page" ? "" : "border-t border-border py-24 lg:py-32"}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div
          className={(variant === "page" ? "max-w-3xl" : "max-w-2xl") + " relative bg-glow-radial"}
        >
          <span className="eyebrow">{t.eyebrow}</span>
          {variant === "page" ? (
            <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
              {t.title}
            </h1>
          ) : (
            <h2 className="mt-5 font-serif text-3xl leading-tight text-foreground lg:text-4xl">
              {t.title}
            </h2>
          )}
          <span className="brass-rule mt-6 block" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{t.subtitle}</p>
        </div>

        <p className="mt-8 max-w-3xl rounded-sm border border-border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
          {t.care}
        </p>

        {variant === "page" ? (
          <>
            <AnswerFirstBlock
              content={locale === "pt" ? DIGITAL_TRUST_ANSWER_FIRST_PT : DIGITAL_TRUST_ANSWER_FIRST}
              locale={locale}
            />
            <DefinitionBlock
              term="Digital trust between Europe and Brazil"
              definition={DEFINITIONS.digitalTrust}
            />
            <DefinitionBlock
              term="Brazilian digital certificate support abroad"
              definition={DEFINITIONS.brazilianCert}
            />
            <CitableTable {...CERT_COMPARE_TABLE} />
            <nav
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm"
              aria-label="Related digital trust topics"
            >
              <Link
                to="/digital-trust/brazilian-digital-certificate-uk"
                className="text-brass underline underline-offset-4 hover:text-brass-soft"
              >
                Brazilian digital certificate support in the UK
              </Link>
              <Link
                to="/digital-trust/e-cpf-abroad"
                className="text-brass underline underline-offset-4 hover:text-brass-soft"
              >
                e-CPF abroad
              </Link>
              <Link
                to="/digital-trust/e-cnpj-abroad"
                className="text-brass underline underline-offset-4 hover:text-brass-soft"
              >
                e-CNPJ abroad
              </Link>
            </nav>
            <VisibleFaq
              title={locale === "pt" ? "Perguntas frequentes" : "Frequently asked questions"}
              items={locale === "pt" ? DIGITAL_TRUST_FAQ_PT : DIGITAL_TRUST_FAQ}
            />
            <WhoHowWhySection content={WHO_HOW_WHY.digitalTrust} locale={locale} />
          </>
        ) : null}

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.cards.map((card) => (
            <li
              key={card}
              className="border border-border bg-secondary px-6 py-5 text-sm text-foreground/90"
            >
              {card}
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Link
            to={contactHref as never}
            onClick={() => trackContactCtaClick("hero")}
            className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm tracking-wide text-background hover:bg-brass hover:text-charcoal transition-colors min-h-11"
          >
            {t.ctaPrimary}
          </Link>
          <Link
            to={contactHref as never}
            className="inline-flex items-center border border-border px-7 py-3.5 text-sm text-foreground hover:border-brass hover:text-brass transition-colors min-h-11"
          >
            {t.ctaSecondary}
          </Link>
          {variant === "teaser" ? (
            <Link
              to={digitalTrustPath as never}
              className="inline-flex items-center text-sm text-brass underline decoration-brass/60 underline-offset-4 hover:text-brass-soft transition-colors min-h-11"
            >
              {t.homeCta}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
