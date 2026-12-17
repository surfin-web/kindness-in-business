# Kindness in Business: site institucional + trilha de aprendizado

Este repositório tem dois papéis:

1. **Um site real em produção:** o site bilíngue (inglês / português) da consultoria _Kindness in Business_, de Londres.
2. **Um material de estudo:** um guia passo a passo para você aprender a **organizar-se** como desenvolvedor, **entender** um projeto web moderno e **refazê-lo do zero** com segurança.

> 💡 **Como usar este guia:** siga os módulos em ordem. Cada um tem um **🎯 objetivo**, o **🧠 porquê**, o **👣 passo a passo**, um **✅ checkpoint** ("você terminou quando…") e os **⚠️ erros comuns**. Não pule o checkpoint: ele garante que a base está firme antes de seguir.

---

## 🗺️ Mapa da trilha

| Módulo                                                             | Tema              | Você vai aprender                                         | Tempo    |
| ------------------------------------------------------------------ | ----------------- | --------------------------------------------------------- | -------- |
| [0](#módulo-0-organize-se-antes-de-escrever-código)                | Organização       | Pastas, contas, identidade do git, ferramentas            | 30 min   |
| [1](#módulo-1-rodar-o-projeto-na-sua-máquina)                      | Primeiro contato  | Clonar, instalar e rodar o site                           | 20 min   |
| [2](#módulo-2-entender-como-o-projeto-funciona)                    | Arquitetura       | Como uma página e um formulário funcionam por dentro      | 45 min   |
| [3](#módulo-3-organizar-o-trabalho-com-git)                        | Fluxo de trabalho | Branches, commits, Pull Requests e CI                     | 40 min   |
| [4](#módulo-4-refazer-o-projeto-do-zero)                           | Refazer do zero   | Recriar um site igual, etapa por etapa                    | 3–5 h    |
| [5](#módulo-5-segurança-na-prática)                                | Segurança         | Os erros reais encontrados aqui e como evitá-los          | 1 h      |
| [6](#módulo-6-publicar-no-seu-próprio-servidor)                    | Publicação        | Colocar no ar num servidor seu                            | 1–2 h    |
| [7](#módulo-7-conectar-repositório-antigravity-e-servidor-via-mcp) | IA + MCP          | Ligar o Antigravity ao GitHub e ao servidor com segurança | 1 h      |
| [📚](#-referência-técnica)                                         | Referência        | Arquitetura, schema da API, variáveis, scripts            | consulta |

---

## Módulo 0: organize-se antes de escrever código

🎯 **Objetivo:** deixar sua máquina e suas contas prontas, organizadas e sem vazar dados pessoais.

🧠 **Por quê:** a maior parte dos problemas encontrados na auditoria deste projeto **não estava no código**. Estava na organização: e-mail pessoal gravado em commits públicos, deploy feito por uma ferramenta sem que o dono soubesse, chaves de acesso espalhadas. Organização é a primeira camada de segurança.

### 0.1 Uma pasta para todos os projetos

```bash
mkdir -p ~/projetos
cd ~/projetos
```

Regra simples: **todo código fica em `~/projetos/<nome-do-projeto>`**. Nada na Área de Trabalho nem em Downloads.

### 0.2 Contas e proteção

1. **GitHub com autenticação em dois fatores (2FA):** Settings → Password and authentication → _Enable two-factor authentication_.
2. **Gerenciador de senhas** (Bitwarden, 1Password ou o do seu sistema). Senhas e tokens **nunca** ficam em arquivos de texto soltos.
3. **E-mail privado no GitHub:** Settings → Emails → marque _Keep my email addresses private_ e _Block command line pushes that expose my email_. Anote o endereço que aparece no formato `12345678+seu-usuario@users.noreply.github.com`.

### 0.3 Identidade do git (o passo que quase todo mundo erra)

Todo commit grava **nome e e-mail** do autor, e num repositório público isso fica visível para sempre. Configure o e-mail _noreply_:

```bash
git config --global user.name  "seu-usuario-do-github"
git config --global user.email "12345678+seu-usuario@users.noreply.github.com"
git config --global init.defaultBranch main
```

### 0.4 Ferramentas

| Ferramenta           | Para quê                                  | Como instalar                                                            | Verificar           |
| -------------------- | ----------------------------------------- | ------------------------------------------------------------------------ | ------------------- |
| **nvm + Node.js 22** | Rodar JavaScript fora do navegador        | https://github.com/nvm-sh/nvm → `nvm install 22 && nvm alias default 22` | `node -v` (≥ 22.12) |
| **Bun 1.3**          | Instalar pacotes e rodar scripts (rápido) | `npm i -g bun@1.3`                                                       | `bun --version`     |
| **Git**              | Controle de versões                       | já vem no macOS/Linux                                                    | `git --version`     |
| **GitHub CLI**       | Usar o GitHub pelo terminal               | https://cli.github.com → `gh auth login`                                 | `gh auth status`    |
| **Editor**           | Escrever código                           | VS Code ou Google Antigravity                                            | —                   |

✅ **Checkpoint 0:** você terminou quando `node -v` mostra v22, `bun --version` mostra 1.3.x e `git config user.email` mostra um endereço **noreply**.

⚠️ **Erros comuns**

- Node 20 ou anterior: o Vite 7 não roda. Use `nvm use 22`.
- Esquecer o e-mail noreply e commitar com o pessoal. Corrigir depois exige reescrever o histórico.

---

## Módulo 1: rodar o projeto na sua máquina

🎯 **Objetivo:** ver o site funcionando em `http://localhost:8080`.

👣 **Passo a passo**

```bash
cd ~/projetos
git clone https://github.com/surfin-web/kindness-in-business.git
cd kindness-in-business

bun install --frozen-lockfile   # instala exatamente as versões do bun.lock
cp .env.example .env            # configuração local (o .env NUNCA vai para o git)
bun run dev                     # sobe o servidor de desenvolvimento
```

Abra http://localhost:8080 e navegue pelas páginas, inclusive a versão em português em http://localhost:8080/pt.

🧠 **O que cada comando fez**

- `git clone` copia o repositório **com todo o histórico** para a sua máquina.
- `bun install --frozen-lockfile` instala as dependências **sem mudar versões**. O `bun.lock` é a "foto" exata das bibliotecas testadas.
- `bun run dev` roda o script `dev` do `package.json`. Ele só aceita conexões da sua própria máquina (`localhost`), não da rede.

✅ **Checkpoint 1:** a home abre, você troca de idioma no cabeçalho, e `bun run test` mostra todos os testes passando.

⚠️ **Erros comuns**

- `bun: command not found` → refaça o passo 0.4.
- Porta 8080 ocupada → `PORT=8081 bun run dev`.

---

## Módulo 2: entender como o projeto funciona

🎯 **Objetivo:** saber o caminho que uma página e um formulário percorrem, e onde cada coisa fica.

### 2.1 A visão geral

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

🧠 **Conceitos-chave, em linguagem simples**

- **SSR (renderização no servidor):** o servidor monta o HTML da página antes de enviá-lo. O visitante vê o conteúdo mais rápido, e o Google consegue ler o texto.
- **Hidratação:** depois que o HTML chega, o React "acorda" a página no navegador e ela passa a responder a cliques.
- **Rota por arquivo:** cada arquivo em `src/routes/` vira um endereço. `src/routes/about.tsx` → `/about`; `src/routes/pt/about.tsx` → `/pt/about`.
- **API:** arquivos em `src/routes/api/` respondem a requisições de formulários (sem HTML).
- **Sem banco de dados:** o contato não fica guardado no servidor. Ele é enviado por e-mail e só os metadados vão para o log.

### 2.2 Mapa das pastas

```text
src/
├── server.ts            ← porta de entrada: aplica cabeçalhos de segurança em tudo
├── routes/              ← cada arquivo = uma página (EN na raiz, PT em /pt)
│   └── api/             ← endpoints dos formulários + /api/health
├── components/
│   ├── site/            ← partes do site (Header, Footer, formulários, seções)
│   └── ui/              ← peças básicas reutilizáveis (botão, input, diálogo)
├── lib/                 ← lógica sem interface: segurança, e-mail, SEO, analytics
│   └── __tests__/       ← testes unitários
├── i18n/                ← idioma ativo (LocaleProvider / useLocale)
└── routeTree.gen.ts     ← GERADO automaticamente: nunca edite à mão
e2e/                     ← testes que abrem um navegador de verdade
.github/                 ← CI (verificação automática) e Dependabot
```

### 2.3 O caminho de um formulário de contato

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

### 🏋️ Exercícios

1. Descubra em qual arquivo está o título da página `/about`. _Dica: comece por `src/routes/about.tsx` e siga o `PAGE_META`._
2. Com o site rodando, execute `curl -i http://localhost:8080/api/health` e identifique os cabeçalhos de segurança da resposta.
3. Envie um formulário inválido e veja o erro: `curl -i -X POST http://localhost:8080/api/lead -H 'content-type: application/json' -d '{}'`.

✅ **Checkpoint 2:** você consegue explicar, sem olhar, o que acontece desde o clique em "Enviar" até o e-mail chegar.

---

## Módulo 3: organizar o trabalho com Git

🎯 **Objetivo:** trabalhar sem nunca quebrar a versão que está no ar.

🧠 **Por quê:** a `main` é o que está em produção. Se todo mundo commitar direto nela, um erro vai para o ar na hora. Com branches e Pull Requests, cada mudança passa por verificação antes.

### 3.1 O modelo de branches

```mermaid
gitGraph
    commit id: "versão no ar"
    branch dev
    checkout dev
    commit id: "integração"
    branch feat/novo-texto
    checkout feat/novo-texto
    commit id: "feat(home): ..."
    commit id: "test: ..."
    checkout dev
    merge feat/novo-texto
    checkout main
    merge dev tag: "release"
```

| Branch        | Papel                    | Quem escreve                       |
| ------------- | ------------------------ | ---------------------------------- |
| `main`        | Produção                 | Só recebe merge da `dev` via PR    |
| `dev`         | Integração das novidades | Só recebe merge de `feat/*` via PR |
| `feat/<tema>` | Seu trabalho do dia      | Você                               |

### 3.2 Mensagens de commit

Formato: `tipo(escopo): o que mudou`, curto e no imperativo.

| Tipo                               | Quando usar                              | Exemplo                              |
| ---------------------------------- | ---------------------------------------- | ------------------------------------ |
| `feat`                             | Funcionalidade nova                      | `feat(contact): add phone field`     |
| `fix`                              | Correção de bug                          | `fix(api): reject bodies over 32 KB` |
| `docs`                             | Documentação                             | `docs: explain deploy steps`         |
| `test`                             | Testes                                   | `test: cover partner form`           |
| `chore` / `build` / `ci` / `style` | Manutenção, dependências, CI, formatação | `build(deps): bump vite`             |

### 3.3 O ciclo completo (faça uma vez agora)

```bash
git checkout dev && git pull                 # 1. parta da dev atualizada
git checkout -b feat/meu-primeiro-ajuste     # 2. crie sua branch
# 3. edite um texto qualquer em src/components/site/
bun run typecheck && bun run lint && bun run test   # 4. verifique antes
git add -p                                   # 5. revise pedaço por pedaço o que vai entrar
git commit -m "feat(home): adjust hero copy"  # 6. commite
git push -u origin feat/meu-primeiro-ajuste   # 7. envie
gh pr create --base dev --fill                # 8. abra o Pull Request
```

Ao abrir o PR, a **CI** (`.github/workflows/ci.yml`) roda sozinha: auditoria de dependências, tipos, lint, testes e build. Só faça o merge com tudo ✅.

✅ **Checkpoint 3:** você abriu um PR para a `dev` e a CI ficou verde.

⚠️ **Erros comuns**

- `git add .` sem olhar: é assim que um `.env` com senha vai parar no GitHub. Prefira `git add -p` ou `git status` antes.
- Trabalhar direto na `main`.

---

## Módulo 4: refazer o projeto do zero

🎯 **Objetivo:** construir um site com a mesma arquitetura, usando este repositório como **gabarito**.

🧠 **Por quê:** ler código ensina; reconstruir fixa. A cada etapa, compare o que você fez com o arquivo indicado como _gabarito_.

> As versões das bibliotecas mudam com o tempo. Um projeto novo pode vir com versões mais recentes que as deste repositório (por exemplo, Vite 8). Isso é normal: o conceito é o mesmo.

### Etapa 4.1: criar o esqueleto

```bash
cd ~/projetos
npx @tanstack/cli@latest create meu-site
```

Quando perguntar, escolha **bun** como gerenciador, **Tailwind CSS** e **ESLint**. Depois:

```bash
cd meu-site
git init && git add -A && git commit -m "chore: scaffold TanStack Start app"
bun run dev
```

✅ A página inicial do template abre no navegador.

### Etapa 4.2: organizar as pastas como no gabarito

```bash
mkdir -p src/components/site src/components/ui src/lib/__tests__ src/routes/api src/i18n e2e
```

🧠 Separar **telas** (`routes`), **peças visuais** (`components`) e **lógica** (`lib`) é o que mantém o projeto compreensível quando ele cresce.

### Etapa 4.3: sua primeira página

Crie `src/routes/about.tsx`:

```tsx
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "Sobre | Meu Site" }] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24">
      <h1 className="text-4xl font-serif">Sobre nós</h1>
      <p className="mt-4 text-muted-foreground">Texto da página.</p>
    </main>
  );
}
```

📖 **Gabarito:** `src/routes/about.tsx` (usa `pageHead()` de `src/lib/seo.ts` para centralizar título, descrição, canonical e dados estruturados).

✅ http://localhost:8080/about (ou a porta do seu template) mostra a página.

### Etapa 4.4: segundo idioma

1. Crie `src/i18n/context.tsx` com um `LocaleProvider` e um `useLocale()`.
2. Espelhe as páginas em `src/routes/pt/`. Cada página PT envolve o conteúdo com `<LocaleProvider locale="pt">`.
3. Os componentes leem `useLocale()` e escolhem o texto certo.

📖 **Gabarito:** `src/i18n/context.tsx`, `src/routes/pt/about.tsx`, `src/components/site/LangSwitch.tsx`.

### Etapa 4.5: seu primeiro endpoint de API

Crie `src/routes/api/health.ts`:

```ts
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => Response.json({ status: "ok", timestamp: new Date().toISOString() }),
    },
  },
});
```

✅ `curl http://localhost:8080/api/health` responde `{"status":"ok",...}`.

### Etapa 4.6: formulário com validação

1. `bun add zod nodemailer`
2. Em `src/routes/api/lead.ts`, defina o **schema** com Zod. Ele é o "contrato": o que não estiver no formato é recusado com `400`.
3. Leia o corpo com limite de tamanho, aplique rate limit e envie por SMTP.

📖 **Gabarito:** `src/routes/api/lead.ts`, `src/lib/http.ts`, `src/lib/rate-limit.ts`, `src/lib/mailer.ts`.

🧠 **Regra de ouro:** valide **no servidor**. A validação no navegador é só conforto para o usuário: um atacante a ignora.

### Etapa 4.7: cabeçalhos de segurança

Crie `src/server.ts` envolvendo o handler do TanStack e aplicando os cabeçalhos em toda resposta. Depois aponte o Vite para ele (`tanstackStart({ server: { entry: "server" } })`).

📖 **Gabarito:** `src/server.ts`, `src/lib/security-headers.ts`, `vite.config.ts`.

✅ `curl -I http://localhost:8080/` mostra `content-security-policy` e `x-frame-options: DENY`.

### Etapa 4.8: testes

- **Unitários** (Vitest), para funções puras: `src/lib/__tests__/server-hardening.test.ts`.
- **De navegador** (Playwright), abrindo cada página de verdade: `e2e/all-routes.spec.ts`.

```bash
bun add -d vitest @playwright/test
bunx playwright install chromium
```

### Etapa 4.9: verificação automática (CI)

Copie `.github/workflows/ci.yml` e `.github/dependabot.yml`. A partir daí, todo PR é verificado sozinho.

✅ **Checkpoint 4:** seu site tem duas páginas em dois idiomas, um endpoint validado, cabeçalhos de segurança, testes e CI verde.

---

## Módulo 5: segurança na prática

🎯 **Objetivo:** aprender com problemas **reais** encontrados na auditoria deste projeto em dezembro de 2026.

| #   | Problema encontrado                                         | Por que era perigoso                                        | Como foi resolvido                                              | Onde ver                 |
| --- | ----------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------- | ------------------------ |
| 1   | Dependências com falhas críticas (26 pacotes)               | XSS sem login e servidor derrubável                         | Atualização + `bun audit` na CI + Dependabot                    | `package.json`, `ci.yml` |
| 2   | Confirmação automática repetia o texto do visitante         | Qualquer pessoa mandava phishing **pelo e-mail da empresa** | Desligada por padrão, texto fixo, 1 por destinatário a cada 24h | `src/routes/api/lead.ts` |
| 3   | Rate limit lia o 1º IP do `X-Forwarded-For`                 | O atacante escolhe esse valor, então o limite não valia     | IP de fonte confiável, configurável                             | `src/lib/rate-limit.ts`  |
| 4   | Corpo da requisição sem limite                              | Memória do servidor esgotável                               | Limite de 32 KB lido em streaming                               | `src/lib/http.ts`        |
| 5   | Lockfile baixava pacotes de um espelho privado de terceiros | Cadeia de suprimentos fora do seu controle                  | Lockfile só do registro oficial do npm                          | `bunfig.toml`            |
| 6   | Deploy automático como `root` para um servidor externo      | Quem tem escrita no repositório tem o servidor              | Removido; deploy é decisão de quem publica                      | Módulo 6                 |
| 7   | Servidor de desenvolvimento aberto para a rede              | Outros na mesma Wi-Fi acessavam                             | Restrito a `localhost`                                          | `vite.config.ts`         |
| 8   | E-mail pessoal nos commits                                  | Dado pessoal público e permanente                           | Histórico corrigido + e-mail noreply                            | Módulo 0.3               |
| 9   | `.env` não estava no `.gitignore`                           | Um `git add .` publicaria a senha do SMTP                   | `.env` ignorado no git e no Docker                              | `.gitignore`             |

### ✍️ Checklist antes de cada commit

- [ ] `git status` não mostra `.env`, chaves (`*.pem`, `id_*`) nem arquivos estranhos.
- [ ] Nenhum segredo em variáveis `VITE_*`: elas vão para o navegador.
- [ ] Entrada do usuário validada **no servidor**.
- [ ] Nada que o visitante digitou é reenviado para terceiros sem controle.
- [ ] `bun audit` sem vulnerabilidades altas.

### 🏋️ Exercício de segurança (há um `TODO` real no código)

Em `src/lib/sanitize.ts`, a função `safeGreetingName(firstName)` decide se o nome do visitante pode aparecer na confirmação ("Dear Ana,"). Hoje ela sempre devolve `null` (saudação genérica), o comportamento mais seguro. Implemente uma versão que:

- aceite letras com acento, hífen e apóstrofo ("João", "Ana-Lu", "D'Ávila"), usando a regex `\p{L}` com a flag `u`;
- recuse links, números, `@` e textos longos;
- passe nos testes de `src/lib/__tests__/server-hardening.test.ts` (`bun run test`).

---

## Módulo 6: publicar no seu próprio servidor

🎯 **Objetivo:** colocar o site no ar num servidor que **você** controla.

🧠 **Por quê não existe deploy automático aqui:** quem publica precisa conhecer e controlar o servidor. Um pipeline que entra como `root` num servidor que você não reconhece é um risco, não uma conveniência.

👣 **Passo a passo (VPS Linux)**

1. **Usuário sem root:** `sudo adduser --disabled-password deploy`. SSH só com chave: `PasswordAuthentication no` e `PermitRootLogin no` em `/etc/ssh/sshd_config`.
2. **Firewall:** `sudo ufw default deny incoming && sudo ufw allow 22/tcp && sudo ufw allow 80,443/tcp && sudo ufw enable`. Atrás do Cloudflare, restrinja 80/443 aos IPs dele (https://www.cloudflare.com/ips/).
3. **Segredos fora do repositório:** `sudo install -m 600 /dev/null /etc/kindness/app.env` e preencha com as variáveis da [referência](#variáveis-de-ambiente).
4. **Build e execução:**
   ```bash
   docker build -t kindness:$(git rev-parse --short HEAD) .
   docker run -d --name kindness --restart unless-stopped \
     --env-file /etc/kindness/app.env \
     -e APP_COMMIT=$(git rev-parse HEAD) \
     -p 127.0.0.1:3000:3000 \
     kindness:$(git rev-parse --short HEAD)
   ```
   🧠 `127.0.0.1:3000` significa que a aplicação só aceita conexões **da própria máquina**. Quem fala com a internet é o proxy.
5. **Proxy com HTTPS** (Caddy é o mais simples) encaminhando para `127.0.0.1:3000`.
6. **E-mail do domínio:** publique **SPF, DKIM e DMARC** no DNS antes de ligar o SMTP.
7. **Monitoramento:** um serviço de uptime consultando `GET /api/health`.

✅ **Checkpoint 6:** `curl -I https://seu-dominio/` responde `200` com os cabeçalhos de segurança, e `curl http://IP-DO-SERVIDOR:3000` **não** responde (porta fechada para fora).

---

## Módulo 7: conectar repositório, Antigravity e servidor via MCP

🎯 **Objetivo:** permitir que o agente de IA do [Google Antigravity](https://antigravity.google/docs/mcp/) leia o repositório e consulte o servidor, **com o mínimo de permissão**.

🧠 **O que é MCP:** o _Model Context Protocol_ é um padrão que dá "ferramentas" ao agente de IA, como ler um repositório ou executar um comando num servidor. **Cada ferramenta é uma porta**, então abra só as necessárias, de preferência somente leitura.

```mermaid
flowchart LR
    AG["Antigravity<br/>(agente de IA)"] -->|"MCP remoto (HTTPS)<br/>token de escopo mínimo"| GH["GitHub MCP Server<br/>api.githubcopilot.com/mcp"]
    GH --> REPO[("Este repositório")]
    AG -->|"MCP local (stdio) → SSH com chave"| SSH["ssh-mcp<br/>perfil somente leitura"]
    SSH --> SRV["Seu servidor<br/>usuário sem root"]
    AG -->|"workspace local"| CLONE["Clone local<br/>do repositório"]
```

> ⚠️ Tudo o que o agente faz com o seu token aparece **em seu nome**. Instruções escondidas em arquivos, issues ou páginas (_prompt injection_) podem tentar induzi-lo a agir contra você. Comece somente leitura.

### Etapa 7.1: abrir o projeto no Antigravity

1. **File → Open Folder** → `~/projetos/kindness-in-business`.
2. Marque a pasta como **confiável** quando o Antigravity perguntar. Em modo restrito, configurações MCP do workspace ficam bloqueadas.
3. No terminal integrado: `bun run typecheck`.

### Etapa 7.2: token do GitHub com escopo mínimo

1. GitHub → Settings → Developer settings → **Fine-grained tokens** → _Generate new token_.
2. _Repository access_: **Only select repositories** → só este repositório.
3. Permissões: `Contents`, `Metadata`, `Issues`, `Pull requests` → **Read-only**.
4. Validade: **30 dias**. Guarde o token no gerenciador de senhas.

### Etapa 7.3: Antigravity ↔ GitHub

1. Painel do agente: **… → MCP Servers → Manage MCP Servers → View raw config**. Isso abre o arquivo **global** `~/.gemini/config/mcp_config.json`.
2. Adicione:
   ```json
   {
     "mcpServers": {
       "github": {
         "serverUrl": "https://api.githubcopilot.com/mcp/readonly",
         "headers": {
           "Authorization": "Bearer COLE_AQUI_O_TOKEN",
           "X-MCP-Toolsets": "repos,issues,pull_requests"
         }
       }
     }
   }
   ```
3. Proteja o arquivo: `chmod 600 ~/.gemini/config/mcp_config.json`. O token fica em texto puro, porque o Antigravity não expande variáveis de ambiente.
4. **Nunca** coloque esse bloco em `.agents/mcp_config.json` dentro do projeto: ele seria commitado.
5. **Refresh** em Manage MCP Servers e teste: _"liste os últimos 5 commits da branch dev"_.

### Etapa 7.4: preparar o servidor

No **seu computador**:

```bash
ssh-keygen -t ed25519 -f ~/.ssh/id_ed25519_mcp -C "antigravity-mcp"
```

No **servidor**:

```bash
sudo adduser --disabled-password mcpview     # sem sudo: só para o agente
sudo mkdir -p /home/mcpview/.ssh
sudo nano /home/mcpview/.ssh/authorized_keys  # cole o conteúdo de id_ed25519_mcp.pub
sudo chown -R mcpview:mcpview /home/mcpview/.ssh
sudo chmod 700 /home/mcpview/.ssh && sudo chmod 600 /home/mcpview/.ssh/authorized_keys
```

Teste no seu computador: `ssh -i ~/.ssh/id_ed25519_mcp mcpview@SEU_SERVIDOR 'whoami'`.

### Etapa 7.5: Antigravity ↔ servidor

Usaremos o [`ssh-mcp`](https://github.com/tufantunc/ssh-mcp) (licença MIT, publicado com atestação de proveniência). É um projeto **de terceiros**: leia o README dele antes e mantenha a versão fixada.

1. Crie um perfil **somente leitura** (`readOnly = true`, `role = "viewer"`, `approvalPolicy = "ask-all"`) conforme a seção _profiles_ do README do `ssh-mcp`, em `~/.config/ssh-mcp/kindness.toml`.
2. Acrescente ao `mcp_config.json`:
   ```json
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
   ```
3. **Refresh** e teste: _"no servidor-kindness, mostre o uso de disco"_.
4. Mantenha as ferramentas MCP em modo **Ask** (aprovação a cada chamada).

✅ **Checkpoint 7:** o agente lista commits do repositório e lê o uso de disco do servidor, **sem conseguir alterar nada**.

**Para revogar tudo:** apague o token no GitHub, remova a linha da chave em `/home/mcpview/.ssh/authorized_keys` e apague os blocos do `mcp_config.json`.

---

## 📚 Referência técnica

### Stack

| Camada    | Tecnologia                                                    |
| --------- | ------------------------------------------------------------- |
| Framework | TanStack Start 1.168 (React 19, SSR, rotas por arquivo)       |
| Build     | Vite 7 + Nitro (gera servidor Node autocontido em `.output/`) |
| Estilo    | Tailwind CSS 4 + shadcn/ui (Radix)                            |
| Validação | Zod 4                                                         |
| E-mail    | Nodemailer 10 (SMTP com TLS obrigatório)                      |
| Testes    | Vitest (unitários) + Playwright (navegador)                   |
| Runtime   | Node.js ≥ 22.12 · Bun 1.3                                     |

### API

| Método         | Rota                       | Finalidade                        | Limite                 | Respostas                     |
| -------------- | -------------------------- | --------------------------------- | ---------------------- | ----------------------------- |
| `POST`         | `/api/lead`                | Contato e _Kindness Conversation_ | 8/min por IP · ≤ 32 KB | `200` `400` `413` `415` `429` |
| `POST`         | `/api/partner-application` | Candidatura a parceiro            | 6/min por IP · ≤ 32 KB | `200` `400` `413` `415` `429` |
| `GET` / `HEAD` | `/api/health`              | Disponibilidade                   | —                      | `200`                         |
| `GET`          | `/sitemap.xml`             | Mapa do site                      | —                      | `200`                         |

Toda resposta `/api/*` inclui `X-Request-ID` e `Cache-Control: no-store`. Formato: `{ "ok": true, "emailSent": true, "requestId": "…" }` ou `{ "ok": false, "error": "…", "requestId": "…" }`.

### Schema: `LeadPayload` (`POST /api/lead`)

| Campo                   | Tipo                                     | Obrigatório | Regras                                                                 |
| ----------------------- | ---------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| `email`                 | string                                   | ✅          | e-mail válido, ≤ 254                                                   |
| `message`               | string                                   | ✅          | 10–4000, sem caracteres de controle                                    |
| `consent`               | `true`                                   | ✅          | consentimento explícito (GDPR/LGPD)                                    |
| `firstName`, `lastName` | string                                   | —           | ≤ 80, linha única                                                      |
| `marketingConsent`      | boolean                                  | —           | padrão `false`                                                         |
| `source`                | `"contact"` \| `"kindness_conversation"` | —           | padrão `"contact"`                                                     |
| `reflectionPath`        | string                                   | —           | ≤ 120                                                                  |
| `utm`                   | objeto estrito                           | —           | `utm_source/medium/campaign/content/term`, `[a-zA-Z0-9 _./:+-]`, ≤ 120 |
| `ts`                    | ISO 8601                                 | —           | data/hora do envio                                                     |
| `company_website`       | string                                   | —           | **honeypot**: preenchido = descartado                                  |

### Schema: `PartnerApplication` (`POST /api/partner-application`)

| Campo                                              | Tipo             | Regras                                                                                                       |
| -------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `fullName`                                         | string           | 2–120, linha única                                                                                           |
| `email`                                            | string           | e-mail válido                                                                                                |
| `phone`                                            | string           | 5–40                                                                                                         |
| `country`, `city`                                  | string           | 2–80                                                                                                         |
| `preferredLanguage`                                | enum             | `English` · `Portuguese` · `Spanish` · `Other`                                                               |
| `applyingAs`                                       | enum             | `Individual` · `Company` · `Consultant` · `Professional services firm` · `Community or network owner`        |
| `interestedIn`                                     | enum             | `Digital Certificate Partner` · `Business Solutions Introducer` · `Secure Platform Partner` · `Not sure yet` |
| `servesClients`                                    | enum             | `Yes` · `No`                                                                                                 |
| `audience`                                         | string[]         | 1–8 itens, ≤ 80 cada                                                                                         |
| `registeredCompany`                                | enum             | `Yes` · `No` · `In progress`                                                                                 |
| `financialAuthorisation`                           | enum, opcional   | `Yes` · `No` · `I only want to introduce leads` · `Not sure`                                                 |
| `message`                                          | string, opcional | ≤ 4000                                                                                                       |
| `consent`                                          | `true`           | obrigatório                                                                                                  |
| `marketingConsent`, `utm`, `ts`, `company_website` | —                | iguais ao `LeadPayload`                                                                                      |

### Modelo de dados (fluxo, sem persistência)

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

### Variáveis de ambiente

| Variável                                        | Lida em       | Descrição                                                                |
| ----------------------------------------------- | ------------- | ------------------------------------------------------------------------ |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` | servidor      | Envio de e-mail. Sem elas o formulário responde `ok`, mas nada é enviado |
| `SMTP_FROM`                                     | servidor      | Remetente (padrão `SMTP_USER`), autorizado no SPF/DKIM                   |
| `LEAD_INBOX`                                    | servidor      | Caixa que recebe os contatos                                             |
| `LEAD_AUTOREPLY`                                | servidor      | `true` liga a confirmação ao visitante (padrão `false`)                  |
| `TRUSTED_IP_HEADER`                             | servidor      | `cf-connecting-ip` (Cloudflare), `x-real-ip` (nginx/Caddy) ou vazio      |
| `APP_COMMIT` `APP_BUILT_AT`                     | servidor      | Versão exibida em `/api/health`                                          |
| `PORT` `HOST`                                   | servidor      | Porta/endereço (dev: `localhost:8080`; produção: `3000`)                 |
| `VITE_GTM_ID` / `VITE_GA_MEASUREMENT_ID`        | **navegador** | Analytics, só após consentimento                                         |
| `VITE_GOOGLE_SITE_VERIFICATION`                 | **navegador** | Verificação do Search Console                                            |

Modelo completo em [`.env.example`](.env.example).

### Scripts

| Comando                                 | O que faz                                                               |
| --------------------------------------- | ----------------------------------------------------------------------- |
| `bun run dev`                           | Desenvolvimento em `localhost:8080`                                     |
| `bun run build`                         | Verificações + build de produção em `.output/`                          |
| `bun run start`                         | Sobe o build de produção                                                |
| `bun run typecheck` · `lint` · `format` | Tipos · ESLint · Prettier                                               |
| `bun run test`                          | Testes unitários                                                        |
| `bun run test:routes`                   | Compila cada rota isoladamente                                          |
| `bunx playwright test`                  | Todas as páginas num navegador real (com o build rodando na porta 3000) |
| `bun audit`                             | Vulnerabilidades conhecidas nas dependências                            |

### Controles de segurança

| Controle                 | Implementação                                                                                                  |
| ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Cabeçalhos               | CSP, `X-Frame-Options: DENY`, HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP                   |
| Entrada                  | Zod estrito, sem caracteres de controle, cabeçalhos de e-mail em linha única                                   |
| Abuso                    | Só JSON ≤ 32 KB, rate limit com teto de memória, honeypot, confirmação opt-in com texto fixo                   |
| Privacidade              | Analytics só com consentimento; e-mail do visitante nunca vai ao analytics (há teste); logs sem dados pessoais |
| Cadeia de suprimentos    | Registro oficial do npm, quarentena de 24h, `bun audit` na CI, Dependabot, Actions fixadas por SHA             |
| Execução                 | Container sem root; servidor de desenvolvimento só em `localhost`                                              |
| Riscos residuais aceitos | `'unsafe-inline'` em `script-src` (hidratação do TanStack Start); rate limit por processo                      |

Para reportar vulnerabilidades: [SECURITY.md](SECURITY.md).

---

## 📈 Evolução e aprendizados

| Data              | Marco                                                                                                                                                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **09/06/2026**    | Projeto gerado no **Lovable** (108 commits no dia): site, SEO, cookies, testes, PWA. Envio de contatos por SMTP e deploy automático para um VPS.                                                                              |
| **19/06/2026**    | Com o **Cursor**: páginas de privacidade, `/api/health`, versão completa em **português**, seção _About_, logos de clientes.                                                                                                  |
| **01/07/2026**    | Camada **GEO/AEO** (conteúdo citável por buscadores e IAs), páginas de serviço, acessibilidade.                                                                                                                               |
| **16–17/12/2026** | **Auditoria forense e endurecimento**: 26 → 0 dependências vulneráveis, API protegida, vínculos externos removidos, CI de segurança, todas as páginas testadas em navegador, dados pessoais removidos e repositório recriado. |

**As 5 lições deste projeto**

1. **Código gerado por IA precisa de revisão de segurança**, não só visual. O site estava bonito e tinha falhas invisíveis na tela.
2. **Ferramentas deixam vínculos invisíveis**: espelhos de pacotes, servidores expostos, deploys como `root`. Conheça e aprove cada um.
3. **Repositório público é permanente.** E-mails em commits e endereços em logs não somem quando você apaga o arquivo.
4. **Agentes de IA agem com a sua identidade.** Use tokens mínimos e de validade curta, e revise o que foi feito.
5. **Meça antes de mudar.** Fotografar todas as páginas antes da correção permitiu provar, com números, que nada quebrou.

---

## 🔏 Registro de integridade e auditoria

Este registro existe para que qualquer auditoria entenda **o que mudou, quando e por quê**.

**16/12/2026: remoção de dados pessoais do histórico (privacidade / LGPD)**

- Em 11 commits (19/06 a 01/07/2026), o e-mail pessoal do autor foi substituído pelo endereço _noreply_ da mesma conta GitHub (`54121243+surfin-web@users.noreply.github.com`).
- Em 4 desses commits, foi removida de `docs/offsite-geo-playbook.md` uma seção de 8 linhas com dados pessoais do autor, sem relação com o site.
- Datas, mensagens, ordem e demais conteúdos foram mantidos. A única diferença de conteúdo no estado final é a remoção dessas 8 linhas (tree `4b5f8cf96b9154fa68bfdb079aed0b0cd5339935` → `a107a5d44413d3f98e75e4c8878456a180904d07`). Os 117 commits anteriores a 19/06/2026 mantêm o SHA original.
- Os commits do Lovable (`gpt-engineer-app[bot]`) e as coautorias do Cursor permanecem no histórico, sem alteração.

**16/12/2026: remoção de vínculos de infraestrutura**

- Por decisão do titular, foram removidos o deploy automático (SSH como `root` para um VPS), o script de deploy com rotas do Traefik/Coolify e a integração com o Lovable. O repositório não tem vínculo com servidores específicos.

**17/12/2026: recriação do repositório**

- Antes da recriação, verificou-se: 0 forks, 0 estrelas, 0 observadores, nenhum arquivamento no Software Heritage ou no Wayback Machine e nenhuma cópia do código em outros repositórios públicos do GitHub.
- O repositório anterior foi **preservado em modo privado** (não apagado), e este foi publicado com o histórico já corrigido.

**Preservação:** uma cópia integral do repositório original e do estado do GitHub foi preservada offline pelo titular antes de qualquer alteração, com cadeia de custódia e hashes SHA-256 (bundle original: `7a3d71e9550e42fffb08033c39d54f7806994f94767b0d013f757c45a293c0c7`), inclusive o mapa SHA antigo → novo dos 128 commits. Pode ser apresentada a um auditor autorizado.

---

## ⚖️ Conteúdo de terceiros e licença

- **Marca, textos, fotos e contatos** pertencem à Kindness in Business Consulting.
- **Logos de clientes** (seção _Trusted by_) são marcas dos respectivos titulares e exigem autorização deles.
- **Código:** sem licença de código aberto definida = **todos os direitos reservados**. Para permitir reutilização, o titular deve adicionar um arquivo `LICENSE`.
