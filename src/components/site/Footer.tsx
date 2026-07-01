import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Youtube } from "lucide-react";
import { WordMark } from "./WordMark";
import { openConsentPreferences } from "@/lib/consent";
import {
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_URL,
  ADDRESS_LINES,
} from "@/lib/analytics";
import { localizedPath, useLocale } from "@/i18n/context";

const SOCIAL_LINKS = [
  {
    href: "https://www.linkedin.com/in/cl%C3%A1udio-pelizari-2aa9b28b/",
    label: "LinkedIn",
    Icon: Linkedin,
  },
  {
    href: "https://www.facebook.com/claudio.pelizari.90",
    label: "Facebook",
    Icon: Facebook,
  },
  {
    href: "https://www.youtube.com/@EtiquetaEmpresarial1",
    label: "YouTube",
    Icon: Youtube,
  },
] as const;

const COPY = {
  en: {
    tagline:
      "London-based advisory and digital trust for responsible growth between Europe and Brazil.",
    socialAria: (label: string) => `Cláudio Pelizari on ${label}`,
    navigate: "Navigate",
    cookiePreferences: "Cookie preferences",
    company: "Company",
    nav: [
      ["/about", "About"],
      ["/advisory", "Advisory"],
      ["/digital-trust", "Digital Trust"],
      ["/partner-programme", "Partner Programme"],
      ["/the-kindness-conversation", "The Kindness Conversation"],
      ["/contact", "Contact"],
    ] as const,
    legal: [
      ["/privacy-policy", "Privacy Policy"],
      ["/cookie-policy", "Cookie Policy"],
      ["/terms-of-use", "Terms of Use"],
    ] as const,
    alsoFrom: "Also from Cláudio Pelizari",
    leadershape: "LeaderShape Global",
    leadershapeDesc:
      "Latin America & International Faculty — transpersonal leadership development.",
    digital: "Certificado Digital Global",
    digitalDesc: "Brazilian ICP-Brasil digital certificates issued abroad — e-CPF & e-CNPJ.",
    companyName: "Kindness in Business Consulting Ltd",
    companyNumber: "Company number: [TODO: insert official company number]",
    registeredOffice: `Registered office: ${ADDRESS_LINES.join(", ")}`,
    jurisdiction: "Registered in England and Wales",
    phoneWhatsapp: "Phone / WhatsApp:",
    disclaimer:
      "Kindness in Business does not provide financial advice through this website or assistant. Some partner paths may involve regulated products or services and are subject to eligibility, approval and jurisdiction-specific requirements.",
    rights: (year: number) => `© ${year} Kindness in Business Consulting Ltd. All rights reserved.`,
  },
  pt: {
    tagline:
      "Assessoria e confiança digital sediada em Londres para crescimento responsável entre Europa e Brasil.",
    socialAria: (label: string) => `Cláudio Pelizari no ${label}`,
    navigate: "Navegue",
    cookiePreferences: "Preferências de cookies",
    company: "Empresa",
    nav: [
      ["/about", "Sobre"],
      ["/advisory", "Assessoria"],
      ["/digital-trust", "Confiança Digital"],
      ["/partner-programme", "Programa de Parceiros"],
      ["/the-kindness-conversation", "The Kindness Conversation"],
      ["/contact", "Contato"],
    ] as const,
    legal: [
      ["/privacy-policy", "Política de Privacidade"],
      ["/cookie-policy", "Política de Cookies"],
      ["/terms-of-use", "Termos de Uso"],
    ] as const,
    alsoFrom: "Outros projetos do Cláudio Pelizari",
    leadershape: "LeaderShape Global",
    leadershapeDesc:
      "Faculty para América Latina e Internacional — desenvolvimento de liderança transpessoal.",
    digital: "Certificado Digital Global",
    digitalDesc: "Certificados digitais ICP-Brasil emitidos no exterior — e-CPF & e-CNPJ.",
    companyName: "Kindness in Business Consulting Ltd",
    companyNumber: "Número da empresa: [TODO: insert official company number]",
    registeredOffice: `Endereço registrado: ${ADDRESS_LINES.join(", ")}`,
    jurisdiction: "Registrada na Inglaterra e País de Gales",
    phoneWhatsapp: "Telefone / WhatsApp:",
    disclaimer:
      "A Kindness in Business não oferece assessoria financeira por meio deste site ou assistente. Alguns caminhos de parceiros podem envolver produtos ou serviços regulados e estão sujeitos a elegibilidade, aprovação e requisitos jurisdicionais.",
    rights: (year: number) =>
      `© ${year} Kindness in Business Consulting Ltd. Todos os direitos reservados.`,
  },
} as const;

export function Footer() {
  const year = new Date().getFullYear();
  const locale = useLocale();
  const t = COPY[locale];

  return (
    <footer className="bg-card border-t border-border pt-20 pb-10 footer-with-sticky-cta">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <WordMark tone="light" />
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.tagline}
            </p>
            <span className="brass-rule mt-6 block" aria-hidden />
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.socialAria(label)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-brass hover:text-brass transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-brass-soft">{t.navigate}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {t.nav.map(([h, l]) => (
                <li key={h}>
                  {h.startsWith("#") ? (
                    <a
                      href={h}
                      className="text-muted-foreground hover:text-brass transition-colors"
                    >
                      {l}
                    </a>
                  ) : (
                    <Link
                      to={localizedPath(h, locale) as never}
                      className="text-muted-foreground hover:text-brass transition-colors"
                    >
                      {l}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-brass-soft">{t.company}</p>
            <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
              <li className="text-foreground/90">{t.companyName}</li>
              <li>{t.companyNumber}</li>
              <li>{t.registeredOffice}</li>
              <li>{t.jurisdiction}</li>
              <li className="pt-2">
                <a href={EMAIL_HREF} className="hover:text-brass">
                  {EMAIL}
                </a>
              </li>
              <li>
                {t.phoneWhatsapp}{" "}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  {PHONE_DISPLAY}
                </a>
                {" · "}
                <a href={PHONE_HREF} className="hover:text-brass">
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
              {t.legal.map(([path, label]) => (
                <li key={path}>
                  <Link to={localizedPath(path, locale) as never} className="hover:text-brass">
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openConsentPreferences()}
                  className="hover:text-brass underline-offset-2 hover:underline"
                >
                  {t.cookiePreferences}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border">
          <p className="eyebrow text-brass-soft">{t.alsoFrom}</p>
          <ul className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            <li>
              <a
                href="https://www.leadershapeglobal.com/claudio-pelizari"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="text-foreground/90 group-hover:text-brass transition-colors">
                  {t.leadershape}
                </span>
                <span className="text-xs text-muted-foreground/80">{t.leadershapeDesc}</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.certificadodigitalglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="text-foreground/90 group-hover:text-brass transition-colors">
                  {t.digital}
                </span>
                <span className="text-xs text-muted-foreground/80">{t.digitalDesc}</span>
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-10 pt-6 border-t border-border text-xs leading-relaxed text-muted-foreground/80">
          {t.disclaimer}
        </p>

        <div className="mt-6 text-xs text-muted-foreground/70">
          <p>{t.rights(year)}</p>
        </div>
      </div>
    </footer>
  );
}
