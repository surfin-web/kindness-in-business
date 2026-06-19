import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { LocaleProvider } from "@/i18n/context";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";

const LAST_UPDATED = "19 de junho de 2026";

export const Route = createFileRoute("/pt/cookies")({
  head: () => ({
    meta: [
      { title: "Política de Cookies — Kindness in Business Consulting" },
      {
        name: "description",
        content:
          "Quais cookies e armazenamento similar a Kindness in Business Consulting utiliza, por quê, e como controlá-los.",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Política de Cookies — Kindness in Business Consulting" },
      {
        property: "og:description",
        content: "Quais cookies e armazenamento similar utilizamos, por quê, e como controlá-los.",
      },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://kindnessinbusiness.co.uk/pt/cookies" },
      { property: "og:image", content: "https://kindnessinbusiness.co.uk/og-image.jpg" },
      { property: "og:locale", content: "pt_BR" },
    ],
    links: [
      { rel: "canonical", href: "https://kindnessinbusiness.co.uk/pt/cookies" },
      { rel: "alternate", hrefLang: "en", href: "https://kindnessinbusiness.co.uk/cookies" },
      { rel: "alternate", hrefLang: "pt-BR", href: "https://kindnessinbusiness.co.uk/pt/cookies" },
    ],
  }),
  component: CookiePagePt,
});

function CookiePagePt() {
  return (
    <LocaleProvider locale="pt">
      <LegalLayout
        eyebrow="Cookies"
        title="Política de Cookies"
        lastUpdated={LAST_UPDATED}
        intro={
          <>
            Mantemos o uso de cookies e de armazenamento similar do navegador no mínimo
            necessário para que o site funcione bem. Esta página apresenta exatamente o que é
            armazenado, por que é armazenado e como você pode controlar ou remover esses
            dados.
          </>
        }
      >
        <h2>O que consideramos um &ldquo;cookie&rdquo;</h2>
        <p>
          Para fins de clareza, esta política cobre qualquer pequena informação que o site
          armazena no seu dispositivo através do navegador. Isso inclui cookies HTTP
          tradicionais, bem como <em>localStorage</em> e <em>sessionStorage</em>, que se
          comportam de maneira similar do ponto de vista da privacidade.
        </p>

        <h2>Cookies e armazenamento que usamos hoje</h2>

        <h3>Estritamente necessário</h3>
        <ul>
          <li>
            <strong>
              <code>kib_consent_v1</code>
            </strong>{" "}
            (<em>localStorage</em> do navegador) &mdash; lembra se você aceitou ou recusou os
            cookies de marketing no nosso banner, para que não perguntemos novamente a cada
            visita. Armazenado localmente no seu navegador. Nunca lemos esse valor a partir
            dos nossos servidores.
          </li>
        </ul>
        <p>
          Essa é a única peça de armazenamento que este site define neste momento. Não
          implantamos atualmente cookies de publicidade, de redes sociais ou de analytics de
          terceiros neste domínio.
        </p>

        <h3>Marketing e analytics &mdash; somente se você aceitar</h3>
        <p>
          Se você escolher &ldquo;Aceitar tudo&rdquo; no banner, poderemos, no futuro, carregar
          scripts de analytics ou de atribuição de marketing centrados em privacidade. Até essa
          mudança ser feita e anunciada, sua aceitação apenas registra sua preferência e não
          carrega nenhum script adicional. Atualizaremos esta política e solicitaremos sua
          renovação antes que qualquer ferramenta nova entre em operação.
        </p>

        <h2>Terceiros carregados por este site</h2>
        <ul>
          <li>
            <strong>Google Fonts</strong> &mdash; carregamos as tipografias Cormorant Garamond
            e Poppins via <code>fonts.googleapis.com</code> e <code>fonts.gstatic.com</code>.
            O Google recebe seu endereço IP e metadados básicos da requisição.{" "}
            <strong>Nenhum cookie é definido no nosso domínio</strong> por causa disso.
          </li>
          <li>
            <strong>Link WhatsApp / wa.me</strong> &mdash; clicar no botão
            &ldquo;Continuar pelo WhatsApp&rdquo; leva você para <code>wa.me</code>, operado
            pela Meta Platforms. Não embedamos o WhatsApp nesta página, então nada é carregado
            da Meta a menos que você clique para sair daqui.
          </li>
        </ul>

        <h2>Como controlar ou apagar cookies</h2>
        <p>Você pode mudar sua escolha a qualquer momento:</p>
        <ul>
          <li>
            <strong>Pelo banner de cookies</strong>: limpe o armazenamento do site no seu
            navegador (em &ldquo;cookies e dados do site&rdquo; ou &ldquo;configurações do
            site&rdquo; na privacidade do seu navegador) e o banner reaparecerá na próxima
            visita.
          </li>
          <li>
            <strong>Bloqueando cookies no navegador</strong>: todos os navegadores principais
            permitem bloquear ou apagar cookies e localStorage de forma global ou por site.
            Ajuda do{" "}
            <a href="https://support.google.com/chrome/answer/95647?hl=pt-BR" rel="noopener noreferrer" target="_blank">
              Chrome
            </a>
            ,{" "}
            <a href="https://support.mozilla.org/pt-BR/kb/limpe-cookies-e-dados-de-sites-no-firefox" rel="noopener noreferrer" target="_blank">
              Firefox
            </a>
            ,{" "}
            <a href="https://support.apple.com/pt-br/guide/safari/sfri11471/mac" rel="noopener noreferrer" target="_blank">
              Safari
            </a>{" "}
            e{" "}
            <a href="https://support.microsoft.com/pt-br/microsoft-edge/excluir-cookies-no-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" rel="noopener noreferrer" target="_blank">
              Edge
            </a>{" "}
            mostram o passo a passo.
          </li>
          <li>
            <strong>Use uma janela anônima</strong>: qualquer armazenamento criado em janela
            privada / anônima é descartado quando você a fecha.
          </li>
        </ul>
        <p>
          Bloquear a entrada de consentimento não quebra o site &mdash; você apenas verá o
          banner em todas as visitas.
        </p>

        <h2>Alterações desta política</h2>
        <p>
          Se introduzirmos novos cookies, atualizaremos esta página e resetaremos o banner de
          consentimento para que você possa revisar as mudanças. Veja nossa{" "}
          <Link to="/pt/privacy">Política de Privacidade</Link> para o panorama mais amplo de
          como tratamos dados pessoais.
        </p>

        <h2>Contato</h2>
        <p>
          Para dúvidas sobre cookies ou esta política, escreva para{" "}
          <a href={EMAIL_HREF}>{EMAIL}</a> com o assunto &ldquo;Cookies&rdquo;.
        </p>
      </LegalLayout>
    </LocaleProvider>
  );
}
