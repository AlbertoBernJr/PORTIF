# Portfólio — Documentação de Arquitetura

> Este documento descreve como o portfólio está organizado, por que cada arquivo existe e como adicionar novos projetos de forma compatível. Serve para você, para outros humanos e para IAs continuarem o projeto sem quebrar a estrutura.

---

## 1. Visão geral

O portfólio é uma **SPA (Single Page Application)**: uma única página HTML que carrega o conteúdo via JavaScript. O usuário **não navega entre arquivos** — a interface troca de tela (Sobre mim ↔ projeto) e de aba (Detalhes / Prévia / Vídeo / Imagens) dinamicamente.

As páginas dos projetos **não ficam neste repositório**. Elas vivem em outro repositório (`AlbertoBernJr/GCP-GAS`), publicado em `https://albertobernjr.github.io/GCP-GAS/`. O portfólio apenas **referencia** as URLs desses projetos — nunca copia ou importa o HTML deles.

---

## 2. Estrutura de arquivos

```text
github_pages/
├── index.html          ← estrutura HTML (sem CSS/JS inline)
├── README.md           ← este arquivo
├── css/
│   └── style.css       ← todo o estilo visual
└── js/
    ├── projects.js     ← ⭐ DADOS: adicione/edite projetos aqui
    └── app.js          ← LÓGICA: renderização (raramente mexer)
```

**Regra de ouro:** cada arquivo tem uma responsabilidade única. Se a edição que você quer fazer não se encaixa no "papel" do arquivo, provavelmente você está no arquivo errado.

---

## 3. Para que serve cada arquivo

### `index.html` — Estrutura

- **Contém:** a sidebar (brand, botão "Sobre mim", lista de projetos, links sociais), o painel de projeto (barra de título, abas, painéis vazios), e o painel "Sobre mim" completo (bio, links).
- **Editar quando:** quiser mudar textos fixos do "Sobre mim", nome, avatar, links sociais (GitHub, LinkedIn, email), ou a estrutura geral da página.
- **NÃO contém:** dados de projetos, CSS, lógica JavaScript.
- **Importante:** contém 4 painéis vazios com `id` (`detailsPanel`, `previewPanel`, `videoPanel`, `imagesPanel`). O JS preenche esses painéis em tempo real. Se você renomear ou remover algum, o `app.js` precisa ser ajustado.

### `css/style.css` — Estilo

- **Contém:** variáveis CSS (`:root`), tipografia, layout, animações, responsividade, estilo das abas, carrossel, iframe, painel "Sobre mim".
- **Editar quando:** quiser mudar cores, espaçamentos, fontes, comportamento em telas pequenas.
- **Paleta atual (verde):** as cores principais são variáveis em `:root`. Mudar uma vez propaga para o site inteiro.

| Variável | Valor | Uso |
|---|---|---|
| `--bg` | `#0a1510` | Fundo geral |
| `--bg-soft` | `#0f1d16` | Fundo de painéis |
| `--accent` | `#22c55e` | Destaque (verde) |
| `--accent-2` | `#4ade80` | Gradientes |
| `--accent-rgb` | `34, 197, 94` | Mesma cor em `R, G, B` (para `rgba()`) |
| `--text` | `#e2e8f0` | Texto principal |
| `--text-muted` | `#94a3b8` | Texto secundário |

**⚠️ Atenção:** ao trocar `--accent`, troque também `--accent-rgb` (mesmo valor em `R, G, B`). Senão os efeitos que usam `rgba(var(--accent-rgb), …)` ficam com a cor antiga.

### `js/projects.js` — Dados ⭐

- **Contém:** o catálogo `ICONS` (SVGs reutilizáveis) e o array `projects` (dados de todos os projetos).
- **Editar quando:** quiser **adicionar, remover ou editar um projeto**. É o **único arquivo** que você mexe para gerenciar conteúdo.
- **NÃO contém:** lógica de renderização. As funções que leem este array estão em `app.js`.

### `js/app.js` — Lógica

- **Contém:** funções que leem `projects.js` e constroem a interface (sidebar, abas, carrossel, iframe, player de vídeo), além do roteamento por hash (`#about`, `#id-do-projeto`).
- **Editar quando:** raramente. Só mexa se quiser mudar **o comportamento** da interface (ex: nova aba, lógica diferente do carrossel, novo tipo de mídia).
- **NÃO contém:** dados nem estilos.

---

## 4. Estrutura visual do painel

O portfólio tem **duas telas** (Sobre mim / Projeto) e, dentro da tela de projeto, **quatro abas possíveis**.

### Tela "Sobre mim" (padrão ao abrir o site)

- Botão na sidebar → ativa o painel `#aboutPanel`.
- Hero com avatar grande, nome e função.
- Bio em 3 parágrafos.
- 3 cards clicáveis: GitHub, LinkedIn, Email.

### Tela "Projeto" (ativa ao clicar num card)

Estrutura de cima para baixo:

1. **Barra de título** — nome do projeto + descrição curta (vem de `projects.js`).
2. **Barra de abas** — construída dinamicamente. Ordem fixa:
   - **Detalhes** (sempre presente)
   - **Prévia** (só se `preview: true` e `folder` preenchido)
   - **Vídeo** (só se `video` preenchido)
   - **Imagens** (só se `images` tiver ≥ 1 item)
3. **Painel da aba ativa** — só um visível por vez.
4. **Aba padrão ao abrir um projeto:** **Detalhes**.

### Conteúdo de cada aba

| Aba | O que mostra | Campo de `projects.js` |
|---|---|---|
| **Detalhes** | "Sobre o projeto" (parágrafos), lista de funcionalidades, link do GitHub. | `details`, `highlights`, `repo` |
| **Prévia** | `<iframe>` carregando a página real do projeto, com um link discreto "Abrir em nova aba" no canto. | `preview: true` + `folder` |
| **Vídeo** | Player YouTube/Vimeo embutido **ou** `<video>` para `.mp4`. | `video` |
| **Imagens** | Carrossel com slides, botões ◀ ▶, dots e contador. Navegável por teclado (← →). | `images` |

### Cards da sidebar

Cada projeto vira um `<button>` na sidebar contendo:

1. **Ícone SVG** (`iconSvg`)
2. **Nome** (`name`)
3. **Descrição curta** (`description`)
4. **Tags de tecnologia** (`tech`) — opcional

---

## 5. Como adicionar um novo projeto

### Passo 1 — Publicar o projeto no GitHub Pages

O projeto **não vai para o repositório do portfólio**. Ele vive em outro repositório (hoje, `AlbertoBernJr/GCP-GAS`) com GitHub Pages ativado.

1. No repositório `GCP-GAS`, crie uma pasta com o nome do projeto (sem espaços, idealmente):

```text
GCP-GAS/meu-novo-projeto/index.html
```

2. Se o projeto tiver imagens ou vídeos, coloque-os em subpastas:

```text
GCP-GAS/meu-novo-projeto/fotos/01.png
GCP-GAS/meu-novo-projeto/videos/demo.mp4
```

3. Commit + push.
4. Aguarde 1–2 minutos e teste:

```text
https://albertobernjr.github.io/GCP-GAS/meu-novo-projeto/
```

Se abrir, está publicado.

### Passo 2 — Registrar o projeto no portfólio

Abra `js/projects.js` e adicione um objeto no final do array `projects`:

```javascript
{
  id: 'meu-novo-projeto',                              // único, sem espaços
  name: 'Nome do Projeto',
  description: 'Descrição curta que aparece na sidebar.',
  folder: 'https://albertobernjr.github.io/GCP-GAS/meu-novo-projeto/',
  iconSvg: ICONS.cart,                                 // reutilize um ICON existente ou crie um
  tech: ['Python', 'React'],
  preview: true,
  video: 'https://www.youtube.com/watch?v=XXXX',
  details: 'Texto do "Sobre o projeto".',
  highlights: ['Item 1', 'Item 2'],
  repo: 'https://github.com/AlbertoBernJr/GCP-GAS/tree/main/meu-novo-projeto',
  images: ['fotos/01.png', 'fotos/02.png']
}
```

### Passo 3 — Commit + push

A interface atualiza automaticamente. Abra o portfólio com Ctrl+Shift+R (hard refresh para limpar cache).

---

## 6. Referência dos campos de `projects.js`

| Campo | Obrigatório | Tipo | O que faz |
|---|---|---|---|
| `id` | ✅ | `string` | Identificador único. Vira #id na URL. Não pode repetir. Sem espaços. |
| `name` | ✅ | `string` | Título do projeto. Aparece na sidebar e na barra de título. |
| `description` | ✅ | `string` | Linha curta (sidebar + barra de título). |
| `folder` | ✅ | `URL` | URL pública do projeto no Pages, com barra final. Base para resolver images e video. |
| `iconSvg` | ❌ | `string` | Use `ICONS.<nome>`. Sem ícone, o card fica só com o nome. |
| `tech` | ❌ | `string[]` | Tags de tecnologia. Sem tags, o rodapé do card fica vazio. |
| `preview` | ❌ | `boolean` | `true` ativa a aba Prévia (iframe do folder). Use `false`/omita em apps que não podem ser embutidos. |
| `video` | ❌ | `string` | URL do YouTube/Vimeo (detecta automaticamente) ou caminho `.mp4` relativo a `folder`. Vazio = sem aba Vídeo. |
| `details` | ❌ | `string \| string[]` | Texto do "Sobre o projeto". Array = vários parágrafos. Vazio = aba Detalhes mostra placeholder. |
| `highlights` | ❌ | `string[]` | Lista de funcionalidades (bullets). |
| `repo` | ❌ | `URL` | Link para o código no GitHub (botão "Ver código"). |
| `images` | ❌ | `string[]` | Caminhos relativos a `folder`. Vazio = sem aba Imagens. |

### Regras de exibição

- **Detalhes:** sempre visível.
- **Prévia:** só com `preview: true` E `folder` preenchido.
- **Vídeo:** só com `video` não vazio.
- **Imagens:** só com `images.length > 0`.

### Convenções de caminho

- `folder` → URL absoluta com barra final. Ex: `https://albertobernjr.github.io/GCP-GAS/projeto/`
- `images` e `video` (quando `.mp4`) → caminhos relativos ao `folder`. Ex: `fotos/01.png`, `videos/demo.mp4`.
- `video` (quando YouTube/Vimeo) → URL absoluta.

O código usa `new URL(path, folder)` para combinar os dois — funciona com espaços e acentos nos nomes das pastas.

---

## 7. Ícones disponíveis

Todos os ícones são SVGs em `ICONS` no topo de `projects.js`. Renderizam em qualquer SO (não dependem de fontes de emoji, que quebram no Linux).

| Nome | Aparência | Bom para |
|---|---|---|
| `ICONS.cart` | Carrinho de compras | E-commerce, marketplace |
| `ICONS.clipboard` | Prancheta com check | Formulários, checklists, registros |
| `ICONS.grid` | Grade 2×2 | Dashboards, organização, catálogos |
| `ICONS.bell` | Sino de notificação | Alertas, monitoramento |
| `ICONS.folder` | Pasta | Genérico / usado no botão "Ver código" |

### Adicionar um novo ícone

Abra `js/projects.js`, no objeto `ICONS`, e adicione uma entrada com um SVG (use Lucide ou Heroicons como fonte):

```javascript
const ICONS = {
    // ...
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="..."/></svg>'
};
```

Depois use `iconSvg: ICONS.rocket` no projeto.

---

## 8. Temas e cores

O portfólio usa verde escuro (`--accent: #22c55e`) como destaque, com fundo `#0a1510`.

As páginas dos projetos no GCP-GAS usam laranja escuro (`#ea580c`) como destaque, mas o mesmo fundo verde-escuro. Isso é proposital: quando a aba Prévia carrega o projeto no iframe, o fundo continua coerente, mas o destaque muda para diferenciar "contexto portfólio" de "contexto projeto".

**Importante:** o CSS do iframe não herda o CSS do portfólio. Cada página de projeto tem o próprio CSS. Se quiser mudar as cores de um projeto, edite o `index.html` dele no GCP-GAS.

---

## 9. Fluxo de trabalho recomendado

| Você quer… | Edita só… |
|---|---|
| Adicionar/remover/editar projeto | `js/projects.js` |
| Adicionar um ícone | `js/projects.js` (no `ICONS`) |
| Mudar texto do "Sobre mim" | `index.html` |
| Mudar cores, fontes, tamanhos | `css/style.css` |
| Mudar a lógica das abas, carrossel, etc. | `js/app.js` |
| Mudar textos/estilos de um projeto específico | `GCP-GAS/<projeto>/index.html` (outro repo) |

**Regra:** se está mexendo em mais de um arquivo para uma edição, pare e reavalie — provavelmente há uma forma mais limpa.

---

## 10. Solução de problemas

### O site abriu em branco

Abra o console (F12) e veja se há erro de rede (404) em `js/projects.js` ou `js/app.js`.

Verifique se os caminhos no `index.html` batem com a estrutura (`css/style.css`, `js/projects.js`, `js/app.js`).

### O projeto não aparece na sidebar

Verifique se o objeto foi adicionado dentro do array `projects` (não fora).

Confira se o `id` é único.

Salve o arquivo e dê Ctrl+Shift+R no navegador.

### A aba Prévia fica em branco

Abra `folder` diretamente no navegador — se a URL abre, o problema é X-Frame-Options do servidor (o GitHub Pages não envia, mas outros serviços enviam). Nesse caso, remova `preview: true`.

Se o `folder` der 404 no navegador, o Pages ainda não propagou (espere 1–2 min) ou a pasta não existe.

### Uma imagem do carrossel não aparece

O caminho é relativo a `folder`. Confira se `images: ['fotos/01.png']` corresponde a `folder + 'fotos/01.png'`.

**Atenção ao case-sensitive:** no Linux (GitHub Pages), `fotos/` ≠ `Fotos/`. Se o projeto usa `Fotos/`, escreva exatamente `Fotos/`.

Teste no navegador: `https://albertobernjr.github.io/GCP-GAS/<projeto>/fotos/01.png`. Se não abrir aí, não vai abrir no portfólio.

### O vídeo do YouTube não carrega

Use a URL de embed (`https://www.youtube.com/embed/XXXX`) ou a URL normal (`https://www.youtube.com/watch?v=XXXX`) — o código detecta e converte.

Vídeos privados não podem ser embutidos. Use vídeos "não listados" ou públicos.

### O nome "Alberto Bern Jr" está cortado no "Sobre mim"

Isso foi corrigido com `flex-shrink: 0` e `line-height: 1.3` em `.about-hero`/`.about-name`. Se voltar, verifique se alguém removeu essas regras em `css/style.css`.

### Adicionei um emoji e ele aparece como quadrado no Linux

Este projeto não usa emojis — usa ícones SVG (`ICONS`). Se quiser representar algo novo, adicione um SVG ao `ICONS` em vez de usar emoji.

---

## 11. Histórico de decisões de arquitetura

| Decisão | Por quê |
|---|---|
| SPA em vez de multi-página | Uma fonte de verdade (`projects.js`). Adicionar projeto = 1 objeto. Sem duplicação de CSS/JS entre páginas. |
| `projects.js` separado de `app.js` | Permite adicionar projetos sem tocar em lógica. Outra IA/humano pode ler só `projects.js` e entender o conteúdo. |
| `css/style.css` separado | Mudanças de tema são cirúrgicas. Um único `:root` controla o site inteiro. |
| SVG em vez de emoji | Emojis quebram em Linux sem fonte de emoji instalada. SVG é universal. |
| Iframe em vez de cópia de HTML | Projetos são publicados independentemente. Copiar HTML duplicaria código e estilos. Iframe mantém fonte única. |
| Aba "Detalhes" como padrão | Todos os projetos têm `details`; a aba Prévia pode não existir. Detalhes nunca fica vazia. |
| Ordem Detalhes → Prévia → Vídeo → Imagens | Detalhes é sempre visível; o resto é opcional e segue uma ordem previsível. |
| Cor verde no portfólio, laranja nos projetos | Complementares na roda de cores. Fundo igual em ambos para coesão visual no iframe. |
| `preview: true` como flag | Nem todo projeto pode ser embutido (ex: apps com login). A flag permite escolher caso a caso. |

---

## 12. Contexto para outra IA

Se você é uma IA lendo este documento para adaptar o projeto, aqui está o que precisa saber:

- Não invente arquivos novos sem necessidade. A estrutura é intencionalmente mínima.
- Não mova lógica de `app.js` para `projects.js` (ou vice-versa). Dados ficam em `projects.js`, comportamento em `app.js`.
- Não copie CSS do portfólio para dentro das páginas de projeto. Elas são independentes.
- A aba Prévia usa iframe — não tente injetar HTML do projeto no DOM (`fetch` + `innerHTML`). Foi uma decisão consciente: iframe isola CSS, JS e autenticação.
- Caminhos de imagem são relativos a `folder`. Sempre use `new URL(path, folder)` para combinar.
- Ícones são SVG, não emoji. Se adicionar um novo, adicione ao `ICONS` e use `iconSvg: ICONS.<nome>`.
- A paleta é controlada por variáveis CSS. Mudar `--accent` + `--accent-rgb` no `:root` propaga.
- Ordem das abas é fixa: Detalhes → Prévia → Vídeo → Imagens. Cada uma tem sua regra de exibição.
- Aba padrão ao abrir projeto: Detalhes (não Prévia). Isso evita cair em aba vazia se o projeto não tiver iframe.
- Adicionar projeto = 1 objeto em `projects.js`. Se sua solução exige editar `app.js` para adicionar um projeto, está fora do padrão — prefira generalizar em `app.js` uma vez e deixar `projects.js` declarativo.
