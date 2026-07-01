import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { LocaleProvider } from "@/i18n/context";
import { EMAIL, EMAIL_HREF } from "@/lib/analytics";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 de junho de 2026";

export const Route = createFileRoute("/pt/cookie-policy")({
  head: () =>
    pageHead({
      title: PAGE_META.cookies.title,
      description: PAGE_META.cookies.description,
      path: "/cookie-policy",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Política de Cookies", path: "/pt/cookie-policy" },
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
        lastUpdatedLabel="Última atualização:"
        intro={
          <>
            Mantemos cookies e armazenamento similar do navegador no mínimo necessário para operar o
            site com responsabilidade. Esta página explica o que armazenamos, por quê e como
            aceitar, recusar ou configurar categorias não essenciais.
          </>
        }
      >
        <h2>O que entendemos por &ldquo;cookies&rdquo;</h2>
        <p>
          Esta política cobre cookies HTTP e tecnologias similares como <em>localStorage</em>, que
          podem guardar pequenos valores de preferência no seu dispositivo.
        </p>

        <h2>Armazenamento essencial (sempre ativo)</h2>
        <ul>
          <li>
            <strong>
              <code>kib_consent_v2</code>
            </strong>{" "}
            (localStorage) — registra suas escolhas de cookies (analytics e marketing
            ligados/desligados) para que o banner não reapareça desnecessariamente. Armazenado
            apenas no seu navegador; não lemos isso no servidor.
          </li>
        </ul>
        <p>
          O armazenamento essencial não exige consentimento porque é estritamente necessário para
          lembrar suas preferências de privacidade (PECR / UK GDPR).
        </p>

        <h2>Analytics (opcional)</h2>
        <p>
          Se você habilitar <strong>Analytics</strong> no banner, podemos registrar eventos
          conscientes da privacidade (por exemplo quais caminhos de página ou formulários foram
          usados) por meio de uma camada de dados preparada para ferramentas como Google Tag Manager
          ou Google Analytics 4. Scripts de terceiros só carregam após esse consentimento; quando
          configurados, listamos o provedor aqui. Cookies ou equivalentes de analytics{" "}
          <strong>não</strong> são definidos sem essa escolha.
        </p>

        <h2>Marketing (opcional)</h2>
        <p>
          Se você habilitar <strong>Marketing</strong>, podemos registrar eventos de atribuição (por
          exemplo quais CTAs de conversa foram usados) para entender como as consultas começam. Não
          usamos perfis publicitários nem vendemos dados. A medição de marketing só roda após essa
          escolha.
        </p>

        <h2>Recursos de terceiros</h2>
        <ul>
          <li>
            <strong>Google Fonts</strong> — tipografia de <code>fonts.googleapis.com</code> e{" "}
            <code>fonts.gstatic.com</code>. O Google recebe endereço IP e metadados da requisição.
            Nenhum cookie de analytics/marketing é definido no nosso domínio por essa requisição.
          </li>
          <li>
            <strong>WhatsApp (wa.me)</strong> — só carrega se você clicar para sair; a Meta opera
            esse serviço sob a política dela.
          </li>
        </ul>

        <h2>Como alterar sua escolha</h2>
        <ul>
          <li>
            Use <strong>Preferências de cookies</strong> no rodapé do site para reabrir o banner e
            configurar categorias.
          </li>
          <li>
            Escolha <strong>Recusar não essenciais</strong> para desabilitar efeitos de analytics e
            marketing.
          </li>
          <li>Limpe os dados do site no navegador para resetar todas as preferências locais.</li>
        </ul>

        <h2>Alterações</h2>
        <p>
          Se adicionarmos novos cookies ou provedores, atualizaremos esta página e pediremos que
          você revise sua escolha. Veja nossa{" "}
          <Link to="/pt/privacy-policy">Política de Privacidade</Link> para o tratamento mais amplo
          de dados.
        </p>

        <h2>Contato</h2>
        <p>
          Dúvidas: <a href={EMAIL_HREF}>{EMAIL}</a> — assunto &ldquo;Cookies&rdquo;.
        </p>
      </LegalLayout>
    </LocaleProvider>
  );
}
