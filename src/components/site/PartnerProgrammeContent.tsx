import { AnswerFirstBlock } from "@/components/geo/AnswerFirstBlock";
import { CitableTable } from "@/components/geo/CitableTable";
import { DefinitionBlock } from "@/components/geo/DefinitionBlock";
import { VisibleFaq } from "@/components/geo/VisibleFaq";
import { WhoHowWhySection } from "@/components/geo/WhoHowWhySection";
import { DEFINITIONS, PARTNER_PATHS_TABLE, WHO_HOW_WHY } from "@/content/geo/high-intent-pages";
import { Link } from "@tanstack/react-router";
import { localizedPath, useLocale } from "@/i18n/context";
import { trackContactCtaClick } from "@/lib/analytics";
import {
  PARTNER_ANSWER_FIRST,
  PARTNER_ANSWER_FIRST_PT,
  PARTNER_FAQ,
  PARTNER_FAQ_PT,
} from "@/lib/geo/content";
import { PartnerApplicationForm } from "./PartnerApplicationForm";
import { lazy, Suspense, useEffect, useState } from "react";

const KindnessPartnerAssistant = lazy(() =>
  import("./KindnessPartnerAssistant").then((m) => ({ default: m.KindnessPartnerAssistant })),
);

function DeferredPartnerAssistant() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const idle = window.requestIdleCallback?.(() => setReady(true), { timeout: 3000 });
    const timeout = window.setTimeout(() => setReady(true), idle ? 3000 : 1500);
    return () => {
      if (idle) window.cancelIdleCallback?.(idle);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!ready) {
    return <div className="min-h-[320px] rounded-lg border border-border bg-card/40" aria-hidden />;
  }

  return (
    <Suspense
      fallback={
        <div
          className="min-h-[320px] rounded-lg border border-border bg-card/40 animate-pulse"
          aria-hidden
        />
      }
    >
      <KindnessPartnerAssistant />
    </Suspense>
  );
}

const COPY = {
  en: {
    hero: {
      eyebrow: "Partner Programme",
      title: "Become a Kindness Partner",
      subtitle: "Build a trusted digital business between Europe and Brazil.",
      p1: "The Kindness Partner Programme is designed for professionals, consultants and business connectors who want to introduce secure digital services, Brazilian digital certificates and selected business opportunities to international clients.",
      p2: "We help partners identify the right path, understand the requirements and operate with clear communication, responsible processes and trusted support.",
      ctaApply: "Apply to become a partner",
      ctaIntro: "Book an introduction call",
    },
    who: {
      eyebrow: "Audience",
      title: "Who is this for?",
      intro:
        "This programme is designed for people and companies with access to international communities, professional networks or clients who need secure digital services between Europe and Brazil.",
      cards: [
        {
          title: "Brazilian communities abroad",
          body: "For people connected to Brazilians living in the UK or Europe.",
        },
        {
          title: "Professional services",
          body: "For accountants, lawyers, immigration consultants and business advisors.",
        },
        {
          title: "Business connectors",
          body: "For commercial agents, consultants and entrepreneurs with B2B relationships.",
        },
        {
          title: "Corporate channels",
          body: "For companies serving clients with documentation, identity, onboarding or cross-border needs.",
        },
      ],
    },
    paths: {
      eyebrow: "Partner paths",
      title: "Choose your partner path",
      items: [
        {
          title: "Digital Certificate Partner",
          body: "Introduce Brazilian digital certificate solutions for individuals and companies abroad.",
          detail:
            "Typical needs include e-CPF, e-CNPJ, renewals, digital signing and Brazil-related tax, legal, corporate or banking access.",
        },
        {
          title: "Business Solutions Introducer",
          body: "Introduce selected business and financial solution opportunities through approved and compliant channels.",
          detail:
            "This path is designed for professionals with a qualified network who want to generate business opportunities without acting outside their regulatory permissions.",
        },
        {
          title: "Secure Platform Partner",
          body: "Refer companies that need websites, client portals, onboarding flows, document workflows and secure digital platforms.",
          detail: "",
        },
      ],
      compliance:
        "Some products and services may be subject to regulatory approval, partner eligibility and jurisdiction-specific requirements. The Partner Assistant and website do not provide financial advice or approve regulated activity.",
    },
    how: {
      eyebrow: "Process",
      title: "How it works",
      steps: [
        {
          num: "01",
          title: "Apply",
          body: "Tell us where you are based, who you serve and which partner path interests you.",
        },
        {
          num: "02",
          title: "Qualify",
          body: "We review your profile, audience, business structure and regulatory position.",
        },
        {
          num: "03",
          title: "Start",
          body: "Approved partners receive onboarding, commercial materials and access to the appropriate operating process.",
        },
      ],
    },
    requirements: {
      eyebrow: "Requirements",
      title: "Partner requirements",
      generalTitle: "General requirements",
      general: [
        "Right to work or operate in your country.",
        "Clear professional conduct.",
        "A defined target audience or business network.",
        "Ability to follow approved communication guidelines.",
        "Data protection awareness.",
        "Commitment to accurate and responsible communication.",
      ],
      certTitle: "Digital Certificate Partner",
      cert: [
        "Ability to serve Brazilian individuals or companies abroad.",
        "Understanding of Brazil-related document needs.",
        "Willingness to follow certificate process guidelines.",
        "Business registration may be required depending on the partnership model.",
      ],
      businessTitle: "Business Solutions Introducer",
      business: [
        "No financial advice unless properly authorised.",
        "No product recommendation without approval.",
        "No earnings, returns or guarantees in marketing.",
        "Regulated-product communication must follow the authorised partner's rules.",
        "FCA status, Appointed Representative status or approved introducer model may be required.",
      ],
    },
  },
  pt: {
    hero: {
      eyebrow: "Programa de Parceiros",
      title: "Torne-se um Parceiro Kindness",
      subtitle: "Construa um negócio digital de confiança entre Europa e Brasil.",
      p1: "O Programa de Parceiros Kindness foi criado para profissionais, consultores e conectores de negócios que desejam apresentar serviços digitais seguros, certificados digitais brasileiros e oportunidades comerciais selecionadas a clientes internacionais.",
      p2: "Ajudamos parceiros a identificar o caminho certo, entender os requisitos e operar com comunicação clara, processos responsáveis e apoio confiável.",
      ctaApply: "Candidatar-se a parceiro",
      ctaIntro: "Agendar call de introdução",
    },
    who: {
      eyebrow: "Público",
      title: "Para quem é?",
      intro:
        "Este programa é para pessoas e empresas com acesso a comunidades internacionais, redes profissionais ou clientes que precisam de serviços digitais seguros entre Europa e Brasil.",
      cards: [
        {
          title: "Comunidades brasileiras no exterior",
          body: "Para quem está conectado a brasileiros no Reino Unido ou Europa.",
        },
        {
          title: "Serviços profissionais",
          body: "Contadores, advogados, consultores de imigração e assessores de negócios.",
        },
        {
          title: "Conectores de negócios",
          body: "Agentes comerciais, consultores e empreendedores com relações B2B.",
        },
        {
          title: "Canais corporativos",
          body: "Empresas que atendem clientes com documentação, identidade, onboarding ou necessidades transfronteiriças.",
        },
      ],
    },
    paths: {
      eyebrow: "Caminhos",
      title: "Escolha seu caminho de parceiro",
      items: [
        {
          title: "Parceiro de Certificado Digital",
          body: "Apresente soluções de certificado digital brasileiro para pessoas e empresas no exterior.",
          detail:
            "Necessidades típicas: e-CPF, e-CNPJ, renovações, assinatura digital e acesso fiscal, jurídico, corporativo ou bancário relacionado ao Brasil.",
        },
        {
          title: "Introducer de Soluções de Negócios",
          body: "Apresente oportunidades selecionadas de negócios e soluções financeiras por canais aprovados e conformes.",
          detail:
            "Para profissionais com rede qualificada que desejam gerar oportunidades sem agir fora de suas permissões regulatórias.",
        },
        {
          title: "Parceiro de Plataforma Segura",
          body: "Indique empresas que precisam de sites, portais de clientes, onboarding, fluxos documentais e plataformas digitais seguras.",
          detail: "",
        },
      ],
      compliance:
        "Alguns produtos e serviços podem estar sujeitos a aprovação regulatória, elegibilidade de parceiro e requisitos jurisdicionais. O Assistente de Parceiros e o site não oferecem assessoria financeira nem aprovam atividade regulada.",
    },
    how: {
      eyebrow: "Processo",
      title: "Como funciona",
      steps: [
        {
          num: "01",
          title: "Candidatar-se",
          body: "Conte onde está baseado, quem atende e qual caminho de parceiro lhe interessa.",
        },
        {
          num: "02",
          title: "Qualificar",
          body: "Analisamos seu perfil, público, estrutura de negócios e posição regulatória.",
        },
        {
          num: "03",
          title: "Iniciar",
          body: "Parceiros aprovados recebem onboarding, materiais comerciais e acesso ao processo operacional adequado.",
        },
      ],
    },
    requirements: {
      eyebrow: "Requisitos",
      title: "Requisitos do parceiro",
      generalTitle: "Requisitos gerais",
      general: [
        "Direito de trabalhar ou operar em seu país.",
        "Conduta profissional clara.",
        "Público-alvo ou rede de negócios definida.",
        "Capacidade de seguir diretrizes de comunicação aprovadas.",
        "Consciência de proteção de dados.",
        "Compromisso com comunicação precisa e responsável.",
      ],
      certTitle: "Parceiro de Certificado Digital",
      cert: [
        "Capacidade de atender brasileiros ou empresas brasileiras no exterior.",
        "Compreensão de necessidades documentais relacionadas ao Brasil.",
        "Disposição para seguir diretrizes do processo de certificados.",
        "Registro empresarial pode ser exigido conforme o modelo de parceria.",
      ],
      businessTitle: "Introducer de Soluções de Negócios",
      business: [
        "Sem assessoria financeira salvo se devidamente autorizado.",
        "Sem recomendação de produto sem aprovação.",
        "Sem promessas de ganhos, retorno ou garantias em marketing.",
        "Comunicação de produtos regulados deve seguir as regras do parceiro autorizado.",
        "Status FCA, Appointed Representative ou modelo de introducer aprovado podem ser exigidos.",
      ],
    },
  },
} as const;

export function PartnerProgrammeContent() {
  const locale = useLocale();
  const t = COPY[locale];
  const contactHref = localizedPath("/contact", locale);

  return (
    <>
      <section className="border-b border-border pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 relative bg-glow-radial">
          <span className="eyebrow">{t.hero.eyebrow}</span>
          <h1 className="mt-5 font-serif text-4xl leading-tight text-foreground sm:text-5xl lg:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-4 text-xl text-brass-soft">{t.hero.subtitle}</p>
          <span className="brass-rule mt-8 block" aria-hidden />
          <p className="mt-8 max-w-3xl text-lg text-muted-foreground">{t.hero.p1}</p>
          <p className="mt-4 max-w-3xl text-base text-muted-foreground">{t.hero.p2}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#apply"
              className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm text-background hover:bg-brass hover:text-charcoal transition-colors"
            >
              {t.hero.ctaApply}
            </a>
            <Link
              to={contactHref as never}
              onClick={() => trackContactCtaClick("hero")}
              className="inline-flex items-center border border-border px-7 py-3.5 text-sm text-foreground hover:border-brass transition-colors min-h-11"
            >
              {t.hero.ctaIntro}
            </Link>
          </div>
          <AnswerFirstBlock
            content={locale === "pt" ? PARTNER_ANSWER_FIRST_PT : PARTNER_ANSWER_FIRST}
            locale={locale}
          />
          <DefinitionBlock term="Kindness Partner" definition={DEFINITIONS.partner} />
          <nav
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
            aria-label="Partner path detail pages"
          >
            <Link
              to="/partner-programme/digital-certificate-partner"
              className="text-brass underline underline-offset-4 hover:text-brass-soft"
            >
              Digital Certificate Partner
            </Link>
            <Link
              to="/partner-programme/business-solutions-introducer"
              className="text-brass underline underline-offset-4 hover:text-brass-soft"
            >
              Business Solutions Introducer
            </Link>
            <Link
              to="/secure-platforms"
              className="text-brass underline underline-offset-4 hover:text-brass-soft"
            >
              Secure Platforms overview
            </Link>
            <Link
              to="/secure-platforms/client-portals-cross-border-business"
              className="text-brass underline underline-offset-4 hover:text-brass-soft"
            >
              Secure client portals
            </Link>
          </nav>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">{t.who.eyebrow}</span>
          <h2 className="mt-4 font-serif text-3xl text-foreground lg:text-4xl">{t.who.title}</h2>
          <p className="mt-6 max-w-3xl text-muted-foreground">{t.who.intro}</p>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.who.cards.map((card) => (
              <li key={card.title} className="h-full">
                <div className="flex h-full flex-col border border-border bg-card p-6">
                  <h3 className="font-serif text-xl text-foreground">{card.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{card.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">{t.paths.eyebrow}</span>
          <h2 className="mt-4 font-serif text-3xl text-foreground lg:text-4xl">{t.paths.title}</h2>
          <ul className="mt-12 grid gap-8 lg:grid-cols-3">
            {t.paths.items.map((item) => (
              <li key={item.title} className="h-full">
                <div className="flex h-full flex-col border border-border bg-background p-8">
                  <h3 className="font-serif text-2xl text-foreground">{item.title}</h3>
                  <span className="brass-rule mt-4 block" aria-hidden />
                  <p className="mt-4 text-sm text-muted-foreground">{item.body}</p>
                  {item.detail && (
                    <p className="mt-3 text-sm text-muted-foreground/90">{item.detail}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-3xl text-xs text-muted-foreground border-l border-brass/40 pl-4">
            {t.paths.compliance}
          </p>
          <CitableTable {...PARTNER_PATHS_TABLE} />
        </div>
      </section>

      <section className="py-16 lg:py-20 border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <VisibleFaq
            title={locale === "pt" ? "Perguntas frequentes" : "Frequently asked questions"}
            items={locale === "pt" ? PARTNER_FAQ_PT : PARTNER_FAQ}
          />
          <WhoHowWhySection content={WHO_HOW_WHY.partner} locale={locale} />
        </div>
      </section>

      <section className="py-20 lg:py-28 border-b border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">{t.how.eyebrow}</span>
          <h2 className="mt-4 font-serif text-3xl text-foreground lg:text-4xl">{t.how.title}</h2>
          <ol className="mt-12 grid gap-8 lg:grid-cols-3">
            {t.how.steps.map((step) => (
              <li key={step.num} className="border-t border-brass pt-6">
                <span className="text-xs tracking-[0.22em] text-brass">{step.num}</span>
                <h3 className="mt-3 font-serif text-2xl text-foreground">{step.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-b border-border bg-secondary">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <span className="eyebrow">{t.requirements.eyebrow}</span>
          <h2 className="mt-4 font-serif text-3xl text-foreground lg:text-4xl">
            {t.requirements.title}
          </h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            <div>
              <h3 className="font-serif text-xl text-foreground">{t.requirements.generalTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {t.requirements.general.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brass">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl text-foreground">{t.requirements.certTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {t.requirements.cert.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brass">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl text-foreground">{t.requirements.businessTitle}</h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {t.requirements.business.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-brass">—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <PartnerApplicationForm />
            </div>
            <div className="lg:col-span-5">
              <DeferredPartnerAssistant />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
