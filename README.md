# Kindness in Business — site institucional

Site bilíngue (inglês / português do Brasil) da consultoria **Kindness in Business**, de Londres, que trabalha a confiança nos negócios entre a Europa e o Brasil. O site tem conteúdo institucional, páginas de serviço (certificado digital no exterior, plataformas seguras, programa de parceiros), uma experiência guiada (_The Kindness Conversation_) e dois formulários que enviam contatos por e-mail.

| | |
|---|---|
| **Tipo** | Site institucional B2B com renderização no servidor (SSR) e API mínima de formulários |
| **Stack** | TanStack Start 1.168 · React 19 · Vite 7 · Tailwind CSS 4 · shadcn/ui (Radix) · Nitro (servidor Node) · Zod 4 · Nodemailer 10 |
| **Runtime** | Node.js ≥ 22.12 · gerenciador de pacotes Bun 1.3 |
| **Banco de dados** | Nenhum. Os contatos não ficam armazenados: são entregues por e-mail |
| **Estado** | Em produção desde jun/2026 · auditado e endurecido em dez/2026 ([Registro de integridade](#9-registro-de-integridade-e-auditoria)) |

---

## Sumário

1. [Arquitetura](#1-arquitetura)
2. [Schema: contratos da API e dados](#2-schema-contratos-da-api-e-dados)
3. [Estrutura do repositório](#3-estrutura-do-repositório)
4. [Como usar este repositório](#4-como-usar-este-repositório)
5. [Publicar no seu próprio servidor](#5-publicar-no-seu-próprio-servidor)
6. [Conectar repositório, Antigravity e servidor via MCP](#6-conectar-repositório-antigravity-e-servidor-via-mcp-passo-a-passo)
7. [Segurança](#7-segurança)
8. [Evolução e aprendizados](#8-evolução-e-aprendizados)
9. [Registro de integridade e auditoria](#9-registro-de-integridade-e-auditoria)
10. [Conteúdo de terceiros e licença](#10-conteúdo-de-terceiros-e-licença)

---

## 1. Arquitetura

### 1.1 Visão geral

```mermaid
flowchart LR
    V["Visitante<br/>(navegador)"] -->|HTTPS| P["Proxy reverso / CDN<br/>(TLS, compressão)"]
    P -->|HTTP :3000| N

    subgraph N["Container Node 22 · usuário sem privilégios"]
        direction TB
        S["src/server.ts<br/>cabeçalhos de segurança<br/>página de erro SSR"] --> R["TanStack Start<br/>roteador + SSR"]
        R --> PG["Páginas<br/>/ · /about · /advisory · ...<br/>/pt/*"]
        R --> API["API<br/>POST /api/lead<br/>POST /api/partner-application<br/>GET /api/health"]
        R --> SM["/sitemap.xml"]
    end

    API -->|"SMTP com TLS"| M[("Caixa de entrada<br/>LEAD_INBOX")]
    V -. "só após consentimento" .-> GA["Google Tag Manager / GA4"]
```

**Princípios do desenho**

- **Sem estado e sem banco.** Nada de dados pessoais fica armazenado no servidor. O contato vai direto para a caixa de entrada por SMTP, e os logs registram apenas metadados (tamanho da mensagem, origem, chaves UTM), nunca nome, e-mail ou texto.
- **Segredos só em tempo de execução.** As credenciais SMTP vêm de variáveis de ambiente do servidor. Só variáveis com prefixo `VITE_` (IDs públicos de analytics) entram no bundle do navegador.
- **Agnóstico de hospedagem.** O build gera um servidor Node autocontido (`.output/server/index.mjs`) que roda em qualquer VPS, PaaS ou container. O repositório **não contém** endereço de servidor, chave de acesso nem pipeline de deploy.

### 1.2 Fluxo de um contato (`POST /api/lead`)

```mermaid
sequenceDiagram
    autonumber
    participant B as Navegador
    participant A as /api/lead
    participant RL as Rate limit (memória)
    participant Z as Validação (Zod)
    participant SMTP as Servidor SMTP
    participant I as Caixa de entrada

    B->>A: POST JSON (Content-Type: application/json)
    A->>RL: chave = IP do cliente (TRUSTED_IP_HEADER)
    alt mais de 8 req/min
        RL-->>B: 429 + Retry-After
    end
    A->>A: lê o corpo com limite de 32 KB (415 / 413 / 400)
    A->>Z: sanitiza e valida o schema
    alt honeypot preenchido (bot)
        A-->>B: 200 (descarte silencioso)
    end
    A->>SMTP: e-mail para LEAD_INBOX (Reply-To = visitante)
    SMTP->>I: entrega
    opt LEAD_AUTOREPLY=true (1 por destinatário / 24h)
        A->>SMTP: confirmação com texto fixo (não repete o que o visitante escreveu)
    end
    A-->>B: 200 { ok, emailSent, requestId }
```

### 1.3 Pipeline de qualidade (CI)

```mermaid
flowchart LR
    PR["Push / Pull Request"] --> I["bun install<br/>--frozen-lockfile"]
    I --> AU["bun audit<br/>high/critical = falha"]
    AU --> T["typecheck"] --> L["lint"] --> U["testes unitários"] --> RC["compilação das rotas"] --> BD["build de produção"]
```

O workflow de CI tem permissão **somente leitura**, não guarda segredos e **não faz deploy**. As Actions estão fixadas por SHA de commit, e o Dependabot abre PRs semanais para a branch `dev`.

---

## 2. Schema: contratos da API e dados

### 2.1 Endpoints

| Método | Rota | Finalidade | Limite | Respostas |
|---|---|---|---|---|
| `POST` | `/api/lead` | Contato e _Kindness Conversation_ | 8/min por IP · corpo ≤ 32 KB | `200` `400` `413` `415` `429` |
| `POST` | `/api/partner-application` | Candidatura ao programa de parceiros | 6/min por IP · corpo ≤ 32 KB | `200` `400` `413` `415` `429` |
| `GET` / `HEAD` | `/api/health` | Verificação de disponibilidade (uptime) | — | `200` |
| `GET` | `/sitemap.xml` | Mapa do site para buscadores | — | `200` |

**Resposta padrão** (todas as rotas `/api/*` incluem `X-Request-ID` e `Cache-Control: no-store`):

```jsonc
// sucesso
{ "ok": true, "emailSent": true, "requestId": "3b5d5453-7143-4850-a6dd-ce2a7de03d15" }
// erro
{ "ok": false, "error": "Invalid lead payload", "requestId": "…" }
```

### 2.2 `LeadPayload` (`POST /api/lead`)

| Campo | Tipo | Obrigatório | Regras |
|---|---|---|---|
| `email` | string | ✅ | e-mail válido, ≤ 254 |
| `message` | string | ✅ | 10–4000 caracteres, sem caracteres de controle |
| `consent` | `true` | ✅ | consentimento explícito (GDPR/LGPD) |
| `firstName` / `lastName` | string | — | ≤ 80, linha única |
| `marketingConsent` | boolean | — | padrão `false` |
| `source` | `"contact"` \| `"kindness_conversation"` | — | padrão `"contact"` |
| `reflectionPath` | string | — | ≤ 120 |
| `utm` | objeto estrito | — | `utm_source/medium/campaign/content/term`, `[a-zA-Z0-9 _./:+-]`, ≤ 120 |
| `ts` | string ISO 8601 | — | data/hora do envio |
| `company_website` | string | — | **honeypot**: se vier preenchido, o envio é descartado |

### 2.3 `PartnerApplication` (`POST /api/partner-application`)

| Campo | Tipo | Regras |
|---|---|---|
| `fullName` | string | 2–120, linha única |
| `email` | string | e-mail válido |
| `phone` | string | 5–40 |
| `country`, `city` | string | 2–80 |
| `preferredLanguage` | enum | `English` · `Portuguese` · `Spanish` · `Other` |
| `applyingAs` | enum | `Individual` · `Company` · `Consultant` · `Professional services firm` · `Community or network owner` |
| `interestedIn` | enum | `Digital Certificate Partner` · `Business Solutions Introducer` · `Secure Platform Partner` · `Not sure yet` |
| `servesClients` | enum | `Yes` · `No` |
| `audience` | string[] | 1–8 itens, cada um ≤ 80 |
| `registeredCompany` | enum | `Yes` · `No` · `In progress` |
| `financialAuthorisation` | enum (opcional) | `Yes` · `No` · `I only want to introduce leads` · `Not sure` |
| `message` | string (opcional) | ≤ 4000 |
| `consent` | `true` | obrigatório |
| `marketingConsent`, `utm`, `ts`, `company_website` | — | iguais ao `LeadPayload` |

### 2.4 Modelo de dados (fluxo, sem persistência)

```mermaid
classDiagram
    class LeadPayload {
      +string email
      +string message
      +true consent
      +string firstName
      +string lastName
      +bool marketingConsent
      +Source source
      +string reflectionPath
      +Utm utm
      +string ts
    }
    class PartnerApplication {
      +string fullName
      +string email
      +string phone
      +string country
      +string city
      +Language preferredLanguage
      +ApplyingAs applyingAs
      +Interest interestedIn
      +string[] audience
      +true consent
      +Utm utm
    }
    class Utm {
      +string utm_source
      +string utm_medium
      +string utm_campaign
      +string utm_content
      +string utm_term
    }
    class EmailToInbox {
      +string to = LEAD_INBOX
      +string replyTo = visitor
      +string subject
      +string text
    }
    LeadPayload --> Utm
    PartnerApplication --> Utm
    LeadPayload ..> EmailToInbox : vira
    PartnerApplication ..> EmailToInbox : vira
```

### 2.5 Variáveis de ambiente

| Variável | Onde é lida | Obrigatória | Descrição |
|---|---|---|---|
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` | servidor | para enviar e-mail | Sem elas os formulários respondem `ok`, mas nada é enviado (fica só no log) |
| `SMTP_FROM` | servidor | — | Remetente (padrão: `SMTP_USER`); precisa estar autorizado no SPF/DKIM do domínio |
| `LEAD_INBOX` | servidor | — | Caixa de entrada que recebe os contatos |
| `LEAD_AUTOREPLY` | servidor | — | `true` liga a confirmação automática ao visitante (padrão `false`) |
| `TRUSTED_IP_HEADER` | servidor | — | Cabeçalho confiável com o IP real (ver [§7](#7-segurança)) |
| `APP_COMMIT` `APP_BUILT_AT` | servidor | — | Metadados de versão exibidos em `/api/health` |
| `PORT` `HOST` | servidor | — | Porta (padrão 3000 em produção, 8080 em desenvolvimento) |
| `VITE_GTM_ID` / `VITE_GA_MEASUREMENT_ID` | navegador | — | Analytics, carregado **só após consentimento** |
| `VITE_GOOGLE_SITE_VERIFICATION` | navegador | — | Meta tag de verificação do Search Console |

O modelo completo está em [`.env.example`](.env.example). **Nunca** coloque segredos em variáveis `VITE_*`: elas são públicas.

---

## 3. Estrutura do repositório

```text
.
├── src/
│   ├── server.ts                 # entrada do servidor: cabeçalhos de segurança + página de erro SSR
│   ├── router.tsx · start.ts     # configuração do TanStack Router / Start
│   ├── routes/                   # roteamento por arquivos (EN na raiz, PT-BR em /pt)
│   │   ├── api/                  # lead.ts · partner-application.ts · health.ts
│   │   └── sitemap[.]xml.ts
│   ├── components/
│   │   ├── site/                 # seções, formulários, cabeçalho e rodapé
│   │   ├── geo/                  # blocos de conteúdo citável (FAQ, tabelas, definições)
│   │   └── ui/                   # primitivas shadcn/ui
│   ├── lib/
│   │   ├── http.ts               # leitura de JSON com limite + respostas padronizadas
│   │   ├── mailer.ts             # configuração SMTP (somente ambiente)
│   │   ├── rate-limit.ts         # limitador em memória + resolução do IP do cliente
│   │   ├── sanitize.ts           # higienização de entradas
│   │   ├── security-headers.ts   # CSP, HSTS, anti-framing etc.
│   │   ├── consent.ts · analytics.ts · third-party-scripts.ts
│   │   └── __tests__/            # testes unitários (Vitest)
│   ├── i18n/ · content/          # textos e conteúdo GEO
│   └── routeTree.gen.ts          # gerado automaticamente — não editar
├── e2e/                          # testes de navegador (Playwright): todas as rotas
├── scripts/                      # verificações pré-build (textos, ícones, raiz)
├── docs/                         # governança de conteúdo, plano GEO, QA de PWA
├── public/                       # robots.txt, llms.txt, manifest, ícones
├── .github/                      # CI somente leitura + Dependabot
├── Dockerfile                    # build multi-stage, runtime sem root
├── SECURITY.md                   # como reportar vulnerabilidades
└── .env.example                  # modelo de configuração (sem valores secretos)
```

---

## 4. Como usar este repositório

### 4.1 Pré-requisitos

| Ferramenta | Versão | Verificar |
|---|---|---|
| Node.js | ≥ 22.12 | `node -v` |
| Bun | 1.3.x | `bun --version` |
| Git | qualquer recente | `git --version` |
| Docker (opcional) | qualquer recente | `docker --version` |

> Use o Node 22: o Vite 7 não roda no Node 20.17 ou anterior. Com nvm: `nvm install 22 && nvm use 22`. Bun: `npm i -g bun@1.3` ou https://bun.sh.

### 4.2 Passo a passo

```bash
# 1. Clonar
git clone https://github.com/surfin-web/kindness-in-business.git
cd kindness-in-business

# 2. Instalar dependências exatamente como no lockfile
bun install --frozen-lockfile

# 3. Configurar o ambiente local (opcional para só visualizar o site)
cp .env.example .env        # o .env é ignorado pelo git — nunca o commite

# 4. Rodar em desenvolvimento → http://localhost:8080 (acessível só nesta máquina)
bun run dev

# 5. Verificar antes de abrir um PR
bun run typecheck && bun run lint && bun run test && bun audit

# 6. Build de produção e execução local → http://localhost:3000
bun run build
PORT=3000 node .output/server/index.mjs

# 7. Testes de navegador (todas as páginas, com o passo 6 rodando)
bunx playwright install chromium   # só na primeira vez
bunx playwright test
```

### 4.3 Scripts

| Script | O que faz |
|---|---|
| `bun run dev` | Servidor de desenvolvimento com recarregamento automático |
| `bun run build` | Verificações pré-build + build de produção em `.output/` |
| `bun run start` | Sobe o build de produção |
| `bun run typecheck` | Verificação de tipos TypeScript |
| `bun run lint` / `format` | ESLint / Prettier |
| `bun run test` | Testes unitários (Vitest) |
| `bun run test:routes` | Compila cada rota isoladamente |
| `bunx playwright test` | Testes E2E em navegador real |

### 4.4 Fluxo de branches

`main` = produção · `dev` = integração · trabalho em `feat/<tema>` criado a partir da `dev`. Commits seguem `tipo(escopo): mensagem` (por exemplo, `fix(api): limit request body size`). Nunca commite direto na `main` ou na `dev`: abra um PR e deixe a CI passar.

---

## 5. Publicar no seu próprio servidor

O repositório não tem deploy automático por decisão de segurança: quem publica escolhe e controla a infraestrutura. Roteiro recomendado para um VPS Linux:

1. **Usuário dedicado sem root:** `sudo adduser --disabled-password deploy`. Entre por SSH só com chave (`PasswordAuthentication no` e `PermitRootLogin no` no `sshd_config`).
2. **Firewall:** libere só 22 (de preferência restrita ao seu IP), 80 e 443. Exemplo com `ufw`: `ufw default deny incoming && ufw allow 22/tcp && ufw allow 80,443/tcp && ufw enable`. Se usar Cloudflare, restrinja 80/443 aos IPs dele (https://www.cloudflare.com/ips/).
3. **Segredos fora do repositório:** crie `/etc/kindness/app.env` com `chmod 600`, contendo as variáveis da [§2.5](#25-variáveis-de-ambiente).
4. **Build e execução com Docker:**
   ```bash
   docker build -t kindness-in-business:$(git rev-parse --short HEAD) .
   docker run -d --name kindness --restart unless-stopped \
     --env-file /etc/kindness/app.env \
     -e APP_COMMIT=$(git rev-parse HEAD) \
     -p 127.0.0.1:3000:3000 \
     kindness-in-business:$(git rev-parse --short HEAD)
   ```
   O `-p 127.0.0.1:3000:3000` deixa a porta da aplicação acessível **só pelo proxy local**, nunca direto da internet.
5. **Proxy com TLS** (Caddy, nginx ou Traefik) encaminhando para `127.0.0.1:3000`.
6. **E-mail do domínio:** publique SPF, DKIM e DMARC no DNS antes de ativar o SMTP. Sem isso, os e-mails caem no spam e o domínio pode ser falsificado.
7. **Monitoramento:** aponte o seu monitor de uptime para `GET /api/health`.

---

## 6. Conectar repositório, Antigravity e servidor via MCP (passo a passo)

O **MCP (Model Context Protocol)** permite que o agente de IA do [Google Antigravity](https://antigravity.google/docs/mcp/) use ferramentas externas. Aqui vamos ligar três pontas:

```mermaid
flowchart LR
    AG["Antigravity<br/>(agente de IA)"] -->|"MCP remoto (HTTPS)<br/>token de escopo mínimo"| GH["GitHub MCP Server<br/>api.githubcopilot.com/mcp"]
    GH --> REPO[("Este repositório")]
    AG -->|"MCP local (stdio) → SSH com chave"| SSH["ssh-mcp<br/>perfil somente leitura"]
    SSH --> SRV["Seu servidor<br/>usuário deploy (sem root)"]
    AG -->|"workspace local"| CLONE["Clone local<br/>do repositório"]
```

> ⚠️ **Antes de começar:** um agente de IA com acesso ao servidor pode executar comandos lá. Comece **somente leitura** e amplie as permissões só quando entender o risco. Instruções escondidas em arquivos, páginas ou issues (prompt injection) podem tentar induzir o agente a agir contra você.

### Etapa 1: abrir o repositório no Antigravity

1. Instale o Antigravity e entre com sua conta Google.
2. Clone o repositório ([§4.2](#42-passo-a-passo), passos 1 e 2).
3. No Antigravity: **File → Open Folder** e escolha a pasta `kindness-in-business`.
4. Quando o Antigravity perguntar, marque a pasta como **confiável** (em modo restrito, configurações MCP do workspace ficam bloqueadas).
5. No terminal integrado, confirme: `bun run typecheck`.

### Etapa 2: criar um token do GitHub com escopo mínimo

1. GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. **Repository access:** _Only select repositories_ → apenas `kindness-in-business`.
3. **Permissions** (comece só com leitura): `Contents: Read-only`, `Metadata: Read-only`, `Issues: Read-only`, `Pull requests: Read-only`.
4. **Expiration:** 30 dias. Anote a data para renovar.
5. Copie o token (ele começa com `github_pat_`). Ele **não** vai para nenhum arquivo do repositório.

### Etapa 3: conectar o Antigravity ao GitHub (MCP remoto)

1. No painel do agente: **… → MCP Servers → Manage MCP Servers → View raw config**. Isso abre o arquivo **global** `~/.gemini/config/mcp_config.json`.
2. Adicione o servidor do GitHub em modo somente leitura:

   ```json
   {
     "mcpServers": {
       "github": {
         "serverUrl": "https://api.githubcopilot.com/mcp/readonly",
         "headers": {
           "Authorization": "Bearer COLE_AQUI_O_TOKEN_github_pat",
           "X-MCP-Toolsets": "repos,issues,pull_requests"
         }
       }
     }
   }
   ```

3. Proteja o arquivo, porque o token fica em texto puro: `chmod 600 ~/.gemini/config/mcp_config.json`.
4. **Nunca** coloque esse bloco em `.agents/mcp_config.json` dentro do repositório: o arquivo seria commitado com o token.
5. Em **Manage MCP Servers**, clique em **Refresh** e confira se `github` aparece como conectado.
6. Teste pedindo ao agente: _"liste os últimos 5 commits da branch dev do repositório kindness-in-business"_.
7. Quando precisar que o agente abra PRs: troque `serverUrl` para `https://api.githubcopilot.com/mcp/`, dê `Pull requests: Read and write` e `Contents: Read and write` ao token e mantenha a branch `main` protegida.

### Etapa 4: preparar o servidor para acesso por chave

No **seu computador**:

```bash
# chave exclusiva para o agente (sem reaproveitar sua chave pessoal)
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_mcp -C "antigravity-mcp"
```

No **servidor** (como administrador):

```bash
sudo adduser --disabled-password mcpview          # usuário sem sudo, só para o agente
sudo usermod -aG adm mcpview                      # leitura de logs em /var/log (opcional)
sudo mkdir -p /home/mcpview/.ssh
sudo nano /home/mcpview/.ssh/authorized_keys      # cole o conteúdo de ~/.ssh/id_ed25519_mcp.pub
sudo chown -R mcpview:mcpview /home/mcpview/.ssh && sudo chmod 700 /home/mcpview/.ssh && sudo chmod 600 /home/mcpview/.ssh/authorized_keys
```

De volta ao seu computador, confirme o acesso e grave a impressão digital do servidor:

```bash
ssh -i ~/.ssh/id_ed25519_mcp mcpview@SEU_SERVIDOR 'whoami && uptime'
```

### Etapa 5: conectar o Antigravity ao servidor (MCP local via SSH)

Usaremos o [`ssh-mcp`](https://github.com/tufantunc/ssh-mcp) (MIT, publicado com atestação de proveniência no npm). É um projeto **de terceiros**: leia o README dele antes de usar e fixe a versão.

1. Crie o perfil de acesso **somente leitura** seguindo a seção _profiles_ do README do `ssh-mcp` (`readOnly = true`, `role = "viewer"`, `approvalPolicy = "ask-all"`) num arquivo fora do repositório, por exemplo `~/.config/ssh-mcp/kindness.toml`.
2. Acrescente ao mesmo `~/.gemini/config/mcp_config.json`:

   ```json
   {
     "mcpServers": {
       "github": { "...": "(bloco da etapa 3)" },
       "servidor-kindness": {
         "command": "npx",
         "args": [
           "-y", "ssh-mcp@2.34.0",
           "--host=SEU_SERVIDOR",
           "--user=mcpview",
           "--key=/Users/SEU_USUARIO/.ssh/id_ed25519_mcp",
           "--config=/Users/SEU_USUARIO/.config/ssh-mcp/kindness.toml"
         ]
       }
     }
   }
   ```

3. **Refresh** em Manage MCP Servers e confirme que `servidor-kindness` aparece como conectado.
4. Teste com algo inofensivo: _"no servidor-kindness, mostre o uso de disco e se o container kindness está rodando"_.
5. Mantenha as ferramentas MCP em modo **Ask** (o Antigravity pede aprovação para cada chamada). Não crie regras `mcp(*)` que aprovam tudo.

### Etapa 6: checklist de segurança da integração

- [ ] Token do GitHub _fine-grained_, de um único repositório, com expiração.
- [ ] `~/.gemini/config/mcp_config.json` com `chmod 600` e fora de qualquer repositório.
- [ ] Usuário do servidor exclusivo para o agente, **sem sudo** e só com chave SSH.
- [ ] Perfil `ssh-mcp` em `readOnly` com aprovação para cada comando.
- [ ] Branch `main` protegida no GitHub (PR + CI obrigatórios).
- [ ] Para revogar tudo: apague o token no GitHub, remova a linha da chave em `/home/mcpview/.ssh/authorized_keys` e remova os dois blocos do `mcp_config.json`.

---

## 7. Segurança

| Controle | Implementação |
|---|---|
| Cabeçalhos HTTP | CSP restritiva, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` (`src/lib/security-headers.ts`) |
| Entrada | Validação Zod estrita, remoção de caracteres de controle, campos de cabeçalho de e-mail em linha única (anti header-injection) |
| Corpo da requisição | Só `application/json` (bloqueia CSRF por formulário entre sites), limite de 32 KB lido em streaming |
| Abuso | Rate limit por IP com teto de memória, honeypot anti-bot, confirmação ao visitante desligada por padrão e com texto fixo, limitada a 1 por destinatário a cada 24h |
| IP do cliente | Nunca confia no primeiro valor do `X-Forwarded-For` (controlado pelo cliente). Use `TRUSTED_IP_HEADER=cf-connecting-ip` atrás do Cloudflare (com a origem restrita aos IPs do Cloudflare) |
| Privacidade | Analytics só após consentimento; o e-mail do visitante nunca vai para o analytics (há teste automatizado garantindo isso); logs sem dados pessoais |
| Cadeia de suprimentos | Lockfile só do registro oficial do npm, quarentena de 24h para versões novas (`bunfig.toml`), `bun audit` na CI, Dependabot, Actions fixadas por SHA |
| Execução | Container sem root, sem código-fonte nem `node_modules` no runtime; servidor de desenvolvimento acessível só via `localhost` |
| Riscos residuais aceitos | `'unsafe-inline'` em `script-src` (exigido pela hidratação do TanStack Start); rate limit por processo (use Redis se escalar horizontalmente) |

Vulnerabilidades: veja [SECURITY.md](SECURITY.md).

---

## 8. Evolução e aprendizados

### 8.1 Linha do tempo

| Data | Marco |
|---|---|
| **09/06/2026** | Projeto gerado no **Lovable** a partir do template TanStack Start (108 commits no dia): site institucional, SEO, cookies, testes, logging estruturado, otimização de LCP/CLS, ícones PWA. No mesmo dia: envio de contatos por SMTP, confirmação automática e pipeline de deploy para um VPS. |
| **19/06/2026** | Evolução com assistência do **Cursor**: páginas de privacidade e cookies, `/api/health`, versão completa em **português (`/pt`)**, seção _About_, logos de clientes, novo favicon. |
| **01/07/2026** | Camada **GEO/AEO** (conteúdo citável por buscadores e IAs), páginas de serviço (certificado digital, plataformas seguras, programa de parceiros), correções de acessibilidade e contraste. |
| **16/12/2026** | **Auditoria forense e endurecimento**: remoção do deploy e de vínculos com infraestrutura não reconhecida e com o Lovable, correção de 26 pacotes vulneráveis (0 restantes), endurecimento da API, CI de segurança, testes de todas as rotas em navegador, dados pessoais removidos do histórico. |

### 8.2 O que aprendemos

1. **Código gerado por IA precisa de revisão de segurança, não só de aparência.** O site estava bonito e funcional, mas tinha falhas que nenhuma tela mostra: dependências críticas desatualizadas, um formulário que permitia enviar texto arbitrário pelo e-mail da empresa e um rate limit contornável.
2. **Ferramentas de geração deixam vínculos invisíveis.** O lockfile baixava 89 pacotes de um espelho privado do fornecedor, o servidor de desenvolvimento ficava exposto na rede local, e o deploy executava como `root`. Cada um desses vínculos é um ponto de confiança que precisa ser conhecido e aprovado.
3. **Repositório público é permanente.** E-mails em metadados de commit, variáveis de CI impressas em logs públicos e endereços de servidor ficam expostos mesmo depois de "apagados". Segredos e dados pessoais nunca devem entrar no git.
4. **Agentes de IA agem com a sua identidade.** Ações feitas por um agente com o seu token aparecem como se você as tivesse feito. Use tokens de escopo mínimo e com validade curta, e revise o que o agente fez.
5. **Teste o que importa.** Antes de mudar qualquer coisa, fotografamos todas as rotas. Depois, comparamos status, títulos, textos e imagens página a página, e rodamos as 31 páginas num navegador real.

---

## 9. Registro de integridade e auditoria

Este registro existe para que qualquer auditoria futura entenda **o que mudou, quando e por quê**, de forma transparente.

**16/12/2026: remoção de dados pessoais do histórico (privacidade / LGPD)**

- **O quê:**
  1. Em 11 commits (19/06 a 01/07/2026), o e-mail pessoal do autor foi substituído pelo endereço _noreply_ oficial da mesma conta GitHub (`54121243+surfin-web@users.noreply.github.com`).
  2. Em 4 desses commits (01/07/2026), foi removida de `docs/offsite-geo-playbook.md` uma seção de 8 linhas com dados pessoais do autor (nome e perfil profissional), sem relação com o site.
- **O que não mudou:** datas, mensagens, ordem e conteúdo de todos os demais arquivos. A única diferença de conteúdo entre o estado final antes e depois é a remoção dessas 8 linhas (tree `4b5f8cf96b9154fa68bfdb079aed0b0cd5339935` → `a107a5d44413d3f98e75e4c8878456a180904d07`). Os 117 commits anteriores a 19/06/2026 mantêm o SHA original.
- **Preservação:** uma cópia integral do repositório original foi preservada **offline** pelo titular, com cadeia de custódia, antes de qualquer alteração. SHA-256 do bundle original: `7a3d71e9550e42fffb08033c39d54f7806994f94767b0d013f757c45a293c0c7`. O mapa SHA antigo → novo dos 128 commits (validado por data e mensagem) está nessa cópia e pode ser apresentado a um auditor autorizado.
- **Proveniência mantida:** os commits gerados pelo Lovable (`gpt-engineer-app[bot]`) e as coautorias do Cursor permanecem no histórico, sem alteração.

**16/12/2026: remoção de vínculos de infraestrutura**

- Por decisão do titular, foram removidos o workflow de deploy automático (SSH como `root` para um VPS), o script de deploy com rotas do Traefik/Coolify e os arquivos de integração do Lovable. O repositório passou a não ter nenhum vínculo com servidores específicos.
- O estado do repositório no GitHub (colaboradores, chaves, nomes de secrets, atividade e execuções de CI) foi preservado com hash SHA-256 antes das mudanças.

---

## 10. Conteúdo de terceiros e licença

- **Marca, textos, fotografias e dados de contato** pertencem à Kindness in Business Consulting.
- **Logos de clientes** (seção _Trusted by_) são marcas dos respectivos titulares e aparecem como referência de clientes atendidos. Seu uso deve estar respaldado por autorização dos clientes.
- **Código:** sem licença de código aberto definida, o que significa **todos os direitos reservados**. Para permitir reutilização, adicione um arquivo `LICENSE` com a licença escolhida pelo titular.
