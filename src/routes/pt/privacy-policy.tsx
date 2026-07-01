import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalLayout } from "@/components/site/LegalLayout";
import { LocaleProvider } from "@/i18n/context";
import { EMAIL, EMAIL_HREF, ADDRESS_LINES } from "@/lib/analytics";
import { PAGE_META, pageHead } from "@/lib/seo";

const LAST_UPDATED = "30 de junho de 2026";

export const Route = createFileRoute("/pt/privacy-policy")({
  head: () =>
    pageHead({
      title: PAGE_META.privacy.title,
      description: PAGE_META.privacy.description,
      path: "/privacy-policy",
      locale: "pt",
      breadcrumbs: [
        { name: "Início", path: "/pt" },
        { name: "Política de Privacidade", path: "/pt/privacy-policy" },
      ],
    }),
  component: PrivacyPagePt,
});

function PrivacyPagePt() {
  return (
    <LocaleProvider locale="pt">
      <LegalLayout
        eyebrow="Privacidade"
        title="Política de Privacidade"
        lastUpdated={LAST_UPDATED}
        lastUpdatedLabel="Última atualização:"
        intro={
          <>
            A Kindness in Business Consulting (&ldquo;<strong>nós</strong>&rdquo;) leva a sério a
            privacidade das pessoas que entram em contato conosco. Esta página explica, em linguagem
            clara, quais informações pessoais coletamos quando você usa este site, por que as
            coletamos, por quanto tempo as mantemos e os direitos que você possui sobre elas
            conforme o UK&nbsp;GDPR, o Data Protection Act 2018 e a LGPD (Lei Geral de Proteção de
            Dados, Brasil).
          </>
        }
      >
        <h2>Quem é o controlador dos dados</h2>
        <p>
          O controlador das informações pessoais coletadas por este site é a Kindness in Business
          Consulting, sediada em {ADDRESS_LINES.join(", ")}. Para qualquer dúvida ou solicitação
          relativa aos seus dados pessoais, escreva para <a href={EMAIL_HREF}>{EMAIL}</a> com o
          assunto &ldquo;Privacidade&rdquo;.
        </p>

        <h2>O que coletamos e por quê</h2>

        <h3>Informações que você fornece pelo formulário de contato</h3>
        <p>
          Quando você preenche o formulário &ldquo;Fale conosco&rdquo;, recebemos o nome, o e-mail e
          a mensagem que você enviou, junto com a data/hora do envio. Se você chegou ao site por um
          link de campanha, também recebemos os parâmetros UTM associados (origem, meio, campanha,
          conteúdo e termo) para entender quais conversas trouxeram você até nós. Usamos essas
          informações exclusivamente para responder à sua mensagem e, quando apropriado, dar
          continuidade à conversa. As bases legais são o <strong>consentimento</strong> (você marca
          a caixa de consentimento antes de enviar) e o nosso <strong>legítimo interesse</strong> em
          responder a quem nos escreve.
        </p>

        <h3>Candidatura ao programa de parceiros</h3>
        <p>
          Quando você se candidata ao Kindness Partner Programme, recebemos nome, e-mail, telefone,
          localização, perfil profissional, descrição de audiência e qualquer mensagem opcional.
          Usamos isso exclusivamente para analisar a candidatura, responder e, se apropriado,
          discutir um caminho de parceiro adequado. Bases legais: <strong>consentimento</strong>{" "}
          (caixa operacional) e, quando aplicável, <strong>legítimo interesse</strong> em gerenciar
          candidaturas. O consentimento de marketing é separado e nunca vem pré-marcado.
        </p>

        <h3>Experiências guiadas e Kindness Partner Assistant</h3>
        <p>
          A The Kindness Conversation&trade; e o Kindness Partner Assistant são experiências
          estruturadas e roteirizadas neste site — não chat humano ao vivo e, no momento, sem
          automação generativa. Podem registrar seleções de caminho e perguntas curtas que você
          digita para ajudá-lo a chegar ao próximo passo certo.{" "}
          <strong>
            Não compartilhe documentos pessoais sensíveis, credenciais financeiras ou documentos de
            identidade nessas interfaces.
          </strong>{" "}
          Se você deixar um e-mail na The Kindness Conversation, usamos apenas para dar seguimento
          ao pedido de reflexão, conforme o consentimento dado nesse momento.
        </p>

        <h3>Informações coletadas automaticamente</h3>
        <p>
          Nosso provedor de hospedagem mantém logs padrão de acesso ao servidor (endereço IP, user
          agent, URL solicitada, código de resposta, data/hora) por um período limitado para operar
          o site com segurança e diagnosticar incidentes. Esses logs não são usados para
          perfilamento ou publicidade, e não os associamos a pessoas físicas.
        </p>

        <h3>Armazenamento de cookies e consentimento</h3>
        <p>
          Armazenamos suas preferências de cookies localmente no navegador (
          <code>kib_consent_v2</code>) — incluindo escolhas separadas de analytics e marketing —
          para não perguntarmos em toda visita. O armazenamento essencial é necessário para lembrar
          essa preferência. Ferramentas de analytics e marketing só carregam se você habilitar essas
          categorias. Detalhes na nossa <Link to="/pt/cookie-policy">Política de Cookies</Link>.
        </p>

        <h3>Analytics</h3>
        <p>
          Se você consentir com analytics, podemos preparar eventos de medição conscientes da
          privacidade (por exemplo envios de formulário ou seleções de caminho) por meio de uma
          camada de dados pronta para ferramentas como Google Tag Manager ou Google Analytics 4. Não
          enviamos perfis publicitários e evitamos colocar endereços de e-mail ou conteúdo de
          mensagens em payloads de analytics. Sem consentimento de analytics, esses eventos não são
          registrados.
        </p>

        <h3>Assistentes automatizados e respostas futuras com apoio de máquina</h3>
        <p>
          Nossos assistentes usam caminhos de decisão predefinidos e classificação local — não
          decisões autônomas de máquina sobre você. Se introduzirmos respostas com apoio de máquina
          no futuro, operarão sob governança estrita: sem assessoria financeira, sem aprovação de
          parceiro, sem coleta desnecessária de dados sensíveis e com revisão humana para temas
          regulados. Atualizaremos esta política antes de qualquer mudança material.
        </p>

        <h3>Comunicações por WhatsApp, telefone ou e-mail</h3>
        <p>
          Se você escolher nos contatar via WhatsApp, telefone ou e-mail, o conteúdo dessa
          comunicação e o contato utilizado serão processados por nós para responder. As próprias
          plataformas (Meta Platforms Ireland Ltd para WhatsApp, sua operadora telefônica, seu
          provedor de e-mail) atuam como controladores dos metadados que capturam; consulte as
          políticas de privacidade delas para esse detalhe.
        </p>

        <h2>Compartilhamento com parceiros e operadores</h2>
        <p>Não vendemos suas informações pessoais. Compartilhamos dados apenas com:</p>
        <ul>
          <li>
            <strong>Prestadores de serviço</strong> que nos ajudam a operar o site e a caixa de
            e-mail (hospedagem, SMTP/entrega de e-mail) sob contrato e somente conforme nossas
            instruções.
          </li>
          <li>
            <strong>Caminhos de parceiros aprovados</strong> — somente depois que você escolhe
            seguir um programa específico e concordamos o próximo passo com você; qualquer produto
            ou serviço regulado permanece sujeito à autorização, elegibilidade e jurisdição desse
            parceiro.
          </li>
        </ul>

        <h2>Transferências internacionais</h2>
        <p>
          Nossas operações principais estão no Reino Unido. Provedores de e-mail e hospedagem podem
          processar dados em infraestrutura fora do Reino Unido/EEE. Quando isso ocorre, contamos
          com salvaguardas apropriadas, como Cláusulas Contratuais-Padrão ou regulamentos de
          adequação. Você pode solicitar mais detalhes escrevendo para{" "}
          <a href={EMAIL_HREF}>{EMAIL}</a>.
        </p>

        <h2>Quem tem acesso às suas informações</h2>
        <p>
          As informações pessoais enviadas pelo formulário chegam à caixa do time em{" "}
          <a href={EMAIL_HREF}>{EMAIL}</a>. O transporte depende do nosso provedor de e-mail, que
          atua como operador em nosso nome. Não vendemos, alugamos nem compartilhamos seus dados com
          terceiros para fins de marketing, e não os transferimos para fora do Reino Unido / Espaço
          Econômico Europeu exceto na medida em que nosso provedor de e-mail opere com salvaguardas
          adequadas (Cláusulas Contratuais-Padrão ou decisão de adequação).
        </p>

        <h2>Serviços de terceiros carregados por este site</h2>
        <p>
          O site carrega tipografia do <strong>Google Fonts</strong> (Google Ireland Ltd). Quando as
          fontes são buscadas, o Google recebe seu endereço IP e metadados básicos da requisição. O
          uso dessas informações pelo Google é regido pela política de privacidade dele. Nenhum
          cookie é definido no nosso domínio em decorrência dessa requisição.
        </p>

        <h2>Por quanto tempo guardamos suas informações</h2>
        <ul>
          <li>
            <strong>Mensagens do formulário</strong> &mdash; até 24 meses a partir da última
            interação, para poder dar seguimento a conversas que levam tempo para amadurecer. Você
            pode pedir a exclusão antes disso a qualquer momento.
          </li>
          <li>
            <strong>Escolha de consentimento de cookies</strong> &mdash; armazenada localmente no
            seu navegador até que você apague ou altere.
          </li>
          <li>
            <strong>Logs de servidor</strong> &mdash; rotacionados e expurgados em até 30&nbsp;dias
            pelo nosso provedor de hospedagem.
          </li>
        </ul>

        <h2>Seus direitos</h2>
        <p>Conforme o UK GDPR (e a LGPD, quando aplicável), você pode nos solicitar, sem custo:</p>
        <ul>
          <li>acesso às informações pessoais que mantemos sobre você;</li>
          <li>correção de informações inexatas;</li>
          <li>eliminação dos seus dados (&ldquo;direito ao esquecimento&rdquo;);</li>
          <li>restrição ou oposição a determinados tratamentos;</li>
          <li>portabilidade dos seus dados em formato legível por máquina;</li>
          <li>
            revogação do consentimento dado a qualquer momento, sem afetar a licitude do tratamento
            realizado anteriormente.
          </li>
        </ul>
        <p>
          Para exercer qualquer um desses direitos, escreva para <a href={EMAIL_HREF}>{EMAIL}</a>.
          Respondemos em até um mês. Caso a resposta não seja satisfatória, você também pode
          reclamar à autoridade britânica de proteção de dados (
          <a href="https://ico.org.uk" rel="noopener noreferrer" target="_blank">
            ico.org.uk
          </a>
          ) ou, no Brasil, à{" "}
          <a href="https://www.gov.br/anpd" rel="noopener noreferrer" target="_blank">
            ANPD
          </a>
          .
        </p>

        <h2>Como protegemos suas informações</h2>
        <p>
          As informações em trânsito entre seu navegador e o nosso servidor são criptografadas com
          TLS. O acesso à caixa de e-mail que recebe as mensagens é restrito a membros do time de
          consultoria e protegido por autenticação forte. Revisamos nossas práticas de segurança
          periodicamente e aplicamos atualizações da plataforma dentro das janelas publicadas pelos
          fornecedores.
        </p>

        <h2>Crianças</h2>
        <p>
          Este site é destinado a profissionais de negócios e não é direcionado a crianças menores
          de 16 anos. Não coletamos intencionalmente dados pessoais de crianças. Se você acredita
          que coletamos, por favor entre em contato e excluiremos.
        </p>

        <h2>Alterações desta política</h2>
        <p>
          Esta política pode ser atualizada de tempos em tempos. A versão que você está lendo está
          datada no topo da página. Mudanças relevantes serão destacadas na homepage por um período
          razoável antes de entrarem em vigor.
        </p>

        <h2>Contato</h2>
        <p>
          Kindness in Business Consulting
          <br />
          {ADDRESS_LINES.map((line, i) => (
            <span key={line}>
              {line}
              {i < ADDRESS_LINES.length - 1 ? <br /> : null}
            </span>
          ))}
          <br />
          <a href={EMAIL_HREF}>{EMAIL}</a>
        </p>
      </LegalLayout>
    </LocaleProvider>
  );
}
