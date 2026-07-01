import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";
import { LocaleProvider } from "@/i18n/context";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 de junho de 2026";

export const Route = createFileRoute("/pt/terms-of-use")({
  head: () =>
    pageHead({
      title: PAGE_META.terms.title,
      description: PAGE_META.terms.description,
      path: "/terms-of-use",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Termos de Uso", path: "/pt/terms-of-use" },
      ],
    }),
  component: PtTermsPage,
});

function PtTermsPage() {
  return (
    <LocaleProvider locale="pt">
      <LegalLayout
        eyebrow="Legal"
        title="Termos de Uso"
        lastUpdated={LAST_UPDATED}
        lastUpdatedLabel="Última atualização:"
        intro={
          <>
            Estes termos regem o uso do site Kindness in Business, nossa experiência de assistente
            guiado e quaisquer caminhos de parceiros referenciados neste site. Ao usar o site, você
            concorda com estes termos.
          </>
        }
      >
        <h2>Sobre este site</h2>
        <p>
          A Kindness in Business Consulting Ltd (&ldquo;Kindness in Business&rdquo;,
          &ldquo;nós&rdquo;) fornece informações sobre serviços de assessoria, apoio em confiança
          digital e programas de parceiros para profissionais e empresas internacionais que operam
          entre Europa e Brasil.
        </p>

        <h2>Sem assessoria financeira</h2>
        <p>
          Nada neste site ou em nosso assistente guiado constitui assessoria financeira, de
          investimentos, jurídica ou fiscal. A Kindness in Business não oferece assessoria
          financeira por meio deste site ou assistente.
        </p>

        <h2>Caminhos de parceiros e serviços regulados</h2>
        <p>
          Alguns caminhos de parceiros podem envolver produtos ou serviços regulados e estão
          sujeitos a elegibilidade, aprovação e requisitos jurisdicionais. Não prometemos aprovação
          automática, retorno financeiro ou resultados garantidos.
        </p>

        <h2>Serviços de confiança digital</h2>
        <p>
          O apoio a certificados digitais foca certificados brasileiros e necessidades de identidade
          relacionadas ao Brasil. Não substitui serviços qualificados do Reino Unido ou da UE, salvo
          quando expressamente fornecidos por um provedor autorizado e aplicável.
        </p>

        <h2>Suas responsabilidades</h2>
        <p>
          Você concorda em fornecer informações precisas ao nos contatar e em usar este site
          conforme a lei aplicável. Não deve usar o site de forma indevida, tentar acesso não
          autorizado ou usar meios automatizados para extrair conteúdo sem permissão.
        </p>

        <h2>Propriedade intelectual</h2>
        <p>
          O conteúdo deste site, incluindo textos, design e The Kindness Conversation&trade;, é de
          propriedade da Kindness in Business ou licenciado a ela, salvo indicação em contrário. Não
          pode reproduzi-lo sem consentimento prévio por escrito.
        </p>

        <h2>Limitação de responsabilidade</h2>
        <p>
          Na máxima extensão permitida por lei, excluímos responsabilidade por perdas indiretas ou
          consequenciais decorrentes do uso deste site. Nada nestes termos limita responsabilidade
          onde a lei não permitir.
        </p>

        <h2>Alterações</h2>
        <p>
          Podemos atualizar estes termos de tempos em tempos. A data no topo desta página indica
          quando foram revisados pela última vez.
        </p>

        <h2>Contato</h2>
        <p>
          Dúvidas sobre estes termos: <a href={EMAIL_HREF}>{EMAIL}</a>. Consulte também nossa{" "}
          <Link to="/pt/privacy-policy">Política de Privacidade</Link> e{" "}
          <Link to="/pt/cookie-policy">Política de Cookies</Link>.
        </p>
      </LegalLayout>
    </LocaleProvider>
  );
}
