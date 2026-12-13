## O que você precisa para adicionar um projeto

**Mínimo obrigatório:**

| **Item**                   | **O que é**                                           | **Onde entra** |
| :------------------------- | :---------------------------------------------------- | :------------- |
| **Nome**                   | Título do projeto                                     | `name`         |
| **Descrição curta**        | 1 linha (aparece na sidebar)                          | `description`  |
| **URL pública do projeto** | Página publicada com GitHub Pages (ou qualquer host) | `folder`       |

**Opcional (cada um ativa uma aba):**

| **Item**                         | **Ativa a aba**   | **Campo**       |
| :------------------------------- | :---------------- | :-------------- |
| Vídeo (YouTube, Vimeo ou `.mp4`)  | **Vídeo**         | `video`         |
| Screenshots                      | **Imagens**       | `images`        |
| Texto "Sobre o projeto"          | **Detalhes**      | `details`       |
| Lista de funcionalidades         | **Detalhes**      | `highlights`    |
| URL do GitHub                    | Link "Ver código" | `repo`          |
| Permitir iframe da página        | **Prévia**        | `preview: true` |

Se você só tiver o mínimo, o projeto já aparece na sidebar. As abas são ativadas conforme você preenche os campos.

---

## 2. Projeto em outro repositório (fora do `GCP-GAS`): problema?

**Não, nenhum problema.** O campo `folder` aceita **qualquer URL pública**. O portfólio não sabe nem se importa de onde o projeto vem.

Exemplos válidos:

```javascript
folder: 'https://albertobernjr.github.io/GCP-GAS/meu-projeto/' // subpasta do GCP-GAS

folder: 'https://albertobernjr.github.io/meu-app-react/' // outro repo com Pages

folder: 'https://meu-projeto.netlify.app/' // Netlify

folder: 'https://meu-projeto.vercel.app/' // Vercel

folder: 'https://meudominio.com.br/projeto/' // domínio próprio
```

### ⚠️ 3 cuidados ao usar outro host

1. `X-Frame-Options` — alguns serviços bloqueiam iframe. GitHub Pages, Netlify e Vercel **não** bloqueiam. Se a Prévia ficar em branco, remova `preview: true` do projeto (as outras abas continuam funcionando).

2. **Vídeos e imagens** — se a mídia estiver na mesma pasta do projeto, use caminho relativo (funciona). Se estiver em outro lugar, use **URL completa** no array:

   ```javascript
   images: [
     'https://i.imgur.com/abc123.png',
     'https://meusite.com/foto.png'
   ]
   ```

3. **Apps com login** (Google Apps Script Web App, por exemplo) — não podem ser embutidos em iframe. Use `preview: false` e não coloque o app no iframe. O usuário acessa pelo link do GitHub ou um `liveUrl` que você adicionar.

**Resumo:** o `folder` é a única "amarração". Onde o projeto mora é irrelevante para o portfólio.

---

## 3. Prompt reutilizável para novos projetos

Copie o bloco abaixo e cole em qualquer IA (ou passe para um humano) junto com as informações do projeto novo. Ele foi escrito para que o resultado se encaixe **automaticamente** na estrutura do portfólio.

Você vai criar a página de um projeto para um portfólio pessoal que segue uma estrutura fixa. O projeto será publicado no GitHub Pages e depois referenciado no portfólio (SPA em `js/projects.js`).

## O QUE PRODUZIR

1. Um arquivo `index.html` completo e autossuficiente (CSS inline no `<style>`, sem dependências externas exceto Google Fonts se necessário).
2. A estrutura de pastas com os arquivos de mídia (se houver).
3. Um objeto JavaScript no formato exato descrito ao final, para ser colado em `projects.js`.

## IDENTIDADE VISUAL (obrigatória — não invente outra)

- Fundo: #0a1510 (verde escuro)
- Painéis/cards: #0f1d16
- Cor de destaque: #ea580c (laranja escuro) — usar em títulos h1, h2, links, botões, indicadores ativos
- Texto principal: #e2e8f0
- Texto secundário: #94a3b8
- Fonte: 'Segoe UI', system-ui, -apple-system, sans-serif
- Bordas arredondadas: 12px (cards) e 30px (pills/botões)
- Layout: body com display:flex; justify-content:center; padding:40px 20px; container com max-width:900px, width:100%
- PROIBIDO usar emojis em qualquer lugar. Se precisar de ícone, use SVG inline.

## ESTRUTURA OBRIGATÓRIA DO index.html (nesta ordem)

1. `<h1>` — título do projeto
2. `<p class="subtitle">` — descrição em uma linha
3. [OPCIONAL] Vídeo — só se o projeto tiver demo em vídeo
4. [OPCIONAL] Carrossel de imagens — só se tiver screenshots
5. `<div class="description">` contendo, nesta ordem:
   a. `<h2>Sobre o projeto</h2>` + 1 a 3 `<p>` com o texto fornecido
   b. `<strong>Funcionalidades principais:</strong>` + lista (use `<br>` e ✅ OU `<ul><li>`, à sua escolha, mas seja consistente)
   c. `<div class="tech-tags">` com `<span class="tag">NomeDaTech</span>` para cada tecnologia
   d. `<div class="buttons">` com link "Ver código" para o GitHub (classe btn-code, fundo #ea580c)
6. `<footer>` com: "Projeto desenvolvido por <strong>Alberto Bernardo</strong> • <a href="https://github.com/AlbertoBernJr">GitHub</a> • <a href="https://linkedin.com/in/AlbertoBernJr">LinkedIn</a>"

## ESTRUTURA DE PASTAS

Nomeie a pasta do projeto com minúsculas e hífens (ex: identificacao-marketplace). Dentro dela:

```text
<nome-do-projeto>/
├── index.html
├── fotos/                    (só se houver imagens — 'f' minúsculo)
│   ├── 01_descricao.png
│   ├── 02_descricao.png
│   └── ...
└── videos/                   (só se houver vídeo local .mp4)
    └── demo.mp4
```

ATENÇÃO: GitHub Pages roda em Linux (case-sensitive). 'fotos/' ≠ 'Fotos/'. Use sempre minúsculas em nomes de pasta.

## VÍDEO (se houver)

Use embed do YouTube:

```html
<div class="video-wrapper">
  <iframe src="https://www.youtube.com/embed/VIDEO_ID" title="..." frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>
```

CSS do wrapper: position:relative; padding-bottom:56.25%; height:0; margin-bottom:30px; border-radius:12px; overflow:hidden.

Se for .mp4 local, use:

```html
<video controls src="videos/demo.mp4" style="width:100%;border-radius:12px;"></video>
```

## CARROSSEL (se houver imagens)

Implemente em JavaScript puro:

- Container com slides lado a lado (display:flex; transition:transform 0.5s)
- Botões ◀ ▶ (posição absoluta, fundo rgba(15,23,42,0.7), hover rgba(234,88,12,0.8))
- Indicadores (dots) na parte inferior; o ativo com background #ea580c
- Navegação por teclado (← →) opcional mas recomendada
- Lista de imagens em const images = ['fotos/01_....png', 'fotos/02_....png', ...]

## METADADOS (output obrigatório)

Após o HTML, produza um objeto JavaScript neste formato exato:

```javascript
{
    id: '<slug-sem-espacos>',
    name: '<Título do Projeto>',
    description: '<1 linha para a sidebar>',
    folder: '<URL onde será publicado — deixe "https://albertobernjr.github.io/GCP-GAS/<slug>/" como placeholder se não souber>',
    iconSvg: ICONS.<nome>,
    tech: ['Tech1', 'Tech2'],
    preview: true,
    video: '<URL do YouTube ou caminho .mp4>',
    details: '<texto do Sobre o projeto, ou array de strings para múltiplos parágrafos>',
    highlights: ['Feature 1', 'Feature 2'],
    repo: '<URL do GitHub>',
    images: ['fotos/01_....png', 'fotos/02_....png']
}
```

REGRAS do objeto:

- id: minúsculas, hífens, sem espaços, único.
- iconSvg: escolha entre ICONS.cart (e-commerce), ICONS.clipboard (formulários/registros), ICONS.grid (dashboards/catálogos), ICONS.bell (alertas/monitoramento), ICONS.folder (genérico).
- preview: true se o projeto pode ser embutido em iframe; false se exige login (ex: Google Apps Script).
- video: '' (string vazia) se não houver. Use URL de embed ou watch — o portfólio converte automaticamente.
- details: string (1 parágrafo) OU array de strings (vários parágrafos).
- highlights: [] se não houver.
- repo: '' se não houver.
- images: [] se não houver. Caminhos relativos à pasta do projeto.

## INFORMAÇÕES QUE VOU TE FORNECER

- Nome do projeto:
- Descrição de uma linha:
- Texto "Sobre o projeto" (1-3 parágrafos):
- Funcionalidades principais (lista):
- Stack de tecnologia:
- Vídeo (URL ou "não tem"):
- Screenshots (nomes dos arquivos ou "não tem"):
- URL do GitHub:
- Pode ser embutido em iframe? (sim/não):

Com base nisso, produza os 3 entregáveis (index.html, estrutura de pastas, objeto projects.js).

---

## 4. Como usar o prompt

**Ciclo completo para um projeto novo:**

1. **Crie a pasta** no `GCP-GAS` (ou em outro repo com Pages):

```text
GCP-GAS/novo-projeto/
```

2. **Cole o prompt acima** na IA (ou passe ao humano) junto com as informações do projeto. Ela vai gerar:
   - `index.html` → salve em `GCP-GAS/novo-projeto/index.html`
   - Estrutura de pastas → crie `fotos/` se houver imagens
   - Objeto `projects.js` → guarde para o passo 4

3. **Commit + push no `GCP-GAS`.** Aguarde 1–2 min. Teste:

```text
https://albertobernjr.github.io/GCP-GAS/novo-projeto/
```

4. **Abra `js/projects.js`** no portfólio, cole o objeto no final do array `projects`, ajuste `folder` para a URL real, commit + push.

5. **`Ctrl+Shift+R`** no portfólio. O projeto aparece na sidebar.

---

### Se o projeto for em outro repositório

Mesma coisa, só muda o passo 1 (criar o repo) e ativar o Pages nele. Depois o `folder` aponta para a URL do repo novo:

```javascript
folder: 'https://albertobernjr.github.io/meu-app-react/'
```

O resto é idêntico.
