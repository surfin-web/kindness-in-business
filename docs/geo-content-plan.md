# GEO content plan — Kindness in Business

Pages **implemented** in this release (EN only, unique content, schema aligned):

| URL                                                      | Priority | Status |
| -------------------------------------------------------- | -------- | ------ |
| `/digital-trust/brazilian-digital-certificate-uk`        | P0       | Live   |
| `/digital-trust/e-cpf-abroad`                            | P0       | Live   |
| `/digital-trust/e-cnpj-abroad`                           | P0       | Live   |
| `/partner-programme/digital-certificate-partner`         | P0       | Live   |
| `/partner-programme/business-solutions-introducer`       | P0       | Live   |
| `/secure-platforms`                                      | P1       | Live   |
| `/secure-platforms/client-portals-cross-border-business` | P1       | Live   |

---

## Planned — do NOT create without unique content + human review

### Digital Trust (future)

| URL sugerida                          | Intenção           | Público                 | Schema        | Risco regulatório | Prioridade |
| ------------------------------------- | ------------------ | ----------------------- | ------------- | ----------------- | ---------- |
| `/digital-trust/icp-brasil-explained` | O que é ICP-Brasil | Profissionais curiosos  | Service + FAQ | Baixo — educativo | P2         |
| PT mirror of e-cpf/e-cnpj pages       | Busca PT-BR        | Brasileiros no exterior | Service + FAQ | Baixo             | P2         |

### Partner Programme (future)

| URL sugerida                                 | Intenção                  | Público             | Schema        | Risco                  | Prioridade |
| -------------------------------------------- | ------------------------- | ------------------- | ------------- | ---------------------- | ---------- |
| `/partner-programme/secure-platform-partner` | Path dedicado plataformas | Consultores digital | Service + FAQ | Médio — escopo projeto | P2         |
| `/partner-programme/how-qualification-works` | Processo de qualificação  | Candidatos          | Service + FAQ | Baixo                  | P2         |

### Secure Platforms (future)

| URL sugerida                                | Intenção            | Público      | Schema        | Risco | Prioridade |
| ------------------------------------------- | ------------------- | ------------ | ------------- | ----- | ---------- |
| `/secure-platforms/secure-onboarding-flows` | Onboarding dedicado | Empresas B2B | Service + FAQ | Baixo | P3         |

**Hub `/secure-platforms` — live** (EN + PT, answer-first, FAQ, Service `@id` estável).

---

## Explicitly rejected (doorway / thin / spam risk)

- `/digital-trust/london`, `/manchester`, `/birmingham` — sem conteúdo local real
- `/digital-trust/portugal`, `/spain` — sem atendimento diferenciado documentado
- Variações programáticas por cidade ou país
- Páginas Article/TechArticle sem artigo real revisado

---

## Template for new high-intent page (before build)

1. **Search intent** — uma frase
2. **Audience** — quem busca
3. **Answer-first block** — what / who / helps / not
4. **Unique body** — mín. 300 palavras úteis, não duplicar página pai
5. **Visible FAQ** — 3–6 perguntas (JSON-LD só se visível)
6. **Internal links** — hub + contact + apply
7. **CTA** — um primário
8. **Schema** — WebPage + Service (+ FAQPage se FAQ visível)
9. **Regulatory review** — disclaimers financeiros/regulatórios
10. **Sitemap** — adicionar a `SITEMAP_PATHS`

---

## PT localisation

High-intent pages are EN-only initially to avoid duplicate thin content. When translating:

- Unique `pageHead` with `locale: "pt"`
- FAQ text must match visible PT copy exactly
- Do not auto-translate compliance disclaimers without human review
