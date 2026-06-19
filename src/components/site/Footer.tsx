import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Youtube } from "lucide-react";
import { WordMark } from "./WordMark";
import {
  ADDRESS_LINES,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/analytics";
import { useLocale, useLocalizedPath } from "@/i18n/context";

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
      "Kindness as an executive capability for culture, communication and performance.",
    socialAria: (label: string) => `Cláudio Pelizari on ${label}`,
    navigate: "Navigate",
    studio: "Studio",
    nav: [
      ["#about", "About"],
      ["#pillars", "Pillars"],
      ["#principles", "Principles"],
      ["#conversation", "The Kindness Conversation"],
      ["#contact", "Contact"],
    ] as const,
    alsoFrom: "Also from Cláudio Pelizari",
    leadershape: "LeaderShape Global",
    leadershapeDesc:
      "Latin America & International Faculty — transpersonal leadership development.",
    digital: "Certificado Digital Global",
    digitalDesc:
      "Brazilian ICP-Brasil digital certificates issued abroad — e-CPF & e-CNPJ.",
    rights: (year: number) =>
      `© ${year} Kindness in Business Consulting. All rights reserved.`,
    privacy: "Privacy Policy",
    cookies: "Cookie Policy",
  },
  pt: {
    tagline:
      "Gentileza como capacidade executiva para cultura, comunicação e desempenho.",
    socialAria: (label: string) => `Cláudio Pelizari no ${label}`,
    navigate: "Navegue",
    studio: "Estúdio",
    nav: [
      ["#about", "Sobre"],
      ["#pillars", "Pilares"],
      ["#principles", "Princípios"],
      ["#conversation", "The Kindness Conversation"],
      ["#contact", "Contato"],
    ] as const,
    alsoFrom: "Outros projetos do Cláudio Pelizari",
    leadershape: "LeaderShape Global",
    leadershapeDesc:
      "Faculty para América Latina e Internacional — desenvolvimento de liderança transpessoal.",
    digital: "Certificado Digital Global",
    digitalDesc:
      "Certificados digitais ICP-Brasil emitidos no exterior — e-CPF & e-CNPJ.",
    rights: (year: number) =>
      `© ${year} Kindness in Business Consulting. Todos os direitos reservados.`,
    privacy: "Política de Privacidade",
    cookies: "Política de Cookies",
  },
} as const;

export function Footer() {
  const year = new Date().getFullYear();
  const t = COPY[useLocale()];
  const privacyPath = useLocalizedPath("/privacy");
  const cookiesPath = useLocalizedPath("/cookies");

  return (
    <footer className="bg-charcoal text-ivory pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <WordMark tone="light" />
            <p className="mt-6 text-sm text-ivory/65 leading-relaxed max-w-xs">{t.tagline}</p>
            <span className="brass-rule mt-6 block" aria-hidden />
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.socialAria(label)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory/75 hover:border-brass hover:text-brass transition-colors"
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
                  <a href={h} className="text-ivory/75 hover:text-brass transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <p className="eyebrow text-brass-soft">{t.studio}</p>
            <ul className="mt-5 space-y-2 text-sm text-ivory/75">
              <li>
                <a href={EMAIL_HREF} className="hover:text-brass">{EMAIL}</a>
              </li>
              <li>
                <a href={PHONE_HREF} className="hover:text-brass">{PHONE_DISPLAY}</a>
              </li>
              <li className="pt-2">
                <address className="not-italic leading-relaxed">
                  {ADDRESS_LINES.map((l) => (
                    <div key={l}>{l}</div>
                  ))}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-ivory/15">
          <p className="eyebrow text-brass-soft">{t.alsoFrom}</p>
          <ul className="mt-4 grid gap-3 text-sm text-ivory/75 sm:grid-cols-2">
            <li>
              <a
                href="https://www.leadershapeglobal.com/claudio-pelizari"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="text-ivory/90 group-hover:text-brass transition-colors">
                  {t.leadershape}
                </span>
                <span className="text-xs text-ivory/55">{t.leadershapeDesc}</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.certificadodigitalglobal.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex flex-col"
              >
                <span className="text-ivory/90 group-hover:text-brass transition-colors">
                  {t.digital}
                </span>
                <span className="text-xs text-ivory/55">{t.digitalDesc}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-10 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-xs text-ivory/55">
          <p>{t.rights(year)}</p>
          <div className="flex gap-6">
            <Link to={privacyPath as never} className="hover:text-brass">
              {t.privacy}
            </Link>
            <Link to={cookiesPath as never} className="hover:text-brass">
              {t.cookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
