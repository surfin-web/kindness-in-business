# QA Checklist — Ícones, PWA e "Adicionar à Tela de Início"

Checklist complementar ao `docs/ios-add-to-home-screen-qa.md`. Use antes de cada release que mexa em favicon, manifest, meta tags ou cache.

---

## 1. Validação automática (pré-build)

- [ ] `npm run check-icons` passa sem erros (executa automaticamente no `npm run build`).
- [ ] `public/favicon.ico` tem ≥ 1KB e contém tamanhos 16/32/48/64.
- [ ] Todos os PNGs em `public/icons/` batem com as dimensões esperadas (48, 64, 128, 192, 256, 512).
- [ ] `public/site.webmanifest` é JSON válido e cada `icons[].src` existe no disco.
- [ ] `public/apple-touch-icon.png` é exatamente 180×180.

---

## 2. iPhone / iPad — Safari

- [ ] Abrir o site no Safari (não Chrome iOS — ele usa o mesmo WebKit, mas vale testar nos dois).
- [ ] Tocar **Compartilhar → Adicionar à Tela de Início**.
- [ ] Preview do ícone aparece **sem recorte** e **sem fundo branco** ao redor.
- [ ] Nome curto aparece como `Kindness Biz` (definido em `short_name`).
- [ ] Abrir o app pelo ícone na home: barra de status combina com `theme_color` (`#1a2238`).
- [ ] Splash inicial usa `background_color` (`#fdfcf8`) sem flash branco.
- [ ] Testar em **iPhone** (retina 3x) e **iPad** (retina 2x) — ícone nítido nos dois.
- [ ] Rodar com modo escuro do iOS ativo — ícone continua legível.

---

## 3. Android — Chrome

- [ ] Menu **⋮ → Adicionar à tela inicial** mostra o ícone 192×192.
- [ ] Após instalado, ícone aparece com máscara adaptativa correta (sem cortes nos cantos).
- [ ] Splash usa `background_color` + ícone 512×512.
- [ ] `display: standalone` esconde a barra de URL ao abrir pelo ícone.

---

## 4. Desktop — navegadores

- [ ] **Chrome / Edge**: aba mostra favicon nítido (32×32). Botão "Instalar" aparece na omnibox.
- [ ] **Firefox**: favicon aparece na aba e nos favoritos.
- [ ] **Safari macOS**: favicon na aba e na barra de favoritos.
- [ ] **Aba pinada**: ícone permanece legível em tamanho pequeno.
- [ ] **Dark mode do SO**: favicon mantém contraste.

---

## 5. Cache — verificações críticas

Cache é o problema #1 de "o ícone novo não aparece". Validar:

- [ ] Em DevTools → Network, recarregar com **Disable cache** marcado e confirmar status `200` para:
  - `/favicon.ico`
  - `/apple-touch-icon.png`
  - `/site.webmanifest`
  - `/icons/icon-192x192.png`, `/icons/icon-512x512.png`
- [ ] Headers de `/site.webmanifest`: `Content-Type: application/manifest+json` (ou `application/json` aceitável).
- [ ] Em iOS, se o ícone antigo persistir após mudança:
  1. Remover o app da home.
  2. Safari → Configurações → Limpar histórico e dados de sites.
  3. Reinstalar.
- [ ] Em Chrome desktop, se o favicon antigo persistir:
  1. `chrome://favicon2/?pageUrl=<url>` para inspecionar.
  2. Hard reload (Cmd/Ctrl + Shift + R).
- [ ] **Importante (PWA instalada)**: `start_url`, `id`, `scope`, `display` ficam congelados no momento da instalação. Mudanças nesses campos exigem reinstalação — não tentar corrigir só com cache-bust.

---

## 6. Validação de metadados PWA

- [ ] DevTools → **Application → Manifest**: sem warnings vermelhos.
- [ ] Os 4 ícones do manifest aparecem renderizados na aba Manifest.
- [ ] `theme_color` e `background_color` coerentes com o design.
- [ ] DevTools → **Lighthouse → PWA category**: ≥ 90.
- [ ] Lighthouse: "Provides a valid `apple-touch-icon`" ✔
- [ ] Lighthouse: "Web app manifest meets the installability requirements" ✔
- [ ] Lighthouse: "Has a `<meta name="viewport">` tag with `width` or `initial-scale`" ✔

---

## 7. Sanity check de HTML

Inspecionar `<head>` em produção e confirmar presença de:

```html
<link rel="icon" type="image/x-icon" href="/favicon.ico" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta name="theme-color" content="#1a2238" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
```

- [ ] Nenhuma tag duplicada.
- [ ] Nenhum `href` aponta para 404.

---

## 8. Quando reportar bug vs. aceitar

| Sintoma                                         | Ação                                                     |
| ----------------------------------------------- | -------------------------------------------------------- |
| Ícone borrado no iPad retina                    | Bug — regenerar `apple-touch-icon.png` em 180×180 nítido |
| Ícone com bordas brancas no iOS                 | Bug — gerar PNG sem transparência (iOS adiciona moldura) |
| Favicon antigo só no seu computador             | Não-bug — limpar cache local                             |
| Manifest mudou mas app instalado continua igual | Esperado — usuário precisa reinstalar                    |
| Ícone diferente em Safari vs Chrome desktop     | Esperado se `apple-touch-icon` ≠ `favicon-32x32`         |

---

## 9. Sign-off

- [ ] Testado em ao menos 1 iPhone físico
- [ ] Testado em ao menos 1 iPad físico (ou simulador Xcode)
- [ ] Testado em Chrome desktop, Firefox desktop, Safari macOS
- [ ] Lighthouse PWA ≥ 90 na build de produção
- [ ] `npm run check-icons` verde no CI

Responsável QA: **********\_\_********** Data: ****\_\_****
