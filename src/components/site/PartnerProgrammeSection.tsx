import { localizedPath, useLocale } from "@/i18n/context";
import { Link } from "@tanstack/react-router";

const COPY = {
  en: {
    eyebrow: "Partner Programme",
    heading: "Qualified opportunities through responsible channels.",
    body: "Our partner programme connects selected professionals and companies with structured paths for digital trust, advisory referrals and secure client journeys — always subject to eligibility, approval and jurisdiction-specific requirements.",
    note: "Partner paths may involve regulated products or services. We do not promise automatic approval, financial returns or guaranteed outcomes.",
    ctaPrimary: "Explore the Partner Programme",
    ctaSecondary: "Book a conversation",
  },
  pt: {
    eyebrow: "Programa de Parceiros",
    heading: "Oportunidades qualificadas por canais responsáveis.",
    body: "Nosso programa de parceiros conecta profissionais e empresas selecionados a caminhos estruturados de confiança digital, indicações de assessoria e jornadas seguras para clientes — sempre sujeitos a elegibilidade, aprovação e requisitos jurisdicionais.",
    note: "Caminhos de parceiros podem envolver produtos ou serviços regulados. Não prometemos aprovação automática, retorno financeiro ou resultados garantidos.",
    ctaPrimary: "Conhecer o Programa de Parceiros",
    ctaSecondary: "Agendar uma conversa",
  },
} as const;

export function PartnerProgrammeSection() {
  const locale = useLocale();
  const t = COPY[locale];
  const partnerPath = localizedPath("/partner-programme", locale);
  const contactHref = localizedPath("/contact", locale);
  return (
    <section id="partner-programme" className="border-t border-border py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="mt-5 font-serif text-4xl leading-tight text-foreground lg:text-5xl">
            {t.heading}
          </h2>
          <span className="brass-rule mt-6" aria-hidden />
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{t.body}</p>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground/80">{t.note}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={partnerPath as never}
              className="inline-flex items-center bg-foreground px-7 py-3.5 text-sm tracking-wide text-background hover:bg-brass hover:text-charcoal transition-colors"
            >
              {t.ctaPrimary}
            </Link>
            <Link
              to={contactHref as never}
              className="inline-flex items-center border border-border px-7 py-3.5 text-sm text-foreground hover:border-brass hover:text-brass transition-colors min-h-11"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
