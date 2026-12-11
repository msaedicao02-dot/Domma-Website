# Site DOMMA — documentação completa

Página de coleção da marca **DOMMA** (glosses labiais e perfumes), com a estrutura de seções e a estética de uma página editorial de alta perfumaria (referência: página Sublimage Les Extraits da Chanel). Visual: sistema de design **Noir & Or** (preto, dourado e marfim).

HTML, CSS e JavaScript puros: **sem dependências e sem etapa de build**.

> **Regra de ouro:** antes e depois de qualquer alteração, rode
> `npm run verificar` (ou `node tools/verificar-site.mjs`) e só publique se aparecer **"Tudo certo"**.
> Depois de cada alteração aprovada, faça um **commit** no Git (veja "Histórico e como voltar atrás").

---

## 1. Estrutura de pastas

```
domma-site/
├── public/                     ← SÓ ESTA PASTA VAI PARA O AR
│   ├── index.html              ← a página inteira (todas as seções)
│   ├── 404.html                ← página "não encontrada" (o Netlify usa sozinho)
│   ├── favicon.svg             ← ícone da aba
│   ├── apple-touch-icon.png    ← ícone ao salvar no celular
│   ├── robots.txt              ← instruções para o Google
│   ├── sitemap.xml             ← mapa do site para o Google
│   ├── _headers                ← cache e segurança no Netlify
│   ├── .htaccess               ← cache, segurança e página 404 na HostGator (Apache/cPanel)
│   └── assets/
│       ├── css/
│       │   ├── tokens.css      ← cores, fontes, tamanhos, espaços (NÃO escreva valores soltos fora daqui)
│       │   └── site.css        ← estilo de cada seção/componente
│       ├── fonts/            ← Dafora (títulos e logo): .woff e .ttf
│       ├── js/
│       │   └── site.js         ← vídeos, parallax, janelas, carrossel, sacola, produtos, glitter, menu, newsletter
│       ├── img/                ← fotos (1600 px no lado maior) + og-domma-glammor.jpg (prévia ao compartilhar)
│       └── video/              ← vídeos comprimidos para web
├── templates/
│   └── design_system.html      ← vitrine do design system (lê ../public/assets/css/tokens.css)
├── docs/
│   └── DESIGN.md               ← regras do sistema de design Noir & Or
├── tools/
│   └── verificar-site.mjs      ← verificação automática antes de publicar
├── extras/
│   └── fotos-sem-uso/          ← fotos que saíram do site (não vão para o ar)
├── .agents/rules/              ← regras que o Antigravity segue automaticamente
├── .github/workflows/          ← publicação automática na HostGator (FTP)
├── netlify.toml                ← deploy pelo Git: publica a pasta public/
├── package.json                ← atalhos: npm run verificar / dev / pacote
├── .editorconfig  .gitignore
└── README.md                   ← este arquivo
```

**Para ver no computador:** `npm run dev` (servidor local da pasta `public/`) ou dois cliques em `public/index.html`. Pelo servidor local tudo funciona como no ar; abrindo o arquivo direto, só a newsletter avisa que precisa estar publicada.

---

## 2. Como publicar (deploy)

### Opção A — Arrastar e soltar (mais simples)
1. Rode `npm run verificar` e confira "Tudo certo".
2. Abra o painel do site no Netlify (ou **app.netlify.com/drop** na primeira vez).
3. Arraste a **pasta `public/`** (ou o `domma-site-publicar.zip`, que é a mesma coisa compactada). Não arraste a pasta do projeto inteiro.

### Opção B — Pelo Git (automático)
Conecte o repositório no Netlify. O `netlify.toml` já diz para publicar `public/` e roda o verificador antes: se houver erro, o deploy é cancelado e o site no ar continua o anterior.

### Opção C — HostGator (ou outra hospedagem com cPanel)
1. No cPanel, abra o **Gerenciador de Arquivos** e entre na pasta **`universodomma.com.br`** (domínio adicional; não é a `public_html`).
2. Envie o **`domma-site-publicar.zip`** (conteúdo da pasta `public/`), clique nele e escolha **Extrair**. O `index.html` precisa ficar direto dentro dessa pasta, não numa subpasta. Depois apague o .zip.
3. **Não envie o `.htaccess` do projeto** se a pasta já tiver um (veja o item 4): o do servidor tem regras próprias. Num servidor novo, sem `.htaccess`, envie o do projeto (ative "Mostrar arquivos ocultos" para ver).
4. **Feito:** o site está no ar em **https://universodomma.com.br** (HostGator, com cadeado/SSL). Na conta da HostGator ele é um **domínio adicional**: os arquivos ficam na pasta **`/home2/mounja45/universodomma.com.br`**, e **não** em `public_html` (essa é do mounjablack.com). A pasta também tem arquivos de um WordPress antigo; o site da DOMMA abre pelo `index.html`.
   - **`.htaccess` do servidor:** é diferente do `public/.htaccess` deste projeto (tem regras do WordPress e da HostGator). No topo dele foram acrescentados o bloco "Páginas DOMMA sempre atualizadas" (o HTML vai com `Cache-Control: no-cache`, senão o navegador guardava a página por 2 horas e a cliente não via as mudanças; cópia anterior em `.htaccess.bak-v60`) e o bloco "Endereço único DOMMA", que manda `http://` e `www.` para `https://universodomma.com.br`. **Não substitua o `.htaccess` do servidor pelo do projeto**; a publicação automática não envia o `.htaccess`. Cópia do original: `.htaccess.bak-20261210`.
5. **Feito:** as tags `og:url`, `og:image`, `og:image:secure_url`, `twitter:image` e o `canonical` do `index.html` já usam `https://universodomma.com.br`. O `robots.txt` aponta para o `sitemap.xml`.
- **Publicação automática (GitHub → HostGator):** o arquivo `.github/workflows/publicar-hostgator.yml` envia por FTP, sozinho, os arquivos da pasta `public/` que mudaram para a pasta `universodomma.com.br` do servidor a cada alteração no GitHub (antes, roda o verificador; se der erro, não publica). Para ligar, cadastre no GitHub, em *Settings → Secrets and variables → Actions → New repository secret*: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` (dados de FTP do cPanel) e, se a conta FTP já abrir dentro da pasta do domínio, `FTP_DIR` = `./`. O `.htaccess` não é enviado (o do servidor é diferente, veja acima). Para acompanhar ou publicar na mão: aba **Actions** → *Publicar na HostGator* → *Run workflow*. Se der erro de conexão, troque `protocol: ftps` por `protocol: ftp` no arquivo.
- **Versão do CSS e do JS:** no `index.html`, o `site.css` e o `site.js` são chamados com `?v=68`. Sempre que mudar um deles, aumente esse número (69, 70…) nos dois lugares: assim quem já visitou o site recebe o arquivo novo na hora (o servidor guarda CSS e JS no navegador por até 1 mês).
- Sem a automação, a cada alteração envie de novo os arquivos que mudaram (ou o .zip inteiro) para a pasta `universodomma.com.br` (sem trocar o `.htaccess` do servidor).
- O Vercel Analytics só funciona na Vercel; na HostGator, use o Microsoft Clarity (`LOJA.clarityId`).
- Só desligue a Vercel depois que o site estiver abrindo certinho pelo domínio na HostGator.

### Na primeira publicação
- **Newsletter:** em *Site configuration → Forms*, clique em **Enable form detection** e publique de novo. As inscrições aparecem em *Forms → newsletter*.
- **Domínio:** o oficial é `https://universodomma.com.br` (HostGator). Se um dia mudar, troque nas tags `og:url`, `og:image`, `og:image:secure_url`, `twitter:image` e `canonical` do `index.html`, no `robots.txt`, no `sitemap.xml` e no `.htaccess`.

---

## 3. Seções da página (na ordem)

| # | Seção | Onde no HTML | O que tem |
|---|---|---|---|
| 1 | Cabeçalho | `<header class="header">` | Logo "DOMMA" no centro; menu ☰ (celular), lupa (leva aos produtos), conta, favoritos, sacola |
| — | Menu do celular | `#mnav` | Lista de seções em tela cheia, abre pelo ☰ |
| 2 | Barra da coleção | `.subnav`, primeiro item dentro de `<main>` | A coleção · Perfumes · Gloss labial · Depoimentos (só aparece quando houver depoimentos) · Comprar. Acompanha a rolagem, fica clara sobre fundo claro e some no rodapé. No celular vira lista (`#subnav-select`). **Não mova o menu para dentro de uma seção** |
| 3 | Vídeo do topo | `#hero` | 3 filmes em sequência, sem som: Celina → Glam'mor Intense → Gloss. Linhas de capítulo, pausar e som. Parallax |
| 4 | Título | `.hero__copy` | "Beleza que revela sua presença" + texto + "Comprar agora" e "Conheça os perfumes" + aviso do presente |
| 5 | Conheça | `.triptych` | 3 cards, um por produto (Glam'mor Intense, Celina, Três tons de gloss), com capa que cresce ao passar o mouse e abre uma janela no centro com a apresentação completa, preço e Comprar: `#d-glammor`, `#d-celina`, `#d-tons` |
| 6 | Manifesto (dobra clara) | `.fold-light` > `.manifesto` | Parágrafo centralizado em fundo marfim, digitado com a rolagem |
| 8 | Perfumes | `#perfumes` | Glam'mor Intense (com vídeo de fundo desfocado), Celina e Body Splash Glam'mor Intense (foto do frasco entre peônias, `bodysplash-flores.jpg`; a lente mostra o frasco no fundo claro), cada um com preço e Adicionar à sacola; frase |
| 9 | Glosses (dobra clara) | `#gloss` | Fundo marfim. **Carrossel infinito** com os 3 glosses (Berry, Chocolate, Prisma): os cartões andam sozinhos em loop, param com o mouse em cima, podem ser arrastados ou deslizados, setas passam um a um; cada cartão tem foto (troca para a foto da modelo ao passar o mouse), descrição, preço, Adicionar à sacola e Filme; frase no fim |
| 10b | Depoimentos | `#depoimentos` | Cartões com estrelas, texto, nome e produto, vindos de `LOJA.depoimentos`. Enquanto a lista estiver vazia, mostra um convite "Enviar meu depoimento" (WhatsApp ou Instagram) |
| 11 | Todos os produtos | `#produtos` | Grade em fundo marfim, gerada pelo `site.js`, com preço e botão Comprar (foto troca ao passar o mouse) |
| 12 | Presente | `#presente` | "Você chegou ao fim": 10% off na primeira compra, botão **Quero meu desconto** abre o WhatsApp da DOMMA com a mensagem pronta (anunciado no topo da página) |
| 12b | Contato | `#contato` | WhatsApp, Seja afiliada, Novidades (newsletter ou Instagram) |
| 13 | Faixa final | `.breadcrumb` (último item do `<main>`) | "DOMMA • Beleza e perfumaria": no fim é a única coisa visível acima do rodapé |
| 14 | Rodapé | `<footer>` | Ocupa a tela menos a faixa; revelado como cortina |
| — | Quantidade | `#kit` | Janela aberta por qualquer "Adicionar à sacola": foto, botões + e − (1, 3, 5 ou 12 unidades) com economia, total e Adicionar à sacola |
| — | Sacola | `#bag` | Painel lateral: uma linha por produto com a quantidade (+ e −), subtotal, economia, total e **Finalizar compra** (pagamento HEST; com 2+ produtos, um botão Pagar para cada) |
| — | Barra de compra | `#buybar` | Só no celular: "DOMMA a partir de R$…" + Comprar, fixa embaixo depois do vídeo do topo; some na grade, no contato e no fim |
| — | Player | `#player` | Janela que abre os filmes dos produtos |

---

## 4. Como fazer as alterações mais comuns

Todos os caminhos abaixo são dentro de `public/`.

### Textos
Edite direto no `index.html`. Títulos grandes ficam em caixa alta automaticamente (não digite em maiúsculas).

### Loja: preços, quantidades, links de pagamento (tudo num lugar só)
No topo do `assets/js/site.js`, no bloco **`LOJA`**:
```js
produtos: {
  celina: { nome: "Celina", preco: "R$ 139,90", link: "https://pay.hest.com.br/…", destaque: 3,
    kits: [{ un: 3, preco: "R$ 299,90", link: "https://pay.hest.com.br/…" }, { un: 5, … }, { un: 12, … }] },
  ...
},
whatsapp: "",        // só números: "5511999999999"
afiliada: "",        // link para quem quer ser afiliada
newsletterUrl: "",   // endereço do serviço de e-mail (ex.: Formspree)
depoimentos: [],     // depoimentos reais de clientes (veja abaixo)
clarityId: "",       // Microsoft Clarity (mapa de rolagem)
```
- `preco` e `link` = preço e página de pagamento **HEST** de **1 unidade**. `kits` = as outras quantidades (3, 5 e 12), cada uma com o preço total e a página de pagamento dela. `destaque` = quantidade que já vem marcada. A economia (R$ e %) e o preço de cada unidade são calculados sozinhos.
- **Links:** vêm do relatório de produtos da HEST (`relatorio_products_DOMMA.csv`), vendedor **VELMORA**, versão "Produto Viral" (no relatório: "Promocional"), que é a que tem os preços do site. Os links de combos (KIT com produtos misturados) não são usados.
- **Preços (conferidos nas páginas da HEST em 10/12/2026):**

  | Produto | 1 un. | 3 un. | 5 un. | 12 un. |
  |---|---|---|---|---|
  | Glam'mor Intense | R$ 149,90 | R$ 309,90 | R$ 449,90 | R$ 1.009,90 |
  | Celina | R$ 139,90 | R$ 299,90 | R$ 449,90 | R$ 997,90 |
  | Body Splash Glam'mor Intense | R$ 89,90 | R$ 239,70 | R$ 349,90 | R$ 457,00 |
  | Cada Gloss Labial (01, 02, 03) | R$ 129,90 | R$ 259,90 | R$ 397,90 | R$ 859,90 |

  **Se mudar um preço na HEST, mude também aqui**, senão o site mostra um valor e o pagamento cobra outro.
- **Janela de quantidade (`#kit`):** todo botão **Adicionar à sacola** abre essa janela, com a foto do produto e os botões **+ e −** da quantidade (começa em 1 e anda por 1 → 3 → 5 → 12, as quantidades que têm pagamento na HEST), o preço, o preço de cada unidade, "Economize R$ X · −Y%", o total e o botão Adicionar à sacola com o valor. O selo redondo na foto mostra a economia da quantidade escolhida.
- **Sacola (`#bag`):** uma linha por produto, com a quantidade escolhida, botões **+ e −** e Remover. O + e o − passam pelas quantidades que têm página de pagamento na HEST (1 → 3 → 5 → 12), porque não existe link para 2, 4 etc. Mostra subtotal, economia na quantidade e total. O número no ícone da sacola conta unidades. A sacola fica salva no navegador da cliente. No celular, com produtos na sacola, a barra de baixo vira "Sacola · N itens · total" + **Ver sacola**.
- **Finalizar compra:** com **1 produto** na sacola, o botão abre a página de pagamento HEST daquele produto e daquela quantidade (nova aba). Com **2 ou mais produtos**, a HEST não junta tudo num pagamento só, então a sacola mostra um botão **"Pagar [produto] · [quantidade]"** para cada um.
- **Leve em kit (sacola):** os kits ficam no próprio `LOJA.produtos`, com `kit: true` (ex.: `kitgloss`). Eles aparecem num bloco "Leve em kit" dentro da sacola (com produtos ou vazia), com foto, o que vem no kit e "a partir de". "Escolher kit" abre a mesma janela de quantidade, com + e − em kits (1, 2, 3 e 4 kits = 3, 6, 9 e 12 glosses), economia calculada sobre os itens avulsos (`cheio`) e Adicionar à sacola. Assim a cliente escolhe entre comprar individual ou em kit. Cada quantidade de kit tem o seu link de pagamento na HEST.
  - **Kit 3 cores de gloss** (`kitgloss`, ativo): 1 kit R$ 259,90 · 2 kits R$ 477,50 · 3 kits R$ 677,90 · 4 kits R$ 859,90. Foto: `loja-kit-gloss.jpg`.
  - **Kit DOMMA perfumes** (`kitperfumes`: Celina + Glam'mor + Body Splash), ligado desde a v65: 1 kit R$ 449,90 · 2 kits R$ 797,00. Atenção: na HEST ele custa mais que os três avulsos (R$ 379,70), por isso a janela mostra "Tudo num pagamento só" em vez de economia. Para esconder, ponha `ativo: false`. Foto: `loja-kit-perfumes.jpg`.
  - **Kit de cada produto:** a lista também mostra "Kit Glam'mor Intense", "Kit Celina", "Kit Body Splash" e um para cada gloss (3, 5 ou 12 unidades, "a partir de" o preço de 3). "Escolher kit" abre a janela já em 3 unidades. O card some quando o produto já está na sacola com 3 ou mais.
- **Kits de glosses misturados (`LOJA.combos`):** quando a sacola tem o Vermelho (Berry), o Chocolate e o Magic Blue (Prisma) na **mesma quantidade**, os três viram um pagamento só no link de kit da HEST: 1 de cada = R$ 259,90 e 3 de cada = R$ 677,90 (também estão cadastrados 2 e 4 de cada, R$ 477,50 e R$ 859,90). A sacola avisa com uma faixa dourada. **Não foram usados** os links de 2 unidades (Glam'mor R$ 399,90, Celina R$ 349,90, Body Splash R$ 199,90) nem o kit dos 3 perfumes (R$ 449,90 / R$ 797,00), porque cobram mais que comprar separado. Também não existem links para 4, 6 a 11 unidades.
- **Desconto de 10% na primeira compra (`LOJA.desconto`):** a seção Presente (`#presente`) manda a cliente para o WhatsApp `5511955837141` com a mensagem "Olá! Quero meu desconto de 10% na primeira compra DOMMA.". O desconto é dado no atendimento (não é cupom da HEST). Para mudar o número, o título ou a mensagem, edite `LOJA.desconto`.
- O preço aparece sozinho no bloco do produto, na grade e na barra do celular ("a partir de" = o menor preço de 1 unidade).
- Nos blocos de produto, cada botão tem `data-add="glammor"` (ou `celina`, `berry`, `chocolate`, `prisma`) e o preço fica em `<p class="diptych__price" data-price="...">`. Produto novo: acrescente no `LOJA.produtos` e na lista `products` logo abaixo (com a mesma `key`).

### Dados de produto para o Google
O `site.js` monta sozinho, a partir do `LOJA` e da lista `products`, os dados que o Google usa para mostrar os produtos na busca (schema.org: nome, foto, marca). **Preço e disponibilidade só vão para o Google quando `LOJA.precosReais` estiver `true`** (ligado desde a v54, com os preços reais). Se algum preço voltar a ser provisório, troque para `false`.

### Depoimentos de clientes
Ficam em `LOJA.depoimentos`, no topo do `site.js`. **Use só depoimentos reais, com autorização da cliente** (inventar depoimento é propaganda enganosa). Enquanto a lista estiver vazia, a seção mostra um convite para a cliente enviar o depoimento dela (abre o WhatsApp do `LOJA`, ou o Instagram); assim que houver o primeiro depoimento, o convite some e entram os cartões. Cada depoimento:
```js
{ texto: "Amei o Celina, fixa o dia todo.", nome: "Ana P.", cidade: "São Paulo, SP", produto: "Celina", nota: 5 },
```
Para comentário do Instagram: `{ texto: "…", usuario: "perfil", origem: "Instagram" }` (aparece "@perfil · comentário no Instagram"). `foto` (imagem quadrada em `assets/img/`, ex.: `depo-perfil.jpg`, aparece redonda ao lado do nome), `link` (perfil da cliente: a foto e o @ viram link e abrem em nova aba), `nota` (1 a 5 estrelas) e `produto` são opcionais: só preencha se a cliente informou; sem nota, o cartão não mostra estrelas. No computador aparecem até 3 por linha; no celular deslizam para o lado. Dica: use o primeiro nome + inicial do sobrenome.

### Produtos da grade (descrição e fotos)
Na lista `products`, logo abaixo do `LOJA`:
```js
{ key: "celina", desc: "Eau de Parfum · 75 ml", img: "assets/img/loja-celina.jpg", pos: "50% 50%", hover: "assets/img/celina-modelo-1.jpg", hpos: "50% 28%" }
```
`key` = produto no `LOJA` (de onde vêm nome, preço e link). `img` = foto principal. `hover` = foto que aparece ao passar o mouse (opcional). `pos` / `hpos` = parte da foto que aparece no quadrado (horizontal vertical).

### Outros links (conta, favoritos, rodapé, TikTok)
Procure por `href="#"` no `index.html` e troque pelo link real. Enquanto estiverem com `#`, clicar neles não faz nada (não pula para o topo). O verificador mostra quantos ainda faltam.

### Trocar uma foto
Substitua o arquivo em `assets/img/` **mantendo o mesmo nome**. Tamanho recomendado: 1600 px no lado maior, JPG qualidade ~80. Para ajustar o enquadramento, mude o `style="object-position:50% 40%"` da imagem.
Com o cache de 7 dias (`_headers`), quem já visitou pode ver a foto antiga por alguns dias. Para trocar na hora, use um nome novo (ex.: `celina-v2.jpg`) e atualize as referências.

### Trocar ou adicionar vídeos
1. Comprima antes (os originais têm centenas de MB), rodando dentro de `public/`:
   ```bash
   # vídeo grande (topo / filmes dos produtos):
   ffmpeg -i ORIGINAL.mp4 -vf "scale=1920:-2,fps=30" -c:v libx264 -preset veryfast -crf 26 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart assets/video/NOME.mp4
   # miniatura (6 s, sem som):
   ffmpeg -ss 3 -t 6 -i assets/video/NOME.mp4 -an -vf "scale=320:-2" -r 24 -c:v libx264 -preset veryfast -crf 28 -pix_fmt yuv420p -movflags +faststart assets/video/prev-NOME.mp4
   # capa (poster):
   ffmpeg -ss 2 -i assets/video/NOME.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 4 assets/img/poster-NOME.jpg
   ```
2. **Vídeos do topo:** lista `clips` em `assets/js/site.js` + um botão `.chapter` por vídeo no `index.html` (com `data-i` 0, 1, 2… na mesma ordem). Se mudar a quantidade, ajuste `repeat(3,...)` de `.chapters` no `site.css`.
3. **Miniaturas com luz dourada:** cada `.vthumb` tem `data-film` (filme completo que abre no player) e um `<video src="assets/video/prev-....mp4">` (trecho curto).

| Arquivo | Uso |
|---|---|
| `assets/video/gloss.mp4`, `celina.mp4`, `intense.mp4` | Filmes dos produtos (player) e vídeo do topo no computador |
| `assets/video/*-m.mp4` | Vídeo do topo no celular (720p, mais leve) |
| `assets/video/prev-*.mp4` | Trechos das miniaturas com luz dourada |
| `assets/video/glammor-fundo.mp4` | Fundo desfocado do bloco do Glam'mor Intense (já desfocado no arquivo, vai e volta para emendar sem corte) |
| `assets/img/poster-*.jpg` | Capas dos vídeos antes de carregar |
| `assets/img/og-domma-glammor.jpg` | Imagem que aparece ao compartilhar o link no WhatsApp, Instagram etc. (1200×630: logo + frase à esquerda, Glam'mor Intense à direita). No `<head>` ela está com o endereço completo (`https://universodomma.com.br/...`), que é obrigatório para o WhatsApp. **Para trocar, use um nome de arquivo novo**, senão os apps continuam mostrando a antiga (eles guardam a imagem pelo nome). |

### Capas e janelas do "Conheça"
Três cards, um por produto: **Glam'mor Intense** (`#d-glammor`), **Celina** (`#d-celina`) e **Três tons de gloss** (`#d-tons`).
Capas: em cada `.triptych__item`, troque a `<img>` dentro de `.triptych__media` (o escurecimento é automático).
Janelas: são os `<dialog class="drawer" id="d-...">` logo depois. Cada uma tem `.drawer__media` (foto) e `.drawer__text` com a apresentação do produto (o que é, como é o frasco/embalagem, para que momento e como usar), o preço (`<p class="drawer__price" data-price="...">`) e os botões (`data-add` = Adicionar à sacola; `.drawer__go` fecha a janela e leva à seção do `href`). Os textos foram escritos só com o que se vê nos produtos e nas embalagens: **não há notas olfativas nem promessas de duração inventadas**. Quando tiver as notas olfativas oficiais, acrescente um parágrafo em cada perfume. Texto longo rola dentro da janela.

### Design system (templates/design_system.html)
Vitrine com cores, tipografia, botões e componentes. Lê `../public/assets/css/tokens.css`, então mudar uma cor no `tokens.css` muda o site e a vitrine juntos. Se mover a página de pasta, ajuste o `href` do `<link>` no topo e rode o verificador.

### Newsletter
O formulário envia para `LOJA.newsletterUrl` (ex.: um formulário do Formspree, que manda as inscrições para o seu e-mail). **Na Vercel o Netlify Forms não funciona**, então, enquanto o endereço estiver vazio, o formulário some e no lugar aparece "Novidades: Seguir @dommaoficiall" (`#news-alt`). Publicado no Netlify, sem endereço, ele volta a usar o Netlify Forms. Há um campo escondido anti-spam (`empresa`).

### Medir até onde as clientes rolam
- **Vercel Web Analytics:** no painel da Vercel, abra o projeto → *Analytics* → *Enable*. O site já carrega o script sozinho (`LOJA.vercelAnalytics`). Mostra visitas, páginas e de onde vieram.
- **Microsoft Clarity (grátis):** crie um projeto em clarity.microsoft.com com o endereço do site, copie o *Project ID* e cole em `LOJA.clarityId`. Mostra o mapa de rolagem (até onde cada pessoa desceu), cliques e gravações das visitas.

---

## 5. O que o JavaScript precisa (NÃO renomear nem apagar)

**IDs:** `hero`, `hero-pause`, `hero-sound`, `player`, `grid`, `newsletter`, `form-note`, `subnav-select`, `colecao`, `presente`, `gloss`, `perfumes`, `depoimentos`, `reviews-list`, `campanha`, `produtos`, `contato`, `d-glammor`, `d-celina`, `d-tons`, `mnav`, `conteudo`, `news-alt`, `gloss-loop`, `gloss-track`, `buybar`, `buybar-txt`, `buybar-btn`, `bag`, `bag-list`, `bag-empty`, `bag-foot`, `bag-subtotal`, `bag-total`, `bag-checkout`, `bag-note`, `bag-pay`, `bag-kits`, `bag-kitsave-row`, `bag-kitsave`, `kit`, `kit-img`, `kit-badge`, `kit-badge-pct`, `kit-t`, `kit-desc`, `kit-options`, `kit-total`, `kit-save`, `kit-buy`, `kit-buy-price`.

**Classes e atributos:** `.chapter` + `data-i`, `data-drawer`, `data-close`, `data-mnav-open`, `.vthumb` (+ `.vthumb__fill`, `.vthumb__glow`), `data-film`, `video.autoloop`,  `.subnav`, `.subnav__item`, `.glitter`, `.reveal`, `.hero__media video`, `.diptych__media img`, `.triptych__media img`, `.wide video` (parallax); `data-add`, `data-bag-open`, `data-bag-close`, `data-kit-close`, `data-kstep`, `data-step`, `data-remove`, `data-price`, `data-from`, `data-whats`, `data-afiliada` (preenchidos pelo `LOJA`).

O verificador confere tudo isso automaticamente, além de todos os links internos `#secao`.

---

## 6. Efeitos (como funcionam)

- **Logo:** o logo oficial é o arquivo `assets/img/domma-logo.svg` (vetor, nítido em qualquer tamanho, dourado `#cdb181` dentro do arquivo), usado no cabeçalho, no rodapé e no `404.html`. Tamanho: `.wordmark .logo` (30 px de altura; 19 px no celular) e `.footer__brand .logo` no fim do `site.css`. O PNG original enviado pela marca fica em `extras/logo/`.
- **Fontes:** títulos grandes e menu do celular usam **Dafora** (`--font-display`, arquivos em `assets/fonts/`, declarada no `tokens.css`); o resto (parágrafos, rótulos, botões, menus, preços) usa **DM Sans** (`--font-sans`, carregada do Google Fonts pelo `<link>` no `<head>` do `index.html`, do `404.html` e do design system). Para trocar a fonte dos títulos, mude `--font-display` no `tokens.css`.
- **Blur nas fotos:** no computador, as capas do "Conheça" ficam desfocadas (as fotos dos blocos de produto ficam sempre nítidas, desde a v33) e ficam nítidas ao passar o mouse (0,6 s). No celular e em aparelhos sem mouse ficam sempre nítidas. A grade de produtos e os vídeos não têm blur. Intensidade: `--photo-blur` (6 px) no fim do `site.css`.
- **Vídeo do topo que "fecha" ao rolar:** conforme a página desce, a moldura do vídeo do topo se recolhe (a borda de baixo sobe e as laterais entram, com `clip-path`), como uma cortina fechando, e o texto "Beleza que revela sua presença" sobe para o espaço liberado. Acompanha a rolagem nos dois sentidos. No computador, o vídeo também desliza levemente ao contrário do mouse. Ajustes no `site.js`: `HERO_CLOSE` (quanto fecha de cada lado, em %) e `HERO_MOUSE` (deslize com o mouse, em px).
- **Altura do vídeo do topo:** no computador, no máximo a altura da tela menos o cabeçalho e o menu da coleção (`max-height` em `.hero__media`, mínimo 340 px), para a faixa com os nomes dos vídeos e os botões de pausa e som aparecer inteira na abertura.
- **Vídeo do topo:** dois `<video>` sobrepostos que se alternam com fade; começa sem som (os navegadores bloqueiam som automático); pausa quando sai da tela.
- **Parallax:** a mídia anda mais devagar que a página dentro da moldura (`.px`, amplitude 6% da altura, escala 1,14).
- **Dobras claras:** para a página não ficar cansativa, algumas seções têm fundo marfim (`class="theme-ivory"`): o manifesto (`.fold-light`), os glosses e a grade de produtos; o contato é branco. O ritmo fica escuro → claro → escuro. O menu de cima fica claro sozinho sobre elas. Para deixar outra seção clara, acrescente `theme-ivory` nela (e um fundo `background:var(--bg)`).
- **Carrossel infinito dos glosses:** os cartões (`.gcard` dentro de `#gloss-track`) são copiados pelo `site.js` e andam para a esquerda sem fim (`LOOP_SPEED`, 32 px/s). Com o mouse em cima, desacelera até parar; dá para arrastar com o mouse ou deslizar com o dedo (com inércia); as setas (`data-loop`) passam um cartão. Depois de arrastar, o clique não adiciona à sacola sem querer. Fora da tela, para (economiza bateria). Com "reduzir movimento", não anda sozinho.
- **Fluidez:** o parallax das fotos e o recolhimento do vídeo do topo não pulam junto com a rodinha do mouse: eles "perseguem" a posição certa com suavidade (`PX_SMOOTH` e `HERO_SMOOTH` no `site.js`; menor = mais macio).
- **Lente nas fotos dos produtos:** no computador, ao passar o mouse na foto de um bloco de produto, um círculo segue o cursor com um leve atraso e mostra dentro dele **outra foto do mesmo produto** (ex.: na foto da modelo com o Glam'mor, a lente mostra o frasco de perto). A outra foto é o `data-lens` do `.diptych__media` no `index.html` (`data-lens-pos` ajusta o enquadramento). Tamanho do círculo: `LENS_R` (95 px); suavidade do atraso: `LENS_EASE` no `site.js`. No celular não aparece.
- **Imagens que surgem ao rolar:** as fotos dos blocos de produto (perfumes) e as capas do Conheça surgem de baixo para cima (como uma cortina abrindo) com um leve zoom que assenta, quando chegam na tela. Imagens que entram juntas surgem uma depois da outra. Quando a imagem sai totalmente da tela, ela se esconde e repete o efeito na volta. O vídeo do topo não tem o efeito. O `site.js` põe a classe `.img-rise` nas molduras (lista em `rises`); velocidade da cortina (1.4s) e do zoom (1.9s, de 1.18) no fim do `site.css`; atraso entre imagens: `RISE_STAGGER` (0,12 s) no `site.js`. Com "reduzir movimento", as imagens aparecem normais.
- **Títulos que sobem por trás de uma máscara:** todos os títulos grandes (`.t-display-xl` e `.t-display-l`, inclusive os das janelas do Conheça) entram subindo de baixo para cima, cortados na linha, uma linha depois da outra, quando aparecem na tela. Quando o título sai totalmente da tela, ele se esconde de novo e repete o efeito na volta. O `site.js` divide o título em palavras (`<span class="tw"><span class="tw__in">`) e guarda o texto original no `aria-label`. Velocidade: `1.2s` em `.title-mask .tw__in` no fim do `site.css`; atraso entre linhas: `LINE_DELAY` (0,14 s) no `site.js`. Para tirar o efeito de um título, troque a classe dele por outra ou remova-o da busca `.t-display-xl, .t-display-l` no `site.js`. Escreva os títulos como texto simples (pode usar `<br>`), sem `<span>` dentro.
- **Texto digitado com a rolagem:** textos com `class="write"` são digitados letra por letra conforme a página rola, com um cursor dourado piscando onde a digitação está; parou de rolar, a digitação para; rolando para cima, o texto é apagado de trás para frente. Está no manifesto e nas 2 frases grandes (as descrições dos produtos ficam legíveis na hora, desde a v33) ("Do toque do gloss..." e "Uma presença que fica na memória"). Num `<p>` simples, ponha `class="write"` no próprio `<p>`; quando o `<p>` tem glitter dentro, ponha o texto num `<span class="write">` (senão o glitter é apagado junto). Escreva só texto simples dentro (sem `<strong>`/links). Começo e fim da digitação: `WRITE_START` (0.95) e `WRITE_END` (0.42) no `site.js`, posições na altura da tela (diminuir o `WRITE_END` deixa a digitação mais lenta). Cursor: `.typer .ch.is-caret::after` no fim do `site.css`.
- **Vídeo de fundo desfocado (Glam'mor Intense):** o bloco do perfume na seção Perfumes tem `class="diptych diptych--bg"` e um `<div class="diptych__bg">` com o vídeo `glammor-fundo.mp4`. O desfoque já vem gravado no vídeo (mais leve para o celular). A força é a `opacity` (0.38) em `.diptych__bg video` no fim do `site.css`; as bordas de cima e de baixo somem no preto. Toca só quando aparece na tela. Para usar em outro produto, copie o `<div class="diptych__bg">`, acrescente `diptych--bg` no `<article>` e gere o vídeo com:
  `ffmpeg -i ORIGINAL.mp4 -an -filter_complex "[0:v]scale=960:-2,gblur=sigma=9,split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1:a=0,format=yuv420p" -r 24 -c:v libx264 -preset veryfast -crf 30 -movflags +faststart assets/video/NOME-fundo.mp4`
- **Cards do Conheça crescem ao passar o mouse:** no computador, o card em foco fica mais largo (`flex-grow:1.32`, 0,7 s) e os outros encolhem. No celular ficam empilhados. Intensidade: o `1.32` em `.triptych__item:hover` no `site.css`.
- **Glitter dourado:** partículas em `<canvas>` dentro de `<span class="glitter ...">` que cintilam e sobem devagar, com parallax (cursor e rolagem) e brilho mais forte num raio de ~120 px do cursor (`HALO` no `site.js`). Ficam ao lado do título principal e no logo do rodapé. Só animam quando visíveis. Para tirar de um lugar, apague o `<span>`; brilho: quantidade (`/ 2600`) e opacidade (`0.62`) no `site.js`.
- **Rodapé revelado (cortina):** o `<main>` tem fundo e fica por cima (`z-index:1`); o rodapé fica preso no fim da tela (`position:sticky; bottom:0`). Só vale em telas com 640 px ou mais de altura. **Toda seção nova dentro de `<main>` precisa ter cor de fundo**, senão o rodapé aparece por trás.
- **Menu claro/escuro:** escuro sobre fundo preto, claro (`.is-light`) sobre produtos, contato e faixa final; some (`.is-gone`) quando o rodapé aparece.
- **Fim da página:** o rodapé tem a altura da tela menos a faixa branca (`--crumb-h`, 56 px).
- **Luz dourada nas miniaturas:** contorno SVG (`rect` com `pathLength=1`) que se desenha conforme o trecho avança, com brilho na ponta.
- **Revelar ao rolar:** elementos `.reveal` aparecem suavemente. Só ficam escondidos se o JavaScript carregou (classe `js` no `<html>`); sem JavaScript, tudo aparece normalmente.
- **Acessibilidade:** atalho "Pular para o conteúdo" (aparece ao apertar Tab); com "reduzir movimento" ligado no aparelho, vídeos não tocam sozinhos, o parallax desliga e as miniaturas ficam com o contorno completo.

---

> **Ordem dos produtos:** perfumes vêm sempre antes dos glosses (vídeo do topo, Conheça, seções, menus, grade e rodapé). Ao adicionar um produto novo, siga essa ordem.

## 7. Informações da marca (confirmadas)

- Slogan: **Beleza que revela sua presença.** (tirado do filme narrado)
- Gloss Labial **01 Berry**, **02 Chocolate**, **03 Prisma**: 5,5 g cada (na caixa do 01 está escrito "01 Vermelho")
- **Body Splash Glam'mor Intense**: 200 ml, spray, rótulo vinho com monograma DOMMA (fotos: `loja-bodysplash.jpg` na loja, `bodysplash-flores.jpg` com peônias e `bodysplash-frasco.jpg` na lente)
- **Glam'mor Intense** (grafia com apóstrofo): Eau de Parfum, **100 ml**
- **Celina**: Eau de Parfum, **75 ml** (não 100 ml). Atenção: nas fotos `celina-modelo-1/2` o frasco diz "Desodorante Colônia 100ML"
- Textos dos produtos foram escritos só com o que aparece nas fotos. **Não há notas olfativas, benefícios nem preços inventados.**

## 8. Pendências antes de divulgar

- [x] Preços reais dos 6 produtos (no `LOJA` do `site.js`)
- [x] `LOJA.precosReais: true`: o Google já recebe os preços
- [x] **Número do WhatsApp** da DOMMA em `LOJA.whatsapp` (5511955837141: Atendimento por WhatsApp e Quero ser afiliada): é para onde vão os pedidos da sacola (sem ele, o pedido vai pelo direct do Instagram)
- [ ] Loja com checkout (pagamento e frete automáticos), quando a DOMMA tiver
- [ ] Pagamento único com vários produtos (carrinho): a HEST não junta produtos diferentes num link; precisa de uma loja com carrinho (Nuvemshop, Shopify, Yampi) se for necessário
- [ ] Endereço da newsletter (`LOJA.newsletterUrl`) e ID do Clarity (`LOJA.clarityId`)
- [ ] Notas olfativas dos perfumes, frete e formas de pagamento
- [ ] Juntar mais depoimentos (os 4 do Instagram já foram autorizados) em `LOJA.depoimentos`
- [ ] Confirmar o tipo dos perfumes: as fotos oficiais do Glam'mor Intense (100 ml) e do Celina (75 ml) dizem **"Desodorante Colônia"**; o site diz Eau de Parfum
- [ ] Confirmar o nome do gloss 03: a caixa diz **"03 Magic Blue + pH"**; o site diz "03 Prisma" (e o 01 diz "Vermelho" na caixa; o site diz "Berry")
- [x] Logo oficial (`assets/img/domma-logo.svg`) no cabeçalho, no rodapé e na página 404
- [x] Instagram (@dommaoficiall) no rodapé
- [x] Links de pagamento dos 6 produtos (HEST)
- [ ] Links: WhatsApp, TikTok, "Seja afiliada", conta, favoritos e links do rodapé (o verificador mostra quantos faltam)
- [x] Domínio próprio (universodomma.com.br) e `og:image` com endereço completo
- [ ] Cadastrar o site no Google Search Console e enviar o `sitemap.xml`
- [ ] Razão social, CNPJ e endereço no rodapé
- [ ] Revisar os textos dos produtos

---

## 9. Histórico e como voltar atrás

O projeto é um repositório Git. Cada etapa tem uma versão salva (tag).

| Versão | O que entrou |
|---|---|
| v1-estrutura | Página com as mesmas seções da referência, fotos dos produtos, design system Noir & Or |
| v2-videos | Vídeos no topo (3 filmes em sequência), seção "O filme", miniaturas que abrem filmes, faixas de vídeo, fotos da campanha Glam'mor, slogan |
| v3-efeitos | Parallax ao rolar e luz dourada contornando as miniaturas de vídeo |
| v4-capas | Capas nos 3 blocos do "Conheça", foto da modelo Berry no carrossel, README, regras e verificador |
| v5-fotos | Nova foto do Celina no bloco do perfume; mão com os 3 glosses na capa "Três tons assinatura" |
| v6-janela | Janela do "Conheça" centralizada e maior |
| v7-fotos-modelos | Modelos nos blocos do Chocolate e do Prisma; grade troca para foto de campanha ao passar o mouse |
| v9-conheca-cresce | Cards do "Conheça" crescem na largura ao passar o mouse |
| v10-glitter | Glitter dourado sutil em alguns cantos do site |
| v11-glitter-interativo | Glitter com parallax e brilho mais forte perto do cursor |
| v12-bordas-suaves | Bordas das fotos suavizadas (desfeito na v16) |
| v13-menu-rodape | Menu acompanha a rolagem; rodapé revelado como cortina |
| v14-fim-pagina | Menu some no rodapé; faixa "DOMMA • Beleza e perfumaria" depois do contato |
| v15-em-cena-celina | Duas fotos novas da modelo com o Celina no "Em cena" |
| v16-sem-suavizacao | Bordas suaves removidas |
| v17-em-cena-ordem | "Em cena" começa pelo Celina; página dos glosses só com o Chocolate |
| v18-pele-tratada | Foto da aplicação do Chocolate com limpeza de pele |
| v19-celina-grade | Card do Celina: modelo segurando o perfume ao passar o mouse |
| v20-templates | Design system em `templates/design_system.html`, lendo os tokens do site |
| v21-estrutura-deploy | Projeto reorganizado para deploy (`public/`, `docs/`, `extras/`); 404, favicon, prévia de compartilhamento, cache e segurança; menu do celular; newsletter no Netlify Forms; correções |
| v22-celina-modelo | Bloco do Celina (seção Perfumes) com a foto da modelo segurando o perfume |
| v23-fonte-dafora | Fonte Dafora nos títulos, no logo e no menu do celular; corrige o rodapé que cobria a parte de baixo do cabeçalho |
| v24-instagram | Botão do Instagram no rodapé ligado a @dommaoficiall (abre em nova aba) |
| v25-blur-fotos | Fotos desfocadas que ficam nítidas ao passar o mouse (blocos de produto, capas do Conheça, Em cena) |
| v26-em-cena-paineis | Carrossel do "Em cena" trocado por 4 painéis que se expandem (efeito acordeão); celina-modelo-2 e glammor-maos foram para `extras/fotos-sem-uso/` |
| v27-glammor-fundo | Vídeo de fundo desfocado e suave no bloco do Glam'mor Intense |
| v28-titulos-mascara | Títulos grandes sobem por trás de uma máscara, linha por linha, ao aparecer na tela |
| v29-texto-escrito | Descrições, manifesto e frases se escrevem da esquerda para a direita conforme a rolagem (trocado na v30) |
| v30-texto-digitado | Descrições, manifesto e frases digitados letra por letra conforme a rolagem, com cursor piscando |
| v31-perfumes-primeiro | Perfumes antes dos glosses em todo o site: vídeo do topo, Conheça, seções, menus, grade de produtos e rodapé |
| v32-imagens-surgem | Fotos e vídeos surgem de baixo para cima com zoom suave ao rolar |
| v33-versao-comercial | Preços (fictícios) e botão Comprar em cada produto, "Comprar agora" no topo, barra de compra no celular, presente/cupom no fim, fotos de produto nítidas, descrições sem digitação, sem as faixas de vídeo, vídeos do topo leves no celular, newsletter sem erro na Vercel, Vercel Analytics e Clarity prontos |
| v34-fonte-dm-sans | Textos menores (parágrafos, rótulos, botões, menus, preços, contato e rodapé) em DM Sans no lugar da Montserrat |
| v35-em-cena-suave | Painéis do Em cena abrem mais devagar e suaves, só quando o mouse para em cima, e o último fica aberto |
| v36-depoimentos | Em cena mais fluido (foto com tamanho fixo); seção "O filme" removida (vídeo guardado em `extras/videos-sem-uso/`); seção de depoimentos alimentada pelo `LOJA` (escondida até ter depoimentos reais); "Conheça os perfumes" no topo |
| v37-conheca-produtos | Conheça com um card por produto (Glam'mor Intense, Celina, Três tons de gloss), janelas com apresentação completa, preço e Comprar; Celina entra no lugar de "Feito para colecionar" |
| v38-depoimentos-convite | Seção de depoimentos sempre visível: sem depoimentos reais, mostra o convite "Enviar meu depoimento" |
| v39-depoimentos-instagram | 4 depoimentos reais de comentários do Instagram (@julianedegusmao, @thalitascalco, @vitrinechelyshop, @taniamaiararod); estrelas só quando a cliente dá nota |
| v40-depoimentos-glammor | Depoimentos do Instagram com 5 estrelas e produto Glam'mor Intense (autorizados pelas clientes) |
| v41-depoimentos-fotos | Fotos de perfil das 4 clientes nos depoimentos (`assets/img/depo-*.jpg`) |
| v42-depoimentos-links | Foto e @ de cada cliente abrem o Instagram dela |
| v43-logo-oficial | Logo oficial da DOMMA (SVG) no cabeçalho, no rodapé e na página 404, no lugar do texto |
| v44-imagem-compartilhar | Nova imagem do link compartilhado (Glam'mor Intense + logo), com endereço completo para funcionar no WhatsApp |
| v45-sacola | Sacola de compras: Adicionar à sacola em todos os produtos, ícone com contador, painel com quantidade, cupom e total, pedido salvo no navegador e Finalizar pedido pelo WhatsApp (ou direct do Instagram) |
| v46-lente | Lente que segue o mouse nas fotos dos produtos, mostrando outra foto do produto dentro do círculo |
| v47-topo-fecha | Vídeo do topo se recolhe como cortina ao rolar (texto sobe junto) e desliza levemente com o mouse |
| v48-carrossel-dobras-claras | Glosses em carrossel infinito (arrastar, setas, pausa no mouse); manifesto e glosses em dobras claras; parallax e vídeo do topo mais fluidos; miniaturas de vídeo dos glosses guardadas em `extras/videos-sem-uso/` |
| v49-revisao | Revisão: sai a seção "Em cena" (repetia produtos e fotos); saem os ícones de conta e favoritos (não funcionavam); menos glitter e menos imagens surgindo; cartões do carrossel mais curtos no celular; dados de produto para o Google |
| v50-hostgator | Pronto para HostGator/cPanel: `.htaccess` (404, cache, compressão, segurança, tipos de arquivo); Vercel Analytics só carrega na Vercel; passo a passo da mudança no README |
| v51-publicacao-automatica | Publicação automática GitHub → HostGator por FTP (GitHub Actions), ligada quando os dados de FTP forem cadastrados |
| v52-dominio | Domínio universodomma.com.br: prévia de compartilhamento, `canonical`, `sitemap.xml`, `robots.txt`; redirecionamento de http e www para https://universodomma.com.br (no `.htaccess` do servidor); publicação automática aponta para a pasta `universodomma.com.br` e não envia o `.htaccess` |
| v53-kits | Janela "Escolha seu kit" (unidade ou kits de 3, 5 e 12) — **desfeita na v54** a pedido |
| v54-precos-body-splash | Volta a compra direta (sem kits); preços reais: Glam'mor R$ 149,90, Celina R$ 139,90, glosses R$ 129,90; novo produto **Body Splash Glam'mor Intense** 200 ml (R$ 89,90) na seção Perfumes e na grade; foto do 01 Berry com a caixa na grade; `?v=54` no CSS e JS |
| v55-fotos-loja | Grade "Conheça todos os produtos" com as fotos oficiais dos 6 produtos no fundo marfim (`loja-*.jpg`); fotos com modelo continuam ao passar o mouse; `?v=55` |
| v56-bodysplash-flores | Foto do Body Splash entre peônias no bloco da seção Perfumes e ao passar o mouse na loja |
| v57-checkout-hest | Botões **Comprar** levam direto ao pagamento de cada produto na HEST (links do relatório, 1 unidade); sacola escondida (`LOJA.sacola: false`); Google recebe o link de compra de cada produto |
| v58-quantidade-sacola | Volta a sacola: janela "Escolha a quantidade" (1, 3, 5, 12 unidades com os preços e links reais da HEST); sacola com uma linha por produto e quantidade trocável; Finalizar compra abre o pagamento HEST da quantidade escolhida (com 2+ produtos, um botão Pagar para cada); sai o campo de cupom da sacola |
| v59-glammor-cortina | Nova foto da modelo com o Glam'mor Intense (blusa prateada, cortina vermelha, `modelo-glammor-cortina.jpg`) no bloco da seção Perfumes e ao passar o mouse na loja; a foto anterior (`modelo-glammor-spray.jpg`) foi para `extras/fotos-sem-uso/` |
| v60-sacola-mais-menos | Sacola com botões + e − no lugar da lista de quantidades (andam por 1 → 3 → 5 → 12, as quantidades com pagamento na HEST) |
| v61-quantidade-mais-menos | Janela de quantidade com botões + e − no lugar dos 4 cartões (começa em 1 unidade); HTML com `Cache-Control: no-cache` no `.htaccess` do servidor |
| v62-kit-glosses | Sacola junta os 3 glosses na mesma quantidade num pagamento só (links de kit da HEST: 3 un. R$ 259,90, 9 un. R$ 677,90); links de 2 unidades e kit dos perfumes não usados (mais caros que separado) |
| v63-sem-cupom | Sai o cupom de 10% na primeira compra: seção "Presente" do fim da página, aviso no topo e `LOJA.cupom` |
| v64-leve-em-kit | Sacola com "Leve em kit": Kit 3 cores de gloss (1 a 4 kits, links de kit da HEST) ao lado dos produtos individuais; kit dos perfumes cadastrado mas desligado (mais caro que avulso) |
| v65-todos-os-kits | "Leve em kit" com todos os kits: Kit 3 cores de gloss, Kit DOMMA perfumes (ligado) e o kit de 3, 5 ou 12 unidades de cada produto |
| v66-desconto-whatsapp | Volta a seção Presente: 10% off na primeira compra pelo WhatsApp (5511955837141), com aviso no topo |
| v67-whatsapp-contato | WhatsApp 5511955837141 em `LOJA.whatsapp`: "Atendimento por WhatsApp" e "Quero ser afiliada" abrem o WhatsApp com mensagem pronta |
| v68-hero-altura | Vídeo do topo cabe na tela no computador (altura máxima = tela − cabeçalho − menu da coleção), sem cortar os nomes dos vídeos e os botões de pausa e som |

> As versões v1 a v3 foram feitas antes do Git. A v8 (vídeos nas janelas do "Conheça") foi testada e desfeita.

Comandos úteis (no terminal do Antigravity, dentro da pasta do projeto):
```bash
npm run verificar                # checar o site antes de publicar
npm run dev                      # ver o site no computador
npm run pacote                   # gerar domma-site-publicar.zip a partir de public/
git status                       # o que mudou
git add -A && git commit -m "Troca preço do Celina"   # salvar uma alteração
git log --oneline                # ver histórico
git restore public/index.html    # desfazer mudanças não salvas em um arquivo
git checkout v20-templates -- .  # voltar todos os arquivos para uma versão
```
No Antigravity também dá para pedir: *"rode o verificador e faça commit com a mensagem X"*.
