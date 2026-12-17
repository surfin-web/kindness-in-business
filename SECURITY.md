# Política de segurança

## Como reportar uma vulnerabilidade

Use o **relato privado de vulnerabilidades do GitHub**: aba **Security → Report a vulnerability** deste repositório.

- Não abra issue pública para falhas de segurança.
- Descreva o impacto, os passos para reproduzir e a versão (commit) afetada.
- Resposta inicial em até 5 dias úteis.

## Escopo

| Dentro do escopo | Fora do escopo |
|---|---|
| Código deste repositório (`src/`, API `/api/*`, cabeçalhos de segurança, CI) | Infraestrutura de terceiros onde o site esteja hospedado |
| Dependências declaradas em `package.json` / `bun.lock` | Ataques de negação de serviço volumétricos |
| Exposição de dados pessoais pelos formulários | Engenharia social |

## Práticas adotadas

- Nenhum segredo é versionado: credenciais só existem em variáveis de ambiente do servidor (`.env` é ignorado pelo git).
- `bun audit` em toda execução da CI, Dependabot semanal e quarentena de 24h para versões recém-publicadas.
- Detalhes técnicos dos controles: [README §7](README.md#7-segurança).
