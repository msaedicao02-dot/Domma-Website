{
  /* =====================================================================
     LOJA: tudo o que é comercial fica aqui (preços, links, desconto, contatos).
     Para trocar um preço ou um link, edite SÓ este bloco.
     Preços definidos pela DOMMA (10/12/2026).
     ===================================================================== */
  const LOJA = {
    // Mude para true quando os preços forem os REAIS: aí o Google passa a receber os preços
    // (dados de produto para a busca). Enquanto false, o Google recebe os produtos sem preço.
    precosReais: true,
    // preco = preço de 1 unidade; link = página de pagamento HEST de 1 unidade.
    // kits = as outras quantidades da janela "Escolha a quantidade": un = unidades, preco = preço total,
    //   link = página de pagamento HEST daquela quantidade. A economia (R$ e %) e o preço de cada unidade
    //   são calculados sozinhos a partir do preço de 1 unidade. destaque = quantidade que já vem marcada.
    //   Links do relatório de produtos da HEST (vendedor VELMORA, "Produto Viral").
    produtos: {
      glammor: { nome: "Glam'mor Intense", preco: "R$ 149,90", link: "https://pay.hest.com.br/58bfdf09-c500-4b82-8f04-abbce9e6a6d2", destaque: 3,
        kits: [{ un: 3, preco: "R$ 309,90", link: "https://pay.hest.com.br/7afc447e-9a2d-489f-ba52-8d1e660fbedb" }, { un: 5, preco: "R$ 449,90", link: "https://pay.hest.com.br/d1c93065-5f90-42f8-ab02-6120fd05b19c" }, { un: 12, preco: "R$ 1.009,90", link: "https://pay.hest.com.br/54d65790-2d42-4d01-8a01-aad1d5efd92f" }] },
      celina: { nome: "Celina", preco: "R$ 139,90", link: "https://pay.hest.com.br/dcb4f724-7eb9-4aa6-922d-fa28af9885bd", destaque: 3,
        kits: [{ un: 3, preco: "R$ 299,90", link: "https://pay.hest.com.br/135c9173-658d-41f6-9fdc-c7be1ec1b009" }, { un: 5, preco: "R$ 449,90", link: "https://pay.hest.com.br/d72aae2a-8575-4434-b0c3-a68b97ed866c" }, { un: 12, preco: "R$ 997,90", link: "https://pay.hest.com.br/222ca1ef-1633-4922-b4eb-371f19bed1c1" }] },
      bodysplash: { nome: "Body Splash Glam'mor Intense", preco: "R$ 89,90", link: "https://pay.hest.com.br/2ee869f4-1123-4ccf-b580-60bac845a4c3", destaque: 3,
        kits: [{ un: 3, preco: "R$ 239,70", link: "https://pay.hest.com.br/8d556ef0-1d30-40da-a9b6-b8551598b658" }, { un: 5, preco: "R$ 349,90", link: "https://pay.hest.com.br/5dddeeb4-b8fb-4277-ba8d-d2c9e712ec3c" }, { un: 12, preco: "R$ 457,00", link: "https://pay.hest.com.br/9daeae70-0c96-47ef-9c59-abb6202bc9ef" }] },
      berry: { nome: "Gloss Labial 01 Berry", preco: "R$ 129,90", link: "https://pay.hest.com.br/cb48c489-0849-408a-9ff2-b4716a6aceda", destaque: 3,
        kits: [{ un: 3, preco: "R$ 259,90", link: "https://pay.hest.com.br/6e967696-8579-4a9e-bcd0-9f3ce91dd441" }, { un: 5, preco: "R$ 397,90", link: "https://pay.hest.com.br/04fa0393-a133-4320-98ff-125df69bcadf" }, { un: 12, preco: "R$ 859,90", link: "https://pay.hest.com.br/2886aecd-178d-410d-97c4-e06e80bdfe80" }] },
      chocolate: { nome: "Gloss Labial 02 Chocolate", preco: "R$ 129,90", link: "https://pay.hest.com.br/818c6505-c4cd-4934-8c0d-ceabeee95f15", destaque: 3,
        kits: [{ un: 3, preco: "R$ 259,90", link: "https://pay.hest.com.br/e270f152-99cc-487a-a19b-620490acefc5" }, { un: 5, preco: "R$ 397,90", link: "https://pay.hest.com.br/d68ef465-3da1-4784-a259-df171a27044d" }, { un: 12, preco: "R$ 859,90", link: "https://pay.hest.com.br/65d1c7e9-667d-4838-a2a3-7bd0bd26cbe4" }] },
      prisma: { nome: "Gloss Labial 03 Prisma", preco: "R$ 129,90", link: "https://pay.hest.com.br/a87f9c2d-ae4f-4050-a97d-5dbee640b265", destaque: 3,
        kits: [{ un: 3, preco: "R$ 259,90", link: "https://pay.hest.com.br/70cbb036-9136-4fe4-86cd-172dbe8c485b" }, { un: 5, preco: "R$ 397,90", link: "https://pay.hest.com.br/90bcbd5e-960c-4de1-8e09-2e120abf71e0" }, { un: 12, preco: "R$ 859,90", link: "https://pay.hest.com.br/46c0bc70-baf2-47e9-b875-6f46584ec66b" }] },
      // KITS (aparecem na sacola, em "Leve em kit"; a cliente escolhe entre individual e kit).
      //   kit: true = é um kit; cheio = quanto custam os itens de 1 kit comprados avulsos (base da economia);
      //   unidade = [singular, plural]; conteudo = o que vem em 1 kit; img = foto.
      //   ativo: false = cadastrado, mas não aparece no site.
      kitgloss: { nome: "Kit 3 cores de gloss", preco: "R$ 259,90", link: "https://pay.hest.com.br/68370fa5-060d-481f-901f-01a923ccc1c1", kit: true, cheio: "R$ 389,70",
        unidade: ["kit", "kits"], conteudo: "1 Vermelho + 1 Chocolate + 1 Magic Blue", porKit: 3, itens: "glosses", img: "assets/img/loja-kit-gloss.jpg",
        kits: [{ un: 2, preco: "R$ 477,50", link: "https://pay.hest.com.br/fb8b8ff9-2a13-4fa4-aa43-8cc525c8deef" }, { un: 3, preco: "R$ 677,90", link: "https://pay.hest.com.br/0e5492e0-a8e0-465b-b229-c863ab416bfa" }, { un: 4, preco: "R$ 859,90", link: "https://pay.hest.com.br/04e992f1-0f94-4f5f-8d86-130410d7fa60" }] },
      // Kit dos 3 perfumes: atenção, na HEST custa mais que comprar separado (R$ 449,90 x R$ 379,70).
      kitperfumes: { nome: "Kit DOMMA perfumes", preco: "R$ 449,90", link: "https://pay.hest.com.br/a2d47113-4010-455c-be34-a247f1d082e5", kit: true, cheio: "R$ 379,70",
        unidade: ["kit", "kits"], conteudo: "1 Celina + 1 Glam'mor Intense + 1 Body Splash", porKit: 3, itens: "produtos", img: "assets/img/loja-kit-perfumes.jpg",
        kits: [{ un: 2, preco: "R$ 797,00", link: "https://pay.hest.com.br/3abe2f22-cb17-4567-a52e-28f311c0026f" }] }
    },
    // combos = kits da HEST com produtos diferentes num pagamento só. Quando a sacola tem exatamente
    //   esses produtos, cada um na quantidade "cada", o site usa o link do kit (um pagamento só).
    //   Só entram kits com preço igual ou menor que comprar separado.
    combos: [
      { nome: "Kit 3 glosses (Vermelho, Chocolate e Magic Blue)", itens: ["berry", "chocolate", "prisma"], cada: 1, preco: "R$ 259,90", link: "https://pay.hest.com.br/68370fa5-060d-481f-901f-01a923ccc1c1" },
      { nome: "Kit 6 glosses (2 de cada cor)", itens: ["berry", "chocolate", "prisma"], cada: 2, preco: "R$ 477,50", link: "https://pay.hest.com.br/fb8b8ff9-2a13-4fa4-aa43-8cc525c8deef" },
      { nome: "Kit 9 glosses (3 de cada cor)", itens: ["berry", "chocolate", "prisma"], cada: 3, preco: "R$ 677,90", link: "https://pay.hest.com.br/0e5492e0-a8e0-465b-b229-c863ab416bfa" },
      { nome: "Kit 12 glosses (4 de cada cor)", itens: ["berry", "chocolate", "prisma"], cada: 4, preco: "R$ 859,90", link: "https://pay.hest.com.br/04e992f1-0f94-4f5f-8d86-130410d7fa60" }
    ],
    // Presente do fim da página (#presente): 10% na primeira compra, pedido pelo WhatsApp
    desconto: { titulo: "10% off na primeira compra", whatsapp: "5511955837141", mensagem: "Olá! Quero meu desconto de 10% na primeira compra DOMMA." },
    whatsapp: "5511955837141",           // só números, com 55 e DDD. Ex.: "5511999999999"
    instagram: "https://www.instagram.com/dommaoficiall/",
    afiliada: "",           // link da página/formulário para afiliadas
    newsletterUrl: "",      // endereço do serviço de e-mail (ex.: Formspree). Vazio = mostra o Instagram
    clarityId: "",          // ID do projeto no Microsoft Clarity (mapa de rolagem). Vazio = desligado
    // Depoimentos REAIS de clientes (com autorização delas). Lista vazia = convite "Enviar meu depoimento".
    // Modelo: { texto: "…", nome: "Ana P.", cidade: "São Paulo, SP", produto: "Celina", nota: 5 }
    // ou, para comentário do Instagram: { texto: "…", usuario: "perfil", origem: "Instagram" }
    // nota (estrelas), produto e foto são opcionais: só use se a cliente informou/autorizou.
    // foto = imagem quadrada guardada na pasta de imagens (img), com o caminho completo como nos exemplos abaixo; aparece redonda.
    // link = perfil da cliente (abre ao clicar na foto ou no @). Sem link, a foto não é clicável.
    depoimentos: [
      { texto: "Perfeição esse perfume 😍", usuario: "julianedegusmao", origem: "Instagram", link: "https://www.instagram.com/julianedegusmao/", foto: "assets/img/depo-julianedegusmao.jpg", produto: "Glam'mor Intense", nota: 5 },
      { texto: "Eu ameiii esse perfume 🤌❤️", usuario: "thalitascalco", origem: "Instagram", link: "https://www.instagram.com/thalitascalco/", foto: "assets/img/depo-thalitascalco.jpg", produto: "Glam'mor Intense", nota: 5 },
      { texto: "Tem cheiro de Presença e Presença cheira a riqueza ❤️", usuario: "vitrinechelyshop", origem: "Instagram", link: "https://www.instagram.com/vitrinechelyshop/", foto: "assets/img/depo-vitrinechelyshop.jpg", produto: "Glam'mor Intense", nota: 5 },
      { texto: "O melhor cheiro da vida. Uma fragrância única é Sofisticada. E o melhor é a fixação.", usuario: "taniamaiararod", origem: "Instagram", link: "https://www.instagram.com/taniamaiararod/", foto: "assets/img/depo-taniamaiararod.jpg", produto: "Glam'mor Intense", nota: 5 }
    ],
    vercelAnalytics: true   // só funciona hospedado na Vercel (endereço .vercel.app ou domínio ligado a ela)
  };

  // Para onde vai um clique em "Comprar": link do produto > WhatsApp com mensagem > Instagram.
  const buyUrl = (key) => {
    const p = LOJA.produtos[key];
    if (p && p.link) return p.link;
    if (LOJA.whatsapp) return `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent(`Olá! Quero comprar ${p ? p.nome : "produtos DOMMA"}.`)}`;
    return LOJA.instagram;
  };
  const setLink = (a, url) => {
    a.href = url;
    if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  };
  const toNumber = (preco) => parseFloat(preco.replace(/[^\d,]/g, "").replace(",", "."));
  const avulsos = Object.values(LOJA.produtos).filter((p) => !p.kit);
  const fromPrice = avulsos.reduce((min, p) => (toNumber(p.preco) < toNumber(min) ? p.preco : min), avulsos[0].preco);

  /* ---------- Produtos da grade (nome, descrição, foto) ---------- */
  const products = [
    // key = produto no LOJA (preço e link); img = foto da loja (produto no fundo marfim, quadrada); hover = foto ao passar o mouse
    { key: "glammor", desc: "Eau de Parfum · 100 ml", img: "assets/img/loja-glammor.jpg", pos: "50% 50%", hover: "assets/img/modelo-glammor-cortina.jpg", hpos: "45% 35%" },
    { key: "celina", desc: "Eau de Parfum · 75 ml", img: "assets/img/loja-celina.jpg", pos: "50% 50%", hover: "assets/img/celina-modelo-1.jpg", hpos: "50% 28%" },
    { key: "bodysplash", desc: "Body Splash · 200 ml", img: "assets/img/loja-bodysplash.jpg", pos: "50% 50%", hover: "assets/img/bodysplash-flores.jpg", hpos: "50% 55%" },
    { key: "berry", desc: "Vermelho · 5,5 g", img: "assets/img/loja-gloss-berry.jpg", pos: "50% 50%", hover: "assets/img/modelo-gloss-berry.jpg", hpos: "50% 40%" },
    { key: "chocolate", desc: "Marrom cintilante · 5,5 g", img: "assets/img/loja-gloss-chocolate.jpg", pos: "50% 50%", hover: "assets/img/chocolate-aplicacao.jpg", hpos: "50% 12%" },
    { key: "prisma", desc: "Azul cintilante · 5,5 g", img: "assets/img/loja-gloss-prisma.jpg", pos: "50% 50%", hover: "assets/img/modelo-gloss-prisma.jpg", hpos: "50% 60%" }
  ].map((p) => ({ ...p, name: LOJA.produtos[p.key].nome, price: LOJA.produtos[p.key].preco }));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const grid = document.getElementById("grid");
  grid.innerHTML = products.map((p) => `
    <article class="card reveal">
      <div class="card__media">
        <img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" style="object-position:${esc(p.pos)}">
        ${p.hover ? `<img class="card__hover" src="${esc(p.hover)}" alt="" loading="lazy" style="object-position:${esc(p.hpos)}">` : ""}
      </div>
      <h3 class="t-small">${esc(p.name)}</h3>
      <p class="card__desc">${esc(p.desc)}</p>
      <p class="card__price">${esc(p.price)}</p>
      <button type="button" class="btn-solid btn-solid--gold card__buy" data-add="${esc(p.key)}">Adicionar à sacola</button>
    </article>`).join("");

  /* ---------- Preços, botões de compra e contatos (vêm do LOJA) ---------- */
  document.querySelectorAll("[data-price]").forEach((el) => { el.textContent = LOJA.produtos[el.dataset.price].preco; });
  document.querySelectorAll("[data-from]").forEach((el) => { el.textContent = fromPrice; });
  document.querySelectorAll("[data-buy]").forEach((a) => setLink(a, buyUrl(a.dataset.buy)));
  // Presente: botão do desconto abre o WhatsApp do LOJA.desconto com a mensagem pronta
  if (LOJA.desconto) {
    document.querySelectorAll("[data-desconto-titulo]").forEach((el) => { el.textContent = LOJA.desconto.titulo; });
    document.querySelectorAll("[data-desconto]").forEach((a) => setLink(a, `https://wa.me/${LOJA.desconto.whatsapp}?text=${encodeURIComponent(LOJA.desconto.mensagem)}`));
  }
  document.querySelectorAll("[data-whats]").forEach((a) => setLink(a, LOJA.whatsapp ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent("Olá! Vim pelo site da DOMMA e quero tirar uma dúvida.")}` : LOJA.instagram));
  document.querySelectorAll("[data-afiliada]").forEach((a) => setLink(a, LOJA.afiliada || (LOJA.whatsapp ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent("Olá! Quero ser afiliada DOMMA.")}` : LOJA.instagram)));

  /* ---------- Carrossel infinito dos glosses ----------
     Os cartões andam sozinhos para a esquerda em loop (LOOP_SPEED px por segundo), sem fim:
     o site.js copia os cartões e, quando um grupo inteiro passa, volta o trilho sem a cliente
     perceber. Com o mouse em cima, desacelera até parar. Dá para arrastar (mouse ou dedo),
     com inércia, e as setas passam um cartão. Fora da tela, para de andar (economiza bateria).
     Com "reduzir movimento", não anda sozinho (arrastar e setas continuam). */
  const LOOP_SPEED = 32;
  const loopBox = document.getElementById("gloss-loop");
  const loopTrack = document.getElementById("gloss-track");
  if (loopBox && loopTrack) {
    const originals = [...loopTrack.children];
    const reduceLoop = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let setW = 0, x = 0, v = 0, speed = reduceLoop ? 0 : LOOP_SPEED, target = speed, visible = false, last = 0;
    let dragging = false, moved = 0, px = 0, lastMoveT = 0, tween = null;
    const cloneSet = () => originals.forEach((card) => {
      const c = card.cloneNode(true);
      c.setAttribute("aria-hidden", "true");
      c.setAttribute("inert", "");
      c.classList.add("is-clone");
      loopTrack.appendChild(c);
    });
    const measure = () => {
      setW = originals.length ? (loopTrack.children[originals.length].offsetLeft - originals[0].offsetLeft) : 0;
      // cópias suficientes para cobrir a tela inteira mais um grupo
      while (setW && loopTrack.scrollWidth < loopBox.clientWidth + setW * 2) cloneSet();
    };
    cloneSet(); measure();
    const wrap = () => { if (!setW) return; while (x <= -setW) x += setW; while (x > 0) x -= setW; };
    const paint = () => { loopTrack.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`; };
    const step = () => {
      const c = loopTrack.children[1];
      return c ? c.offsetLeft - loopTrack.children[0].offsetLeft : 300;
    };
    const frame = (t) => {
      const dt = Math.min(0.05, (t - (last || t)) / 1000); last = t;
      if (tween) {
        const k = Math.min(1, (t - tween.t0) / tween.dur);
        const e = 1 - Math.pow(1 - k, 3);
        x = tween.from + (tween.to - tween.from) * e;
        if (k >= 1) tween = null;
      } else if (!dragging) {
        speed += (target - speed) * Math.min(1, dt * 3);   // acelera/desacelera suave
        v *= Math.pow(0.0025, dt);                          // inércia depois de arrastar
        x -= (speed + v) * dt;
      }
      wrap(); paint();
      if (visible || dragging || tween) requestAnimationFrame(frame); else last = 0;
    };
    const run = () => { if (!last) requestAnimationFrame(frame); };
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) run(); }).observe(loopBox);
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      loopBox.addEventListener("mouseenter", () => { target = 0; });
      loopBox.addEventListener("mouseleave", () => { target = reduceLoop ? 0 : LOOP_SPEED; });
    }
    loopBox.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true; moved = 0; px = e.clientX; v = 0; tween = null; lastMoveT = performance.now();
      loopBox.classList.add("is-dragging");
      run();
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - px; px = e.clientX; moved += Math.abs(dx);
      const now = performance.now(); const dtm = Math.max(1, now - lastMoveT); lastMoveT = now;
      x += dx; v = -dx / dtm * 1000 * 0.9; wrap(); paint();
      if (moved > 6 && e.pointerType !== "mouse") target = 0;
    }, { passive: true });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false; loopBox.classList.remove("is-dragging");
      if (!window.matchMedia("(hover: hover)").matches) setTimeout(() => { target = reduceLoop ? 0 : LOOP_SPEED; }, 2500);
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    // depois de arrastar, o clique não dispara (não adiciona à sacola sem querer)
    loopBox.addEventListener("click", (e) => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);
    document.querySelectorAll("[data-loop]").forEach((b) => b.addEventListener("click", () => {
      const d = Number(b.dataset.loop);
      const from = tween ? tween.to : x;
      tween = { from: x, to: from - d * step(), t0: performance.now(), dur: 650 };
      v = 0; run();
    }));
    window.addEventListener("resize", () => { measure(); wrap(); paint(); });
    paint();
  }

  /* ---------- Sacola e janela "Escolha a quantidade" ----------
     Botões com data-add="chave" (chave do LOJA.produtos) abrem a janela #kit: a cliente escolhe a
     quantidade (1 unidade ou as quantidades de LOJA.produtos[chave].kits, com a economia de cada uma)
     e coloca na sacola. Na sacola fica UMA linha por produto, com a quantidade escolhida; o + e o − passam
     pelas quantidades que têm pagamento (1 → 3 → 5 → 12). Cada produto + quantidade tem a sua página de pagamento na HEST (link no LOJA):
     com 1 produto na sacola, "Finalizar compra" abre o pagamento dele; com 2 ou mais, a sacola mostra
     um botão "Pagar" para cada produto (a HEST cobra cada link separadamente).
     A sacola fica salva no navegador da cliente (localStorage). */
  const BAG_KEY = "domma-sacola";
  const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const cents = (n) => Math.round(n * 100) / 100;
  const ativo = (key) => !!LOJA.produtos[key] && LOJA.produtos[key].ativo !== false;
  const unLabel = (un, key) => {
    const p = LOJA.produtos[key] || {};
    const [um, varios] = p.unidade || ["unidade", "unidades"];
    return `${un} ${un === 1 ? um : varios}`;
  };
  // Opções de compra de um produto: 1 unidade + quantidades do LOJA, com economia e link de pagamento
  const kitsOf = (key) => {
    const p = LOJA.produtos[key];
    const base = toNumber(p.cheio || p.preco); // kits: economia comparada com os itens avulsos
    const list = [{ un: 1, price: toNumber(p.preco), link: p.link || "" }]
      .concat((p.kits || []).filter((k) => k.un > 1).map((k) => ({ un: k.un | 0, price: toNumber(k.preco), link: k.link || "" })));
    return list.map((k) => {
      const full = cents(base * k.un);
      const save = cents(full - k.price);
      return { ...k, full, save: save > 0 ? save : 0, pct: save > 0 ? Math.round((save / full) * 100) : 0, each: cents(k.price / k.un) };
    });
  };
  const lineOf = (key, un) => {
    if (!ativo(key)) return null;
    const kit = kitsOf(key).find((k) => k.un === Number(un));
    return kit ? { key, ...kit } : null;
  };
  const payUrl = (l) => l.link || buyUrl(l.key);
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* navegador sem armazenamento */ } }
  };
  const saved = store.get(BAG_KEY) || {};
  const bagState = { items: {} }; // { chave: quantidade de unidades }
  Object.entries(saved.items || {}).forEach(([k, v]) => {
    const [key, un] = k.includes(":") ? k.split(":") : [k, v]; // aceita sacolas salvas em versões antigas
    if (lineOf(key, un)) bagState.items[key] = Number(un);
  });

  const bag = document.getElementById("bag");
  const bagList = document.getElementById("bag-list");
  const bagEmpty = document.getElementById("bag-empty");
  const bagFoot = document.getElementById("bag-foot");
  const bagNote = document.getElementById("bag-note");
  const bagPay = document.getElementById("bag-pay");
  const bagKits = document.getElementById("bag-kits");
  const imgOf = (key) => (products.find((p) => p.key === key) || {}).img || (LOJA.produtos[key] || {}).img || "";
  const posOf = (key) => (products.find((p) => p.key === key) || {}).pos || "50% 50%";
  // Quantidades que têm página de pagamento (ex.: 1, 3, 5, 12): o + e o − da sacola andam por elas
  const steps = (key) => kitsOf(key).map((k) => k.un);
  const lines = () => Object.entries(bagState.items).map(([k, un]) => lineOf(k, un)).filter(Boolean);

  // Pagamentos: um por produto, ou um só para o kit quando a sacola bate com um combo do LOJA
  const payGroups = (ls) => {
    const used = new Set(), groups = [];
    (LOJA.combos || []).forEach((c) => {
      const ok = c.itens.every((k) => !used.has(k) && bagState.items[k] === c.cada);
      const price = toNumber(c.preco);
      const separate = cents(ls.filter((l) => c.itens.includes(l.key)).reduce((t, l) => t + l.price, 0));
      if (ok && price <= separate) { c.itens.forEach((k) => used.add(k)); groups.push({ nome: c.nome, price, link: c.link, combo: true, separate }); }
    });
    ls.filter((l) => !used.has(l.key)).forEach((l) => groups.push({ nome: `${LOJA.produtos[l.key].nome} · ${unLabel(l.un, l.key)}`, price: l.price, link: payUrl(l) }));
    return groups;
  };
  const totals = () => {
    const ls = lines();
    const groups = payGroups(ls);
    const full = cents(ls.reduce((t, l) => t + l.full, 0));
    const total = cents(groups.reduce((t, g) => t + g.price, 0));
    const combo = groups.find((g) => g.combo);
    return { ls, groups, combo, total, full, save: cents(full - total), count: ls.reduce((t, l) => t + l.un, 0) };
  };

  const renderBag = () => {
    const { ls, groups, combo, total, full, save, count } = totals();
    store.set(BAG_KEY, bagState);
    document.querySelectorAll("[data-bag-count]").forEach((el) => { el.textContent = count; el.hidden = count === 0; });
    document.getElementById("bag-count-text").textContent = count ? `(${count})` : "";
    bagEmpty.hidden = ls.length > 0;
    bagFoot.hidden = ls.length === 0;
    bagList.innerHTML = ls.map((l) => {
      const p = LOJA.produtos[l.key];
      return `
      <li class="bag__item">
        <img src="${esc(imgOf(l.key))}" alt="" width="72" height="72" style="object-position:${esc(posOf(l.key))}">
        <div class="bag__info">
          <p class="bag__name">${esc(p.nome)}</p>
          <div class="bag__qty" role="group" aria-label="Quantidade de ${esc(p.nome)}">
            <button type="button" data-step="-1" data-key="${esc(l.key)}" aria-label="Menos unidades"${steps(l.key).indexOf(l.un) <= 0 ? " disabled" : ""}>−</button>
            <span aria-live="polite">${unLabel(l.un, l.key)}</span>
            <button type="button" data-step="1" data-key="${esc(l.key)}" aria-label="Mais unidades"${steps(l.key).indexOf(l.un) >= steps(l.key).length - 1 ? " disabled" : ""}>+</button>
          </div>
          <p class="bag__price">${brl(l.price)}${l.un > 1 ? ` <span>· ${brl(l.each)} cada</span>` : ""}</p>
          ${l.save ? `<p class="bag__save">Economia de ${brl(l.save)}</p>` : ""}
        </div>
        <button type="button" class="bag__remove" data-remove="${esc(l.key)}">Remover</button>
      </li>`;
    }).join("");
    // "Leve em kit": kits com produtos misturados (kit: true) + kit de cada produto (3, 5 ou 12 unidades).
    //   Some da lista o que já está na sacola em kit.
    const cards = [];
    Object.keys(LOJA.produtos).filter((k) => LOJA.produtos[k].kit && ativo(k) && !bagState.items[k]).forEach((k) => {
      const p = LOJA.produtos[k], one = kitsOf(k)[0];
      cards.push({ k, nome: p.nome, desc: p.conteudo, preco: `a partir de ${brl(one.price)}`, start: 1 });
    });
    Object.keys(LOJA.produtos).filter((k) => !LOJA.produtos[k].kit && ativo(k) && (bagState.items[k] || 0) < 3).forEach((k) => {
      const packs = kitsOf(k).filter((x) => x.un > 1);
      if (!packs.length) return;
      const p = LOJA.produtos[k];
      cards.push({ k, nome: `Kit ${p.nome}`, desc: `${packs.map((x) => x.un).join(", ").replace(/, (\d+)$/, " ou $1")} unidades`, preco: `a partir de ${brl(packs[0].price)} (${packs[0].un} un.)`, start: packs[0].un });
    });
    bagKits.hidden = cards.length === 0;
    bagKits.querySelector("ul").innerHTML = cards.map((c) => `
      <li class="bag__kit">
        <img src="${esc(imgOf(c.k))}" alt="" width="64" height="64">
        <div><p class="bag__name">${esc(c.nome)}</p><p class="bag__kitdesc">${esc(c.desc)}</p><p class="bag__price">${c.preco}</p></div>
        <button type="button" class="btn-link btn-link--underline" data-add="${esc(c.k)}" data-start="${c.start}">Escolher kit</button>
      </li>`).join("");
    document.getElementById("bag-subtotal").textContent = brl(full);
    const cn = document.getElementById("bag-combo-note");
    cn.hidden = !combo;
    if (combo) cn.textContent = `${combo.nome}: um pagamento só, por ${brl(combo.price)} (separados sairiam ${brl(combo.separate)}).`;
    const ks = document.getElementById("bag-kitsave-row");
    ks.hidden = !save; document.getElementById("bag-kitsave").textContent = `− ${brl(save)}`;
    document.getElementById("bag-total").textContent = brl(total);
    // Pagamento: 1 pagamento = botão Finalizar; 2 ou mais = um botão "Pagar" para cada
    const many = groups.length > 1;
    document.getElementById("bag-checkout").hidden = many;
    bagPay.hidden = !many;
    bagPay.querySelector("ul").innerHTML = groups.map((g) => `
      <li><a class="btn-solid btn-solid--gold bag__paybtn" href="${esc(g.link)}" target="_blank" rel="noopener">Pagar ${esc(g.nome)} <span>${brl(g.price)}</span></a></li>`).join("");
    // barra do celular: com produtos na sacola, vira atalho para a sacola
    const bbTxt = document.getElementById("buybar-txt"), bbBtn = document.getElementById("buybar-btn");
    if (bbTxt && bbBtn) {
      if (count) { bbTxt.innerHTML = `<b>Sacola</b> ${count} ${count > 1 ? "itens" : "item"} · ${brl(total)}`; bbBtn.textContent = "Ver sacola"; bbBtn.dataset.bagOpen = ""; }
      else { bbTxt.innerHTML = `<b>DOMMA</b> a partir de ${esc(fromPrice)}`; bbBtn.textContent = "Comprar"; delete bbBtn.dataset.bagOpen; }
    }
  };

  const openBag = () => {
    document.querySelectorAll("dialog[open]").forEach((d) => { if (d !== bag) d.close(); });
    bagNote.textContent = "";
    if (!bag.open && bag.showModal) bag.showModal();
  };
  const addToBag = (key, un = 1) => {
    if (!lineOf(key, un)) return;
    bagState.items[key] = Number(un); // uma linha por produto: a quantidade nova substitui a anterior
    renderBag();
    openBag();
  };

  /* Janela "Escolha a quantidade" */
  const kitDlg = document.getElementById("kit");
  const kitState = { key: "", un: 1 };
  const kitOpts = document.getElementById("kit-options");
  const renderKit = () => {
    const P = LOJA.produtos[kitState.key];
    const kit = kitsOf(kitState.key).find((k) => k.un === kitState.un);
    const list = steps(kitState.key), i = list.indexOf(kit.un);
    const badge = document.getElementById("kit-badge");
    badge.hidden = !kit.pct;
    document.getElementById("kit-badge-pct").textContent = `−${kit.pct}%`;
    kitOpts.innerHTML = `
      <div class="kit__qty">
        <button type="button" data-kstep="-1" aria-label="Menos unidades"${i <= 0 ? " disabled" : ""}>−</button>
        <span aria-live="polite">${unLabel(kit.un, kitState.key)}</span>
        <button type="button" data-kstep="1" aria-label="Mais unidades"${i >= list.length - 1 ? " disabled" : ""}>+</button>
      </div>
      <p class="kit__price">${brl(kit.price)}</p>
      <p class="kit__each">${P.kit ? `${brl(kit.each)} por kit · ${kit.un * P.porKit} ${P.itens || "itens"}` : `${brl(kit.each)} cada`}</p>
      <p class="kit__eco">${kit.save ? `Economize ${brl(kit.save)} <em>−${kit.pct}%</em>` : (P.kit ? "Tudo num pagamento só" : "Preço cheio")}</p>
      <p class="kit__hint">${P.kit ? `Cada kit: ${esc(P.conteudo)}.` : `Disponível em ${list.join(", ").replace(/, (\d+)$/, " ou $1")} ${list.length > 1 ? "unidades" : "unidade"}.`}</p>`;
    document.getElementById("kit-total").textContent = brl(kit.price);
    document.getElementById("kit-save").textContent = kit.save ? `Você economiza ${brl(kit.save)}` : (P.kit ? "Tudo num pagamento só" : "Preço cheio");
    document.getElementById("kit-buy-price").textContent = brl(kit.price);
  };
  const openKit = (key, start) => {
    const p = LOJA.produtos[key];
    if (!p || !ativo(key)) return;
    if (!kitDlg || !kitDlg.showModal) { addToBag(key); return; }
    kitState.key = key;
    const st = Number(start);
    kitState.un = steps(key).includes(st) && st > (bagState.items[key] || 0) ? st : (bagState.items[key] || 1);
    const img = document.getElementById("kit-img");
    img.src = imgOf(key); img.style.objectPosition = posOf(key); img.alt = p.nome;
    document.getElementById("kit-t").textContent = p.nome;
    const prod = products.find((x) => x.key === key);
    document.getElementById("kit-desc").textContent = p.kit ? p.conteudo : (prod ? prod.desc : "");
    renderKit();
    document.querySelectorAll("dialog[open]").forEach((d) => { if (d !== kitDlg) d.close(); });
    if (!kitDlg.open) kitDlg.showModal();
  };
  if (kitDlg) {
    kitDlg.addEventListener("click", (e) => {
      if (e.target === kitDlg || e.target.closest("[data-kit-close]")) { kitDlg.close(); return; }
      const st = e.target.closest("[data-kstep]");
      if (st) {
        const list = steps(kitState.key);
        const i = Math.max(0, Math.min(list.length - 1, list.indexOf(kitState.un) + Number(st.dataset.kstep)));
        kitState.un = list[i];
        renderKit();
        kitOpts.querySelector(`[data-kstep="${st.dataset.kstep}"]`)?.focus();
      }
    });
    document.getElementById("kit-buy").addEventListener("click", () => {
      kitDlg.close();
      addToBag(kitState.key, kitState.un);
    });
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); openKit(add.dataset.add, add.dataset.start); return; }
    const opener = e.target.closest("[data-bag-open]");
    if (opener) { e.preventDefault(); openBag(); return; }
  });
  document.querySelectorAll("[data-bag-close]").forEach((b) => b.addEventListener("click", () => bag.close()));
  bag.addEventListener("click", (e) => {
    if (e.target === bag) { bag.close(); return; }
    const st = e.target.closest("[data-step]");
    if (st) {
      const key = st.dataset.key, list = steps(key);
      const i = Math.max(0, Math.min(list.length - 1, list.indexOf(bagState.items[key]) + Number(st.dataset.step)));
      bagState.items[key] = list[i];
      renderBag();
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm) { delete bagState.items[rm.dataset.remove]; renderBag(); }
  });

  document.getElementById("bag-checkout").addEventListener("click", () => {
    const g = totals().groups[0];
    if (!g) return;
    window.open(g.link, "_blank", "noopener");
    bagNote.textContent = "Abrimos a página de pagamento em uma nova aba.";
  });
  renderBag();

  /* ---------- Depoimentos (vêm do LOJA.depoimentos) ----------
     Com depoimentos: mostra os cartões. Sem depoimentos (ainda): mostra um convite para a
     cliente enviar o dela (WhatsApp, se houver, ou Instagram). Nunca mostra depoimento inventado. */
  const reviewsSec = document.getElementById("depoimentos");
  const reviewsList = document.getElementById("reviews-list");
  if (reviewsSec) {
    if (LOJA.depoimentos.length) {
      reviewsList.innerHTML = LOJA.depoimentos.map((d) => {
        const nota = d.nota ? Math.max(1, Math.min(5, d.nota)) : 0;
        const ext = d.link ? ` href="${esc(d.link)}" target="_blank" rel="noopener"` : "";
        const nomeTxt = esc(d.nome || (d.usuario ? "@" + d.usuario : ""));
        const nomeHtml = d.link ? `<a class="review__link"${ext}>${nomeTxt}</a>` : nomeTxt;
        const quem = [nomeHtml, esc(d.cidade || ""), d.origem ? `comentário no ${esc(d.origem)}` : ""].filter(Boolean).join(" · ");
        const stars = nota ? `<div class="review__stars" aria-label="Nota ${nota} de 5">${"★".repeat(nota)}<span aria-hidden="true">${"★".repeat(5 - nota)}</span></div>` : "";
        return `<figure class="review reveal">
          ${stars}
          <blockquote class="review__text">“${esc(d.texto)}”</blockquote>
          <figcaption class="review__who">${d.foto ? (d.link
            ? `<a class="review__photo-link"${ext} aria-label="Abrir o Instagram de ${nomeTxt}"><img class="review__photo" src="${esc(d.foto)}" alt="" width="48" height="48" loading="lazy"></a>`
            : `<img class="review__photo" src="${esc(d.foto)}" alt="Foto de ${nomeTxt}" width="48" height="48" loading="lazy">`) : ""}<span class="review__id">${d.produto ? `<span class="t-eyebrow">${esc(d.produto)}</span>` : ""}<span>${quem}</span></span></figcaption>
        </figure>`;
      }).join("");
    } else {
      const sendUrl = LOJA.whatsapp
        ? `https://wa.me/${LOJA.whatsapp}?text=${encodeURIComponent("Olá! Quero deixar meu depoimento sobre a DOMMA.")}`
        : LOJA.instagram;
      reviewsList.innerHTML = `<div class="review review--invite reveal">
        <div class="review__stars" aria-hidden="true">★★★★★</div>
        <p class="review__text">Os primeiros depoimentos das clientes DOMMA vão aparecer aqui.</p>
        <p class="review__who">Já usou um perfume ou um gloss DOMMA? Conte como foi: a sua opinião ajuda outras mulheres a escolher.</p>
        <a class="btn-solid btn-solid--gold" href="${esc(sendUrl)}" target="_blank" rel="noopener">Enviar meu depoimento</a>
      </div>`;
    }
    reviewsSec.hidden = false;
    document.querySelectorAll("[data-depo]").forEach((el) => { el.hidden = false; });
  }

  /* ---------- Dados de produto para o Google (schema.org) ----------
     Monta, a partir do LOJA e da lista products, as informações que o Google usa para mostrar
     produtos na busca (nome, foto, marca e, com LOJA.precosReais = true, preço e disponibilidade). */
  try {
    const abs = (u) => new URL(u, location.href).href;
    const ld = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", name: "DOMMA", url: abs("./"), logo: abs("assets/img/domma-logo.svg"), sameAs: [LOJA.instagram] },
        ...products.map((p) => {
          const item = { "@type": "Product", name: p.name, description: p.desc, image: [abs(p.img)], brand: { "@type": "Brand", name: "DOMMA" }, sku: `DOMMA-${p.key}` };
          if (LOJA.precosReais) item.offers = { "@type": "Offer", price: toNumber(p.price).toFixed(2), priceCurrency: "BRL", availability: "https://schema.org/InStock", url: LOJA.produtos[p.key].link || abs("./#produtos") };
          return item;
        })
      ]
    };
    const tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.textContent = JSON.stringify(ld);
    document.head.appendChild(tag);
  } catch (e) { /* sem dados estruturados, o site segue normal */ }

  /* ---------- Medição de visitas ----------
     Vercel Web Analytics (ligar no painel da Vercel) e Microsoft Clarity (mapa de rolagem e cliques). */
  const isLive = /^https?:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  // Só carrega na Vercel: em outra hospedagem (HostGator, Netlify) esse endereço não existe.
  if (isLive && LOJA.vercelAnalytics && /\.vercel\.app$/.test(location.hostname)) {
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    const va = document.createElement("script"); va.defer = true; va.src = "/_vercel/insights/script.js"; document.head.appendChild(va);
  }
  if (isLive && LOJA.clarityId) {
    (function (c, l, a, r, i) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      const t = l.createElement(r); t.async = 1; t.src = "https://www.clarity.ms/tag/" + i;
      const y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, "clarity", "script", LOJA.clarityId);
  }

  /* ---------- Barra de compra (celular) ----------
     Aparece depois do vídeo do topo; some na grade, no presente, no contato e no fim da página.
     (O rodapé fica sempre atrás da página, por isso o "fim" é a faixa .breadcrumb.) */
  const buybar = document.getElementById("buybar");
  if (buybar) {
    const hideZones = ["produtos", "presente", "contato"].map((id) => document.getElementById(id)).concat(document.querySelector(".breadcrumb")).filter(Boolean);
    const heroEl = document.getElementById("colecao");
    let barTick = false;
    const updateBar = () => {
      barTick = false;
      const vh = window.innerHeight;
      const pastHero = heroEl.getBoundingClientRect().bottom < vh * 0.4;
      const inZone = hideZones.some((z) => { const r = z.getBoundingClientRect(); return r.top < vh - 40 && r.bottom > 0; });
      const show = pastHero && !inZone;
      buybar.classList.toggle("is-on", show);
      buybar.setAttribute("aria-hidden", show ? "false" : "true");
      buybar.querySelector("a").tabIndex = show ? 0 : -1;
    };
    window.addEventListener("scroll", () => { if (!barTick) { barTick = true; requestAnimationFrame(updateBar); } }, { passive: true });
    window.addEventListener("resize", updateBar);
    updateBar();
  }

  /* ---------- Revelar ao rolar ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (!e.isIntersecting) return;
      setTimeout(() => e.target.classList.add("is-in"), i * 120);
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- Títulos que sobem por trás de uma máscara ----------
     Cada palavra dos títulos grandes (.t-display-xl / .t-display-l) fica dentro de uma "janela"
     (.tw, overflow escondido) e sobe de baixo para cima quando o título aparece na tela.
     As linhas entram em sequência (LINE_DELAY). Quando o título sai totalmente da tela,
     ele volta a esconder e repete o efeito na próxima vez. Sem JavaScript ou com
     "reduzir movimento", os títulos aparecem normais. */
  const LINE_DELAY = 0.14; // segundos entre uma linha e a próxima
  const titles = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? [] : [...document.querySelectorAll(".t-display-xl, .t-display-l")];
  const splitTitle = (h) => {
    h.setAttribute("aria-label", h.textContent.replace(/\s+/g, " ").trim());
    const parts = [];
    h.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { parts.push(document.createTextNode(" ")); return; }
          const outer = document.createElement("span");
          outer.className = "tw"; outer.setAttribute("aria-hidden", "true");
          const inner = document.createElement("span");
          inner.className = "tw__in"; inner.textContent = w;
          outer.appendChild(inner); parts.push(outer);
        });
      } else parts.push(n.cloneNode(true));
    });
    h.replaceChildren(...parts);
    h.classList.add("title-mask");
  };
  // Atraso por linha: palavras na mesma altura entram juntas.
  const setLineDelays = (h) => {
    let line = -1, lastTop = null;
    h.querySelectorAll(".tw").forEach((w) => {
      const top = w.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 4) { line++; lastTop = top; }
      w.firstChild.style.transitionDelay = `${line * LINE_DELAY}s`;
    });
  };
  titles.forEach(splitTitle);
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const h = e.target;
      if (e.intersectionRatio >= 0.3) { setLineDelays(h); h.classList.add("is-shown"); }
      else if (!e.isIntersecting) h.classList.remove("is-shown");
    });
  }, { threshold: [0, 0.3] });
  titles.forEach((h) => titleObserver.observe(h));

  /* ---------- Imagens que surgem ao rolar ----------
     Fotos dos blocos de produto e capas do Conheça
     surgem de baixo para cima, como uma cortina abrindo, com um leve zoom que assenta.
     Imagens que entram juntas na tela surgem em sequência (RISE_STAGGER).
     Quando a imagem sai totalmente da tela, ela se esconde de novo e repete o efeito na volta.
     Sem JavaScript ou com "reduzir movimento", as imagens aparecem normais. */
  const RISE_STAGGER = 0.12; // segundos entre imagens que entram juntas
  const rises = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? [] :
    [...document.querySelectorAll(".diptych__media, .triptych__media")];
  rises.forEach((el) => el.classList.add("img-rise"));
  // Checagem pela posição na rolagem (o IntersectionObserver não enxerga a moldura fechada pelo clip-path).
  let riseTick = false;
  const updateRises = () => {
    riseTick = false;
    const vh = window.innerHeight;
    let n = 0;
    rises.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return; // escondida (ex.: janela fechada)
      if (r.top < vh * 0.88 && r.bottom > vh * 0.08) {
        if (!el.classList.contains("is-in")) {
          el.style.setProperty("--rise-delay", `${(n++) * RISE_STAGGER}s`);
          el.classList.add("is-in");
        }
      } else if (r.bottom < 0 || r.top > vh) el.classList.remove("is-in");
    });
  };
  if (rises.length) {
    const askRise = () => { if (!riseTick) { riseTick = true; requestAnimationFrame(updateRises); } };
    window.addEventListener("scroll", askRise, { passive: true });
    window.addEventListener("resize", askRise);
    updateRises();
  }

  /* ---------- Lente nas fotos dos produtos ----------
     No computador, ao passar o mouse na foto de um bloco de produto (.diptych__media com
     data-lens="outra foto"), um círculo segue o cursor com um pequeno atraso e mostra,
     dentro dele, a outra foto do produto. O círculo cresce ao entrar e some ao sair.
     Tamanho: LENS_R (raio em px). Suavidade do atraso: LENS_EASE (0 a 1, menor = mais lento). */
  const LENS_R = 95, LENS_EASE = 0.14;
  const lensReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".diptych__media[data-lens]").forEach((box) => {
      let lens = null, raf = 0, x = 0, y = 0, tx = 0, ty = 0, r = 0, tr = 0;
      const make = () => {
        lens = document.createElement("div");
        lens.className = "lens"; lens.setAttribute("aria-hidden", "true");
        const img = document.createElement("img");
        img.src = box.dataset.lens; img.alt = ""; img.decoding = "async";
        if (box.dataset.lensPos) img.style.objectPosition = box.dataset.lensPos;
        lens.appendChild(img); box.appendChild(lens);
      };
      const draw = () => {
        x += (tx - x) * (lensReduce ? 1 : LENS_EASE);
        y += (ty - y) * (lensReduce ? 1 : LENS_EASE);
        r += (tr - r) * (lensReduce ? 1 : 0.12);
        lens.style.clipPath = `circle(${r.toFixed(1)}px at ${x.toFixed(1)}px ${y.toFixed(1)}px)`;
        if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(tr - r) > 0.3) raf = requestAnimationFrame(draw);
        else { raf = 0; if (tr === 0) lens.style.clipPath = "circle(0px at 0 0)"; }
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
      const pos = (e) => { const b = box.getBoundingClientRect(); tx = e.clientX - b.left; ty = e.clientY - b.top; };
      box.addEventListener("mouseenter", (e) => { if (!lens) make(); pos(e); x = tx; y = ty; tr = LENS_R; kick(); });
      box.addEventListener("mousemove", (e) => { pos(e); kick(); });
      box.addEventListener("mouseleave", () => { tr = 0; kick(); });
    });
  }

  /* ---------- Texto digitado com a rolagem ----------
     Elementos com class="write" são "digitados" letra por letra, na ordem de leitura,
     conforme a página rola, com um cursor piscando no ponto onde a digitação está.
     Parou de rolar, a digitação para; rolando para cima, o texto é apagado de trás para frente.
     Começa quando o topo do texto chega a WRITE_START da altura da tela e termina em WRITE_END.
     As letras escondidas continuam ocupando espaço, então o layout não pula.
     Leitores de tela recebem o texto inteiro (cópia escondida .sr).
     Sem JavaScript ou com "reduzir movimento", o texto fica normal. */
  const WRITE_START = 0.95, WRITE_END = 0.42;
  const writes = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? [] : [...document.querySelectorAll(".write")];
  const typers = writes.map((el) => {
    const text = el.textContent.replace(/\s+/g, " ").trim();
    const sr = document.createElement("span");
    sr.className = "sr"; sr.textContent = text;
    const vis = document.createElement("span");
    vis.setAttribute("aria-hidden", "true");
    const chars = [];
    text.split(/(\s)/).forEach((w) => {
      if (w === " ") { const c = document.createElement("span"); c.className = "ch"; c.textContent = " "; vis.appendChild(c); chars.push(c); return; }
      if (!w) return;
      const word = document.createElement("span"); word.className = "wd"; // palavra não quebra no meio
      [...w].forEach((l) => { const c = document.createElement("span"); c.className = "ch"; c.textContent = l; word.appendChild(c); chars.push(c); });
      vis.appendChild(word);
    });
    el.replaceChildren(sr, vis);
    el.classList.add("typer");
    return { el, chars, shown: -1 };
  });
  if (typers.length) {
    let writeTick = false;
    const updateWrites = () => {
      writeTick = false;
      const vh = window.innerHeight;
      const start = vh * WRITE_START, end = vh * WRITE_END;
      typers.forEach((t) => {
        const top = t.el.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, (start - top) / (start - end)));
        const n = Math.round(p * t.chars.length);
        if (n === t.shown) return;
        const from = Math.min(n, t.shown < 0 ? 0 : t.shown), to = Math.max(n, t.shown < 0 ? t.chars.length : t.shown);
        for (let k = from; k < to; k++) t.chars[k].classList.toggle("is-on", k < n);
        t.chars.forEach((c) => c.classList.remove("is-caret"));
        if (n > 0 && n < t.chars.length) t.chars[n - 1].classList.add("is-caret");
        t.el.classList.toggle("is-typing", n > 0 && n < t.chars.length);
        t.shown = n;
      });
    };
    const askWrite = () => { if (!writeTick) { writeTick = true; requestAnimationFrame(updateWrites); } };
    window.addEventListener("scroll", askWrite, { passive: true });
    window.addEventListener("resize", askWrite);
    updateWrites();
  }

  /* ---------- Gavetas do tríptico ---------- */
  document.querySelectorAll("[data-drawer]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = document.getElementById(btn.dataset.drawer);
      if (d && d.showModal) d.showModal();
    });
  });
  document.querySelectorAll("dialog.drawer").forEach((d) => {
    d.querySelector("[data-close]").addEventListener("click", () => d.close());
    d.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => d.close()));
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
  });


  /* ---------- HERO: filmes em sequência (sem som; botão para ativar) ---------- */
  const clips = [
    // srcM = versão mais leve (720p) usada em telas de até 900 px (celular)
    { src: "assets/video/celina.mp4", srcM: "assets/video/celina-m.mp4", poster: "assets/img/poster-celina.jpg" },
    { src: "assets/video/intense.mp4", srcM: "assets/video/intense-m.mp4", poster: "assets/img/poster-intense.jpg" },
    { src: "assets/video/gloss.mp4", srcM: "assets/video/gloss-m.mp4", poster: "assets/img/poster-gloss.jpg" }
  ];
  const smallScreen = window.matchMedia("(max-width: 900px)").matches;
  const hero = document.getElementById("hero");
  const layers = [...hero.querySelectorAll("video")];
  const chapters = [...hero.querySelectorAll(".chapter")];
  const pauseBtn = document.getElementById("hero-pause");
  const soundBtn = document.getElementById("hero-sound");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let active = 0, idx = 0, muted = true, paused = reduce, inView = true;
  const setIcon = (btn, id, label) => { btn.querySelector("use").setAttribute("href", id); btn.setAttribute("aria-label", label); };
  const showChapter = () => chapters.forEach((c, i) => {
    c.classList.toggle("is-on", i === idx);
    c.querySelector("i").style.width = i < idx ? "100%" : "0";
  });
  const tryPlay = (v) => { if (!paused && inView) v.play().catch(() => {}); };
  const load = (v, n) => { v.src = smallScreen && clips[n].srcM ? clips[n].srcM : clips[n].src; v.poster = clips[n].poster; v.muted = muted; v.currentTime = 0; };
  const goTo = (n) => {
    const prev = layers[active];
    active = 1 - active;
    idx = (n + clips.length) % clips.length;
    const next = layers[active];
    load(next, idx);
    next.classList.add("on"); next.removeAttribute("aria-hidden");
    prev.classList.remove("on"); prev.setAttribute("aria-hidden", "true");
    setTimeout(() => prev.pause(), 1000);
    showChapter(); tryPlay(next);
  };
  load(layers[0], 0); showChapter(); tryPlay(layers[0]);
  layers.forEach((v) => {
    v.addEventListener("ended", () => { if (v === layers[active]) goTo(idx + 1); });
    v.addEventListener("timeupdate", () => {
      if (v !== layers[active] || !v.duration) return;
      chapters[idx].querySelector("i").style.width = (v.currentTime / v.duration * 100) + "%";
    });
  });
  chapters.forEach((c) => c.addEventListener("click", () => { paused = false; setIcon(pauseBtn, "#i-pause", "Pausar vídeo"); goTo(Number(c.dataset.i)); }));
  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    if (paused) { layers[active].pause(); setIcon(pauseBtn, "#i-play", "Reproduzir vídeo"); }
    else { setIcon(pauseBtn, "#i-pause", "Pausar vídeo"); tryPlay(layers[active]); }
  });
  soundBtn.addEventListener("click", () => {
    muted = !muted;
    layers.forEach((v) => { v.muted = muted; });
    setIcon(soundBtn, muted ? "#i-sound-off" : "#i-sound-on", muted ? "Ativar som" : "Desativar som");
  });
  if (reduce) setIcon(pauseBtn, "#i-play", "Reproduzir vídeo");
  const heroObserver = new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) tryPlay(layers[active]); else layers[active].pause();
  }, { threshold: 0.2 });
  heroObserver.observe(hero);

  /* ---------- Faixas de vídeo: tocam só quando visíveis ---------- */
  const loopObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting && !reduce) { if (v.preload === "none") v.preload = "auto"; v.play().catch(() => {}); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  document.querySelectorAll("video.autoloop").forEach((v) => loopObserver.observe(v));

  /* ---------- Player dos filmes de produto ---------- */
  const player = document.getElementById("player");
  const pv = player.querySelector("video");
  document.querySelectorAll("[data-film]").forEach((b) => {
    b.addEventListener("click", () => {
      pv.src = b.dataset.film;
      if (player.showModal) player.showModal();
      pv.play().catch(() => {});
    });
  });
  player.querySelector("[data-close]").addEventListener("click", () => player.close());
  player.addEventListener("click", (e) => { if (e.target === player) player.close(); });
  player.addEventListener("close", () => { pv.pause(); pv.removeAttribute("src"); pv.load(); });


  /* ---------- Miniaturas: luz dourada contornando o vídeo, no ritmo da reprodução ---------- */
  const thumbs = [...document.querySelectorAll(".vthumb")].map((b) => ({
    b, v: b.querySelector("video"),
    fill: b.querySelector(".vthumb__fill"), glow: b.querySelector(".vthumb__glow")
  }));
  const thumbObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const t = thumbs.find((x) => x.b === e.target);
      if (e.isIntersecting && !reduce) { t.v.preload = "auto"; t.v.play().catch(() => {}); }
      else t.v.pause();
    });
  }, { threshold: 0.3 });
  thumbs.forEach((t) => {
    thumbObserver.observe(t.b);
    t.v.addEventListener("play", () => t.b.classList.add("is-playing"));
    t.v.addEventListener("pause", () => t.b.classList.remove("is-playing"));
  });
  const GLOW = 0.07;
  const ringLoop = () => {
    thumbs.forEach((t) => {
      if (t.v.paused || !t.v.duration) return;
      const p = t.v.currentTime / t.v.duration;
      t.fill.style.strokeDashoffset = 1 - p;
      t.glow.style.strokeDashoffset = GLOW - p;
    });
    requestAnimationFrame(ringLoop);
  };
  if (!reduce) requestAnimationFrame(ringLoop);

  /* ---------- Parallax: a mídia anda mais devagar que a página ---------- */
  const pxItems = [
    ...document.querySelectorAll(".hero__media video, .diptych__media > img, .triptych__media img")
  ].map((el) => {
    el.classList.add("px");
    return { el, box: el.parentElement, amp: 0.06, cur: null };
  });
  let ticking = false;
  // Cada mídia persegue a posição certa com suavidade (PX_SMOOTH), em vez de pular junto
  // com a rodinha do mouse: o parallax fica fluido.
  const PX_SMOOTH = 0.12;
  const parallax = () => {
    ticking = false;
    const vh = window.innerHeight;
    let moving = false;
    pxItems.forEach((it) => {
      const { el, box, amp } = it;
      const r = box.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) { it.cur = null; return; }
      const prog = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      const goal = Math.max(-1, Math.min(1, prog)) * r.height * amp;
      it.cur = it.cur === null ? goal : it.cur + (goal - it.cur) * PX_SMOOTH;
      if (Math.abs(goal - it.cur) > 0.15) moving = true; else it.cur = goal;
      el.style.transform = `translate3d(calc(var(--mx, 0) * 1px), ${it.cur.toFixed(2)}px, 0) scale(${1 + amp * 2 + 0.02 + (el.dataset.extraScale ? +el.dataset.extraScale : 0)})`;
    });
    if (moving && !ticking) { ticking = true; requestAnimationFrame(parallax); }
  };
  if (!reduce) {
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    parallax();
  }

  /* ---------- Vídeo do topo: "fecha" ao rolar e acompanha o mouse ----------
     Ao rolar a página, a moldura do vídeo do topo se recolhe: a borda de baixo sobe e as laterais
     entram (clip-path), como uma cortina fechando, enquanto o conteúdo seguinte aparece.
     O movimento acompanha a rolagem nos dois sentidos. No computador, o vídeo também desliza
     levemente para o lado oposto ao mouse (HERO_MOUSE px). Fim do recolhimento: HERO_CLOSE (% de
     cada lado: baixo, esquerda, direita). O texto do topo sobe junto (22% da altura do vídeo).
     Com "reduzir movimento", nada disso acontece. */
  const heroBox = document.getElementById("hero");
  const HERO_CLOSE = { bottom: 58, left: 9, right: 3 };
  const HERO_MOUSE = 14;
  if (heroBox && !reduce) {
    const heroVids = [...heroBox.querySelectorAll("video")];
    const heroCopy = document.querySelector(".hero__copy");
    let heroTick = false, heroE = 0, heroGoal = 0;
    // A rolagem do mouse anda "aos pulos"; o recolhimento persegue o ponto certo com suavidade
    // (HERO_SMOOTH: 0 a 1, menor = mais macio), então o movimento fica fluido.
    const HERO_SMOOTH = 0.14;
    const collapse = () => {
      heroTick = false;
      const h = heroBox.offsetHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.95)));
      heroGoal = p * p * (3 - 2 * p); // começa e termina suave
      heroE += (heroGoal - heroE) * HERO_SMOOTH;
      if (Math.abs(heroGoal - heroE) < 0.0005) heroE = heroGoal;
      const e = heroE;
      heroBox.style.clipPath = e > 0.001
        ? `inset(0% ${(e * HERO_CLOSE.right).toFixed(2)}% ${(e * HERO_CLOSE.bottom).toFixed(2)}% ${(e * HERO_CLOSE.left).toFixed(2)}%)`
        : "";
      heroVids.forEach((v) => { v.dataset.extraScale = (e * 0.06).toFixed(3); });
      // o texto do topo sobe junto, ocupando o espaço que o vídeo libera
      if (heroCopy) heroCopy.style.translate = e > 0.001 ? `0 ${(-e * h * 0.22).toFixed(1)}px` : "";
      parallax();
      if (heroE !== heroGoal) { heroTick = true; requestAnimationFrame(collapse); }
    };
    window.addEventListener("scroll", () => { if (!heroTick) { heroTick = true; requestAnimationFrame(collapse); } }, { passive: true });
    window.addEventListener("resize", collapse);
    collapse();
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      let mx = 0, tmx = 0, mraf = 0;
      const glide = () => {
        mx += (tmx - mx) * 0.08;
        heroBox.style.setProperty("--mx", mx.toFixed(2));
        mraf = Math.abs(tmx - mx) > 0.05 ? requestAnimationFrame(glide) : 0;
      };
      heroBox.addEventListener("mousemove", (e) => {
        const b = heroBox.getBoundingClientRect();
        tmx = -((e.clientX - b.left) / b.width - 0.5) * 2 * HERO_MOUSE;
        if (!mraf) mraf = requestAnimationFrame(glide);
      });
      heroBox.addEventListener("mouseleave", () => { tmx = 0; if (!mraf) mraf = requestAnimationFrame(glide); });
    }
  }


  /* ---------- Glitter dourado: cintila, faz parallax e brilha mais perto do cursor ---------- */
  const GOLDS = ["205,177,129", "246,227,180", "233,207,149"];
  const mouse = { x: -9999, y: -9999 };
  window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") { mouse.x = e.clientX; mouse.y = e.clientY; } }, { passive: true });
  document.addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  const glitters = [...document.querySelectorAll(".glitter")].map((box) => {
    const c = document.createElement("canvas");
    box.appendChild(c);
    const ctx = c.getContext("2d");
    const g = { box, c, ctx, parts: [], on: false, w: 0, h: 0, ox: 0, oy: 0, hover: 0 };
    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      g.w = box.clientWidth; g.h = box.clientHeight;
      c.width = g.w * dpr; c.height = g.h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(g.w * g.h / 2600);
      g.parts = Array.from({ length: n }, () => ({
        x: Math.random() * g.w, y: Math.random() * g.h,
        z: 0.25 + Math.random() * 0.75,            // profundidade: perto anda mais (parallax)
        r: 0.5 + Math.random() * 1.2,
        col: GOLDS[Math.floor(Math.random() * GOLDS.length)],
        ph: Math.random() * Math.PI * 2, sp: 0.4 + Math.random() * 1.2,
        vy: -(0.02 + Math.random() * 0.08), vx: (Math.random() - 0.5) * 0.04,
        star: Math.random() < 0.12
      }));
    };
    setup();
    window.addEventListener("resize", setup);
    return g;
  });
  const HALO = 120;                                  // raio (px) em que o cursor acende o glitter
  const drawGlitter = (g, t) => {
    const { ctx, w, h } = g;
    const rect = g.box.getBoundingClientRect();
    const mx = mouse.x - rect.left, my = mouse.y - rect.top;
    const inside = mx > -60 && mx < w + 60 && my > -60 && my < h + 60;
    // parallax: segue o cursor (ao contrário) e a rolagem, cada partícula pela sua profundidade
    const tx = inside && !reduce ? (mx - w / 2) * -0.07 : 0;
    const ty = inside && !reduce ? (my - h / 2) * -0.07 : 0;
    g.ox += (tx - g.ox) * 0.07; g.oy += (ty - g.oy) * 0.07;
    g.hover += ((inside ? 1 : 0) - g.hover) * 0.06;
    const scrollShift = reduce ? 0 : (rect.top + h / 2 - window.innerHeight / 2) * -0.06;
    ctx.clearRect(0, 0, w, h);
    if (g.hover > 0.02) {                            // brilho suave em volta do cursor
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, HALO);
      glow.addColorStop(0, `rgba(205,177,129,${0.10 * g.hover})`);
      glow.addColorStop(1, "rgba(205,177,129,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
    }
    g.parts.forEach((p) => {
      if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; } }
      const x = p.x + g.ox * p.z;
      const y = p.y + (g.oy + scrollShift) * p.z;
      const tw = reduce ? 0.5 : (Math.sin(t / 1000 * p.sp + p.ph) + 1) / 2;
      const d = Math.hypot(x - mx, y - my);
      const near = g.hover * Math.pow(Math.max(0, 1 - d / HALO), 1.5);   // 0..1, perto do cursor
      const a = Math.min(1, 0.08 + tw * tw * 0.62 + near * 0.75);
      const r = p.r * (1 + near * 1.1);
      ctx.fillStyle = `rgba(${near > 0.3 ? "246,227,180" : p.col},${a})`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      const spark = Math.max(p.star ? (tw - 0.82) / 0.18 : 0, near > 0.35 ? near : 0);
      if (spark > 0) {                               // brilho em cruz
        const L = r * (4 + 4 * near) * spark;
        ctx.strokeStyle = `rgba(246,227,180,${a * 0.85})`; ctx.lineWidth = 0.6;
        ctx.beginPath(); ctx.moveTo(x - L, y); ctx.lineTo(x + L, y);
        ctx.moveTo(x, y - L); ctx.lineTo(x, y + L); ctx.stroke();
      }
    });
  };
  const glitterObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => { const g = glitters.find((x) => x.box === e.target); g.on = e.isIntersecting; });
  }, { rootMargin: "80px" });
  glitters.forEach((g) => glitterObserver.observe(g.box));
  const mainEl = document.querySelector("main");
  const glitterLoop = (t) => {
    const footerShown = mainEl.getBoundingClientRect().bottom < window.innerHeight;
    glitters.forEach((g) => { if (g.on && (footerShown || !g.box.closest(".footer"))) drawGlitter(g, t); });
    requestAnimationFrame(glitterLoop);
  };
  requestAnimationFrame(glitterLoop);


  /* ---------- Menu: versão clara sobre seções de fundo claro ---------- */
  const subnavEl = document.querySelector(".subnav");
  const lightCheck = () => {
    const r = subnavEl.getBoundingClientRect();
    const under = document.elementsFromPoint(r.left + r.width / 2, r.bottom + 2)
      .find((el) => !subnavEl.contains(el));
    subnavEl.classList.toggle("is-light", !!(under && under.closest(".theme-ivory, .theme-white, .breadcrumb")));
    // some quando o rodapé começa a aparecer (fim da página)
    subnavEl.classList.toggle("is-gone", document.querySelector("main").getBoundingClientRect().bottom < window.innerHeight - 2);
  };
  let navTick = false;
  window.addEventListener("scroll", () => { if (!navTick) { navTick = true; requestAnimationFrame(() => { navTick = false; lightCheck(); }); } }, { passive: true });
  lightCheck();

  /* ---------- Sub-nav: item ativo e seletor mobile ---------- */
  const links = [...document.querySelectorAll(".subnav__item")];
  const select = document.getElementById("subnav-select");
  select.addEventListener("change", () => {
    const t = document.querySelector(select.value);
    if (t) t.scrollIntoView({ behavior: "smooth" });
  });
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = "#" + e.target.id;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === id));
      select.value = id;
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["colecao", "perfumes", "gloss", "depoimentos", "produtos"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ---------- Newsletter ----------
     Envia para LOJA.newsletterUrl (ex.: Formspree). No Netlify, sem endereço, usa o Netlify Forms.
     Sem nenhum dos dois (ex.: na Vercel hoje), o formulário some e aparece o convite do Instagram. */
  const form = document.getElementById("newsletter");
  const note = document.getElementById("form-note");
  const newsEndpoint = LOJA.newsletterUrl || (/netlify/.test(location.hostname) ? "/" : "");
  if (!newsEndpoint) {
    form.hidden = true;
    const alt = document.getElementById("news-alt");
    if (alt) alt.hidden = false;
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      note.textContent = "Digite um e-mail válido.";
      form.email.focus();
      return;
    }
    if (location.protocol === "file:") {
      note.textContent = "A inscrição funciona quando o site estiver publicado.";
      return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    note.textContent = "Enviando…";
    const viaNetlify = newsEndpoint === "/";
    fetch(newsEndpoint, viaNetlify ? {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    } : { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then((r) => {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        note.textContent = "Inscrição feita. Obrigada!";
      })
      .catch(() => { note.textContent = "Não foi possível enviar agora. Tente de novo em instantes."; })
      .finally(() => { btn.disabled = false; });
  });

  /* ---------- Menu do celular ---------- */
  const mnav = document.getElementById("mnav");
  document.querySelectorAll("[data-mnav-open]").forEach((b) => b.addEventListener("click", () => mnav.showModal && mnav.showModal()));
  mnav.querySelector("[data-close]").addEventListener("click", () => mnav.close());
  mnav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mnav.close()));

  /* ---------- Links provisórios (href="#") não pulam para o topo ----------
     Enquanto não houver o endereço real (checkout, WhatsApp, redes...),
     clicar neles não faz nada. Troque o "#" pelo link para ativar. */
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href="#"]');
    if (a) e.preventDefault();
  });
}
