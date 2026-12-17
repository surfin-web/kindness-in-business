# Faça o seu próprio site com IA: do zero ao ar, com segurança

Este repositório é um **site real** (o site bilíngue, em inglês e português, da consultoria _Kindness in Business_, de Londres) e, ao mesmo tempo, uma **trilha de aprendizado** para você construir o **seu** site com ajuda de IA e publicá-lo num servidor seu.

Ele foi criado por alguém que estava aprendendo, com geradores de código por IA. Ficou bonito por fora e tinha falhas por dentro. Depois passou por uma auditoria completa e foi corrigido. Por isso serve tão bem como material de estudo: você vê **o que a IA errou, como foi descoberto e como foi consertado**, e usa o código final como gabarito.

**O caminho que você vai percorrer:**

```mermaid
flowchart LR
    VC["Você<br/>(pede e revisa)"] --> AG["Antigravity<br/>(agente de IA escreve o código)"]
    AG --> GH["GitHub<br/>(Pull Request + CI verifica)"]
    GH -->|"merge na main"| CO["Coolify<br/>(constrói e publica)"]
    CO --> VPS["Seu servidor<br/>Hostinger ou Locaweb"]
    VPS --> SITE["Seu site no ar<br/>com HTTPS"]
```

> 💡 **Como usar este guia:** siga os módulos em ordem. Cada um tem um **🎯 objetivo**, o **🧠 porquê**, o **👣 passo a passo**, um **✅ checkpoint** ("você terminou quando…") e os **⚠️ erros comuns**. Não pule o checkpoint: ele garante que a base está firme antes de seguir.

---

## 🗺️ Mapa da trilha

| Módulo                                                             | Tema              | Você vai aprender                                         | Tempo    |
| ------------------------------------------------------------------ | ----------------- | --------------------------------------------------------- | -------- |
| [0](#módulo-0-organize-se-antes-de-escrever-código)                | Organização       | Pastas, contas, identidade do git, ferramentas            | 30 min   |
| [1](#módulo-1-rodar-o-projeto-na-sua-máquina)                      | Primeiro contato  | Clonar, instalar e rodar este site                        | 20 min   |
| [2](#módulo-2-entender-como-o-projeto-funciona)                    | Arquitetura       | Como uma página e um formulário funcionam por dentro      | 45 min   |
| [3](#módulo-3-organizar-o-trabalho-com-git)                        | Fluxo de trabalho | Branches, commits, Pull Requests e CI                     | 40 min   |
| [4](#módulo-4-construir-o-seu-site-com-ia-no-antigravity)          | Construir com IA  | Usar o agente do Antigravity em etapas, revisando tudo    | 3–5 h    |
| [5](#módulo-5-segurança-na-prática)                                | Segurança         | Os erros reais que a IA cometeu aqui e como evitá-los     | 1 h      |
| [6](#módulo-6-publicar-o-seu-site-hostinger--coolify-ou-locaweb)   | Publicação        | Hostinger + Coolify (ou Locaweb), com deploy a cada push  | 1–2 h    |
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

Ao abrir o PR, a **CI** (`.github/workflows/ci.yml`) roda sozinha: auditoria de dependências, tipos, lint, testes, build e a imagem Docker. Só faça o merge com tudo ✅.

### 3.4 Proteger a `main` e a `dev`

Quando o deploy for automático ([Módulo 6](#módulo-6-publicar-o-seu-site-hostinger--coolify-ou-locaweb)), **tudo o que entra na `main` vai para o ar**. Então faça o GitHub barrar código sem revisão:

1. No repositório: **Settings → Rules → Rulesets → New ruleset → New branch ruleset**.
2. Nome: `proteger-main-dev`. **Enforcement status:** _Active_.
3. **Target branches → Add target → Include by pattern:** `main` e, de novo, `dev`.
4. Marque:
   - **Restrict deletions** e **Block force pushes**;
   - **Require a pull request before merging**;
   - **Require status checks to pass** → adicione os dois checks da CI: _Typecheck, lint, test, audit and build_ e _Docker image builds_.
5. **Create**.

✅ **Checkpoint 3:** você abriu um PR para a `dev`, a CI ficou verde e o GitHub recusa um `git push` direto na `main`.

⚠️ **Erros comuns**

- `git add .` sem olhar: é assim que um `.env` com senha vai parar no GitHub. Prefira `git add -p` ou `git status` antes.
- Trabalhar direto na `main`.

---

## Módulo 4: construir o seu site com IA no Antigravity

🎯 **Objetivo:** usar o agente do [Google Antigravity](https://antigravity.google/) para construir um site **seu**, com a mesma arquitetura deste repositório, sem perder o controle do que está sendo feito.

🧠 **Por quê:** a IA escreve rápido, mas não sabe o que você não pediu. Este projeto nasceu num gerador de sites por IA e saiu bonito por fora, com falhas por dentro (veja o [Módulo 5](#módulo-5-segurança-na-prática)). A diferença entre usar IA bem e mal está em três hábitos: **pedir em etapas pequenas, revisar cada mudança e verificar com testes.**

### 4.1 Preparar o Antigravity

1. Baixe em https://antigravity.google/download e entre com sua conta Google.
2. Crie a pasta do projeto e abra-a no Antigravity (**File → Open Folder**):
   ```bash
   mkdir -p ~/projetos/meu-site
   ```
3. Nas configurações do agente, deixe tudo **pedindo sua aprovação** (_Request Review_):
   - **execução de comandos no terminal**: o agente pede permissão antes de rodar cada comando;
   - **revisão do plano**: o agente mostra o plano antes de mexer no código.

   Os nomes exatos dos menus mudam entre versões. Procure por "terminal" e "review" nas configurações ([documentação oficial](https://antigravity.google/docs/settings/)).

4. Converse no modo **Planning**: o agente monta uma lista de tarefas, você aprova, e só então ele executa.

### 4.2 As regras do projeto (cole no início de cada conversa)

```text
Regras deste projeto:
- Stack: TanStack Start (React 19, SSR), Tailwind CSS 4, TypeScript, Bun, Node 22.
- Trabalhe em etapas pequenas. Antes de mudar código, mostre o plano.
- Nunca coloque senhas, tokens ou chaves no código nem em variáveis VITE_*.
  Segredos ficam no arquivo .env, que está no .gitignore.
- Valide no servidor, com Zod, tudo o que o usuário envia.
- O servidor de desenvolvimento escuta só em localhost.
- Não adicione dependências sem me dizer o nome, o motivo e a versão.
- Não crie deploy automático, workflows com segredos nem acessos a servidores.
- Depois de cada etapa, rode: bun run typecheck && bun run lint && bun run test
```

🧠 O agente não guarda suas preferências de uma conversa para outra. Regras fixas impedem que ele "resolva" algo do jeito dele, como aconteceu neste projeto, em que um agente criou um deploy que entrava como `root` num servidor de outra pessoa.

### 4.3 O ciclo de cada etapa

```mermaid
flowchart LR
    P["1. Pedir<br/>uma etapa"] --> PL["2. Revisar<br/>o plano"]
    PL --> E["3. Agente<br/>executa"]
    E --> R["4. Revisar<br/>o diff"]
    R --> T["5. Testar"]
    T --> C["6. Commit"]
    R -- "algo estranho" --> P
    T -- "falhou" --> P
```

**Como revisar o diff** (no painel do Antigravity ou com `git diff`), três perguntas:

1. Mudou **só** o que eu pedi?
2. Apareceu alguma senha, endereço de servidor ou arquivo novo em `.github/`?
3. Entrou alguma dependência nova no `package.json`? Qual e por quê?

### 4.4 As etapas, com o pedido para o agente

Cada etapa traz o **pedido** (copie e adapte), o **checkpoint** e o **gabarito**, o arquivo deste repositório para comparar com o que o agente fez.

**Etapa 1: esqueleto**

> Crie um projeto TanStack Start nesta pasta usando o comando oficial `npx @tanstack/cli@latest create`, com bun, Tailwind CSS e ESLint. Depois rode o servidor de desenvolvimento e me diga a URL.

✅ A página inicial do template abre no navegador. Faça o primeiro commit:

```bash
git init && git add -A && git commit -m "chore: scaffold TanStack Start app"
```

> As versões mudam com o tempo. Um projeto novo pode vir com versões mais recentes que as deste repositório (por exemplo, Vite 8). Isso é normal: o conceito é o mesmo.

**Etapa 2: organizar as pastas**

> Organize o projeto assim: `src/routes` (páginas), `src/components/site` (partes do site), `src/components/ui` (peças básicas reutilizáveis), `src/lib` (lógica sem interface), `src/lib/__tests__` (testes) e `e2e` (testes no navegador). Não crie páginas ainda.

📖 **Gabarito:** a árvore do [Módulo 2.2](#22-mapa-das-pastas).

**Etapa 3: primeira página**

> Crie a página `/about` com título, descrição para SEO e um texto curto. Centralize as metatags numa função `pageHead()` em `src/lib/seo.ts`.

Como deve ficar, de forma simplificada:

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

📖 **Gabarito:** `src/routes/about.tsx`, `src/lib/seo.ts`.

**Etapa 4: segundo idioma**

> Adicione português. Crie `src/i18n/context.tsx` com `LocaleProvider` e `useLocale()`, espelhe as páginas em `src/routes/pt/` e faça os componentes escolherem o texto pelo idioma ativo. Adicione um seletor de idioma no cabeçalho.

📖 **Gabarito:** `src/i18n/context.tsx`, `src/routes/pt/about.tsx`, `src/components/site/LangSwitch.tsx`.

**Etapa 5: endpoint de saúde**

> Crie `GET /api/health` respondendo `{ "status": "ok", "timestamp": ... }`, sem expor detalhes internos.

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

✅ `curl http://localhost:8080/api/health` responde `{"status":"ok",...}` (use a porta que o seu projeto mostrar).

**Etapa 6: formulário de contato**

> Crie o formulário de contato e o endpoint `POST /api/lead`. Regras: aceitar só JSON de até 32 KB; validar com Zod (e-mail, mensagem de 10 a 4000 caracteres, consentimento obrigatório); campo honeypot escondido contra robôs; limite de 8 envios por minuto por IP; enviar por SMTP com nodemailer, lendo host, usuário e senha **apenas de variáveis de ambiente**; nunca reenviar ao visitante o texto que ele digitou.

🔍 **Revise com atenção:** a senha do SMTP só pode aparecer no `.env` (que você mesmo preenche, nunca no chat do agente) e no `.env.example` **sem valor**.

📖 **Gabarito:** `src/routes/api/lead.ts`, `src/lib/http.ts`, `src/lib/rate-limit.ts`, `src/lib/mailer.ts`, `src/lib/sanitize.ts`.

**Etapa 7: cabeçalhos de segurança**

> Crie `src/server.ts` envolvendo o handler do TanStack Start e aplique em todas as respostas: Content-Security-Policy, X-Frame-Options DENY, X-Content-Type-Options nosniff, Referrer-Policy, Permissions-Policy e HSTS quando estiver em HTTPS.

✅ `curl -I http://localhost:8080/` mostra `content-security-policy` e `x-frame-options: DENY`.

📖 **Gabarito:** `src/server.ts`, `src/lib/security-headers.ts`, `vite.config.ts`.

**Etapa 8: testes**

> Crie testes unitários com Vitest para validação, rate limit e sanitização, e um teste Playwright que abre todas as páginas e falha se houver erro no console.

📖 **Gabarito:** `src/lib/__tests__/server-hardening.test.ts`, `e2e/all-routes.spec.ts`.

⚠️ Se um teste falhar, peça ao agente para **corrigir o código**, não o teste. Agentes às vezes "resolvem" apagando ou afrouxando o teste.

**Etapa 9: verificação automática (CI)**

> Crie `.github/workflows/ci.yml` que só lê o repositório (`permissions: contents: read`), sem nenhum segredo, rodando em todo Pull Request: `bun install --frozen-lockfile`, `bun audit`, typecheck, lint, testes e build. Adicione também o Dependabot.

📖 **Gabarito:** `.github/workflows/ci.yml`, `.github/dependabot.yml`.

**Etapa 10: Dockerfile**

> Crie um Dockerfile em duas etapas. Build em `node:22-slim` com Bun numa versão fixa; runtime em `node:22-slim` só com a pasta `.output`, rodando como usuário `node`, com `HOST=0.0.0.0`, `PORT=3000` e HEALTHCHECK em `/api/health`. Adicione à CI um job que constrói a imagem e testa o `/api/health`.

📖 **Gabarito:** `Dockerfile`, `.dockerignore`, job `docker` em `.github/workflows/ci.yml`.

🧠 **História real:** a primeira versão deste Dockerfile usava a imagem oficial do Bun, que não tem `npm`, e o script de build chama `npm`. O build funcionava no computador e **quebraria no servidor**. Ninguém tinha testado a imagem. Por isso a CI agora constrói e liga o container em todo Pull Request.

✅ **Checkpoint 4:** seu site tem páginas em dois idiomas, um formulário validado no servidor, cabeçalhos de segurança, testes, CI verde e uma imagem Docker que a CI constrói.

⚠️ **Erros comuns com IA**

- Deixar o agente aprovar tudo sozinho (_Always Proceed_) e não ler o que mudou.
- Pedir "faça o site inteiro" de uma vez: o resultado é difícil de revisar e de corrigir.
- Colar senha ou token no chat do agente: fica no histórico da conversa.
- Aceitar dependência que você não conhece. Pergunte ao agente o que ela faz e procure o pacote em https://www.npmjs.com.

---

## Módulo 5: segurança na prática

🎯 **Objetivo:** aprender com problemas **reais** encontrados na auditoria deste projeto em dezembro de 2026.

| #   | Problema encontrado                                         | Por que era perigoso                                        | Como foi resolvido                                                       | Onde ver                 |
| --- | ----------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ | ------------------------ |
| 1   | Dependências com falhas críticas (26 pacotes)               | XSS sem login e servidor derrubável                         | Atualização + `bun audit` na CI + Dependabot                             | `package.json`, `ci.yml` |
| 2   | Confirmação automática repetia o texto do visitante         | Qualquer pessoa mandava phishing **pelo e-mail da empresa** | Desligada por padrão, texto fixo, 1 por destinatário a cada 24h          | `src/routes/api/lead.ts` |
| 3   | Rate limit lia o 1º IP do `X-Forwarded-For`                 | O atacante escolhe esse valor, então o limite não valia     | IP de fonte confiável, configurável                                      | `src/lib/rate-limit.ts`  |
| 4   | Corpo da requisição sem limite                              | Memória do servidor esgotável                               | Limite de 32 KB lido em streaming                                        | `src/lib/http.ts`        |
| 5   | Lockfile baixava pacotes de um espelho privado de terceiros | Cadeia de suprimentos fora do seu controle                  | Lockfile só do registro oficial do npm                                   | `bunfig.toml`            |
| 6   | Deploy automático como `root` para um servidor externo      | Quem tem escrita no repositório tem o servidor              | Removido. No lugar, o Coolify busca o código com permissão só de leitura | Módulo 6                 |
| 7   | Servidor de desenvolvimento aberto para a rede              | Outros na mesma Wi-Fi acessavam                             | Restrito a `localhost`                                                   | `vite.config.ts`         |
| 8   | E-mail pessoal nos commits                                  | Dado pessoal público e permanente                           | Histórico corrigido + e-mail noreply                                     | Módulo 0.3               |
| 9   | `.env` não estava no `.gitignore`                           | Um `git add .` publicaria a senha do SMTP                   | `.env` ignorado no git e no Docker                                       | `.gitignore`             |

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

## Módulo 6: publicar o seu site (Hostinger + Coolify ou Locaweb)

🎯 **Objetivo:** colocar o site no ar num servidor que **você** controla, com HTTPS e deploy automático a cada merge na `main`.

🧠 **O que é o Coolify:** um painel de código aberto que faz, no seu próprio servidor, o que serviços pagos como Vercel ou Heroku fazem: baixa o código do GitHub, constrói a imagem Docker, gera o certificado HTTPS e publica a nova versão a cada push. Você continua dono do servidor e dos dados.

🧠 **Por que este repositório não tem deploy próprio:** antes havia um workflow que entrava por SSH como `root` num servidor. Quem controlasse o repositório controlava o servidor. Com o Coolify, a direção se inverte: **o servidor busca o código** com uma permissão só de leitura, e nenhuma chave do servidor fica guardada no GitHub.

### 6.1 Qual opção escolher

|                                                    | **Hostinger VPS + Coolify** (recomendado)      | **Locaweb: Hospedagem de Sites**      | **Locaweb Cloud (VM)**                               |
| -------------------------------------------------- | ---------------------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| Roda este projeto (formulários com servidor Node)? | ✅ Sim                                         | ❌ Não: só arquivos estáticos         | ✅ Sim                                               |
| Deploy a cada push                                 | ✅ GitHub App do Coolify                       | ✅ GitHub Actions + FTP (só estático) | ✅ instalando o Coolify, ou ⚠️ Actions + SSH         |
| HTTPS automático                                   | ✅ Coolify (Let's Encrypt)                     | ✅ do plano                           | ✅ com Coolify                                       |
| Quem mantém o servidor                             | Você, com painel pronto                        | A Locaweb                             | Você                                                 |
| Recursos mínimos                                   | 2 vCPU, 2 GB RAM, 30 GB (requisito do Coolify) | —                                     | 2 vCPU e 4 GB RAM (recomendação da Locaweb para SSR) |
| Ideal para                                         | Sites com formulário, APIs, vários projetos    | Landing pages estáticas               | Quem já usa a Locaweb                                |

> **Por que a Hospedagem de Sites da Locaweb não serve para este projeto:** o deploy pelo GitHub dela usa uma GitHub Action (`locaweb/ftp-deploy`) que **copia arquivos estáticos por FTP**, sem build e sem servidor Node ([guia oficial](https://www.locaweb.com.br/ajuda/wiki/deploy-automatico-como-publicar-seu-site-lovable-na-locaweb/)). As páginas até apareceriam, mas os formulários (`/api/lead` e `/api/partner-application`) não funcionariam.

### 6.2 Caminho A: Hostinger + Coolify, passo a passo

**Antes de começar:** um domínio com acesso ao DNS e o seu repositório no GitHub com a CI verde.

**Etapa 1: criar o servidor.** No hPanel da Hostinger, contrate uma VPS (o Coolify pede no mínimo 2 vCPU e 2 GB de RAM) e escolha o sistema **Ubuntu 24.04 with Coolify**. Já tem uma VPS? Vá em **VPS → Manage → OS & Panel → Operating System → Change OS → OS with Panel → Coolify**. ⚠️ Trocar o sistema **apaga tudo** o que está no servidor.

**Etapa 2: criar o administrador imediatamente.** Abra `http://IP-DO-SERVIDOR:3000` (no modelo da Hostinger o painel fica na porta 3000). **O primeiro acesso cria a conta de administrador**, então faça isso logo depois da instalação, antes que outra pessoa faça. No onboarding, escolha **localhost** (o site roda no mesmo servidor do painel). Depois ative a **autenticação em dois fatores** no seu perfil do Coolify.

**Etapa 3: apontar o domínio.** No DNS do seu domínio, crie registros **A** para o IP do servidor:

| Nome     | Tipo | Valor          | Para quê             |
| -------- | ---- | -------------- | -------------------- |
| `@`      | A    | IP do servidor | `meusite.com.br`     |
| `www`    | A    | IP do servidor | `www.meusite.com.br` |
| `painel` | A    | IP do servidor | o próprio Coolify    |

Se o DNS estiver no Cloudflare, deixe esses registros como **DNS only** (nuvem cinza) até o primeiro certificado HTTPS sair.

**Etapa 4: proteger o painel.** No Coolify, em **Settings**, defina o domínio da instância como `https://painel.meusite.com.br` e salve. Abra esse endereço e confirme que entra. Depois, no hPanel, abra o **firewall** da VPS e deixe entrar **apenas as portas 22, 80 e 443**. O painel deixa de ser acessível por `IP:3000`.

**Etapa 5: conectar o GitHub (GitHub App).** No Coolify: **Sources → New source → GitHub App** → dê um nome → **Register with GitHub** → **Create GitHub App** → **Install Repositories** → escolha **Only select repositories** e marque **apenas** o repositório do site → **Install**.

🧠 O GitHub App pede só **leitura** do conteúdo e dos metadados. Ele é o que permite o deploy a cada push e pode ser revogado a qualquer momento em https://github.com/settings/installations.

**Etapa 6: criar a aplicação.** **Projects → + Add** (crie o projeto) → **+ New → Private Repository (with GitHub App)** → servidor **localhost** → escolha a source e o repositório → **Load Repository**. Preencha:

| Campo          | Valor          |
| -------------- | -------------- |
| Branch         | `main`         |
| Build pack     | **Dockerfile** |
| Base directory | `/`            |
| Port (exposes) | `3000`         |

Deixe o campo de mapeamento de portas (_Ports Mappings_) **vazio**: quem fala com a internet é o proxy do Coolify.

**Etapa 7: domínio e variáveis de ambiente.**

- **Domains:** `https://meusite.com.br,https://www.meusite.com.br`
- **Environment Variables:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `LEAD_INBOX`, `LEAD_AUTOREPLY=false` e `TRUSTED_IP_HEADER` (`x-real-ip` com o proxy do Coolify, ou `cf-connecting-ip` se o tráfego passar pelo proxy do Cloudflare).
- As variáveis `VITE_*` (analytics) são usadas **durante o build**: marque-as como **Build Variable**. Elas vão para o navegador, então **nunca** coloque segredos nelas.

**Etapa 8: publicar.** Clique em **Deploy** e acompanhe em **Deployment Logs**. Depois teste:

```bash
curl -I https://meusite.com.br/            # 200 + content-security-policy
curl https://meusite.com.br/api/health     # {"status":"ok",...}
```

**Etapa 9: o dia a dia.** A partir de agora, todo merge na `main` publica sozinho. Com a proteção de branch do [Módulo 3](#módulo-3-organizar-o-trabalho-com-git), só chega à `main` código com CI verde, e portanto só esse código vai para o ar. Se uma versão der problema, o Coolify guarda as imagens anteriores para **rollback**.

**Etapa 10: e-mail do domínio.** Antes de ligar o SMTP, publique **SPF, DKIM e DMARC** no DNS. Sem eles, os e-mails do formulário caem no spam ou podem ser falsificados em nome do seu domínio.

✅ **Checkpoint 6:** `https://meusite.com.br` abre com cadeado, `/api/health` responde `ok`, o formulário entrega o e-mail, um merge na `main` aparece publicado alguns minutos depois e `http://IP-DO-SERVIDOR:3000` **não** responde mais.

⚠️ **Erros comuns**

- **Bad Gateway / 404:** porta errada (tem de ser `3000`) ou app escutando só em `127.0.0.1`. O Dockerfile já define `HOST=0.0.0.0`.
- **"Mas o painel também usa a porta 3000!"** Não há conflito: o app roda numa rede interna do Docker, e só o proxy do Coolify (portas 80 e 443) fala com a internet. Por isso não se mapeia a porta do app.
- **O certificado não sai:** o DNS ainda não propagou, ou o proxy do Cloudflare está ligado.
- **Analytics não aparece:** as variáveis `VITE_*` não foram marcadas como _Build Variable_.

### 6.3 Caminho B: Locaweb

- **Site só estático** (sem formulário processado no servidor): a **Hospedagem de Sites** com GitHub Actions + FTP, conforme o [guia oficial](https://www.locaweb.com.br/ajuda/wiki/github-actions-ftp-hospedagem-compartilhada-locaweb/), é o caminho mais simples. **Não serve para este projeto.**
- **Este projeto na Locaweb:** contrate uma VM no **Locaweb Cloud** com Ubuntu LTS e instale o Coolify com o script oficial:
  ```bash
  curl -fsSL https://cdn.coollabs.io/coolify/install.sh | sudo bash
  ```
  Na instalação manual o painel abre em `http://IP-DO-SERVIDOR:8000`. Daí em diante, siga as **etapas 2 a 10 do Caminho A** (no firewall, feche a porta 8000 em vez da 3000).
- **Sem painel:** a Locaweb também documenta um deploy com Docker + GitHub Actions por SSH ([guia oficial](https://www.locaweb.com.br/ajuda/wiki/deploy-de-aplicacoes-next-js-e-nuxt-js-ssr-no-locaweb-cloud/)). Ele exige guardar uma **chave SSH privada do servidor como secret no GitHub**, exatamente o modelo que foi removido deste projeto. Se for usar, crie uma chave exclusiva para isso e proteja a `main`. Prefira o Coolify.

📚 **Fontes oficiais:** [Hostinger: modelo Coolify](https://www.hostinger.com/support/9615197-how-to-use-the-coolify-vps-template-at-hostinger/) · [Coolify: GitHub App](https://coolify.io/docs/applications/sources/github/app) · [Coolify: Dockerfile](https://coolify.io/docs/applications/build-packs/dockerfile) · [Locaweb: deploy de SSR no Cloud](https://www.locaweb.com.br/ajuda/wiki/deploy-de-aplicacoes-next-js-e-nuxt-js-ssr-no-locaweb-cloud/)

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

| Variável                                        | Lida em       | Descrição                                                                                       |
| ----------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------- |
| `SMTP_HOST` `SMTP_PORT` `SMTP_USER` `SMTP_PASS` | servidor      | Envio de e-mail. Sem elas o formulário responde `ok`, mas nada é enviado                        |
| `SMTP_FROM`                                     | servidor      | Remetente (padrão `SMTP_USER`), autorizado no SPF/DKIM                                          |
| `LEAD_INBOX`                                    | servidor      | Caixa que recebe os contatos                                                                    |
| `LEAD_AUTOREPLY`                                | servidor      | `true` liga a confirmação ao visitante (padrão `false`)                                         |
| `TRUSTED_IP_HEADER`                             | servidor      | `cf-connecting-ip` (Cloudflare), `x-real-ip` (nginx/Caddy) ou vazio                             |
| `APP_COMMIT` `APP_BUILT_AT`                     | servidor      | Versão exibida em `/api/health`                                                                 |
| `PORT` `HOST`                                   | servidor      | Porta/endereço (dev: `localhost:8080`; no container: `0.0.0.0:3000`, já definido no Dockerfile) |
| `VITE_GTM_ID` / `VITE_GA_MEASUREMENT_ID`        | **navegador** | Analytics, só após consentimento                                                                |
| `VITE_GOOGLE_SITE_VERIFICATION`                 | **navegador** | Verificação do Search Console                                                                   |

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
- O repositório anterior foi **preservado em modo privado** (não apagado), com o workflow de deploy desativado, e este foi publicado com o histórico já corrigido.
- A credencial de acesso a um servidor de terceiros que estava cadastrada como secret no repositório anterior (`VPS_SSH_KEY`) foi **apagada** por decisão do titular. O valor nunca foi lido nem copiado.
- O README passou a ser uma trilha para construir e publicar o próprio site com IA (Antigravity, Hostinger + Coolify ou Locaweb).

**Preservação:** uma cópia integral do repositório original e do estado do GitHub foi preservada offline pelo titular antes de qualquer alteração, com cadeia de custódia e hashes SHA-256 (bundle original: `7a3d71e9550e42fffb08033c39d54f7806994f94767b0d013f757c45a293c0c7`), inclusive o mapa SHA antigo → novo dos 128 commits. Pode ser apresentada a um auditor autorizado.

---

## ⚖️ Conteúdo de terceiros e licença

- **Marca, textos, fotos e contatos** pertencem à Kindness in Business Consulting.
- **Logos de clientes** (seção _Trusted by_) são marcas dos respectivos titulares e exigem autorização deles.
- **Código:** sem licença de código aberto definida = **todos os direitos reservados**. Para permitir reutilização, o titular deve adicionar um arquivo `LICENSE`.
