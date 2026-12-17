(() => {
  "use strict";
  const B = window.BATEL;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const real = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  const whatsUrl = (msg) => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
  const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const hora = (hhmm) => { const [h, m] = hhmm.split(":"); return m === "00" ? `${+h}h` : `${+h}h${m}`; };

  /* ---------- Aberto agora ---------- */
  function agoraEmCuritiba() {
    const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const p = Object.fromEntries(partes.map((x) => [x.type, x.value]));
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    return { dia, minutos: +p.hour * 60 + +p.minute };
  }
  const emMinutos = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };

  function status() {
    const { dia, minutos } = agoraEmCuritiba();
    const hoje = B.horarios[dia];
    if (hoje && minutos >= emMinutos(hoje[0]) && minutos < emMinutos(hoje[1])) {
      return { aberto: true, texto: `<b>Aberto agora</b>, até as ${hora(hoje[1])}` };
    }
    if (hoje && minutos < emMinutos(hoje[0])) {
      return { aberto: false, texto: `<b>Fechado</b>. Abre hoje às ${hora(hoje[0])}` };
    }
    for (let i = 1; i <= 7; i++) {
      const d = (dia + i) % 7;
      if (B.horarios[d]) {
        const quando = i === 1 ? "amanhã" : DIAS[d];
        return { aberto: false, texto: `<b>Fechado</b>. Abre ${quando} às ${hora(B.horarios[d][0])}` };
      }
    }
    return { aberto: false, texto: "<b>Fechado</b>" };
  }
  function pintarStatus() {
    const s = status();
    $$("[data-status]").forEach((el) => { el.innerHTML = s.texto; el.classList.toggle("fechado", !s.aberto); });
  }

  function pintarHorarios() {
    const corpo = $("[data-horarios] tbody");
    if (!corpo) return;
    const { dia } = agoraEmCuritiba();
    const ordem = [1, 2, 3, 4, 5, 6, 0];
    corpo.innerHTML = ordem.map((d) => {
      const h = B.horarios[d];
      const nome = DIAS[d][0].toUpperCase() + DIAS[d].slice(1);
      const valor = h ? `${hora(h[0])} às ${hora(h[1])}` : "Fechado";
      const hoje = d === dia;
      return `<tr class="${hoje ? "hoje" : ""}"><th scope="row">${nome}${hoje ? " (hoje)" : ""}</th><td>${valor}</td></tr>`;
    }).join("");
  }

  /* ---------- Pedido ---------- */
  const CHAVE = "batel-pedido";
  const itensPorId = new Map();
  B.cardapio.forEach((cat) => cat.grupos.forEach((g) => g.itens.forEach((it) => {
    it.id = slug(`${cat.id}-${it.nome}`);
    itensPorId.set(it.id, it);
  })));
  let pedido = {};
  try { pedido = JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { pedido = {}; }
  Object.keys(pedido).forEach((id) => { if (!itensPorId.has(id) || !(pedido[id] > 0)) delete pedido[id]; });

  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(pedido)); } catch {} };
  const linhas = () => Object.entries(pedido).map(([id, q]) => ({ item: itensPorId.get(id), q }));
  const contagem = () => linhas().reduce((n, l) => n + l.q, 0);
  const total = () => linhas().reduce((t, l) => t + (l.item.preco || 0) * l.q, 0);
  const temSemPreco = () => linhas().some((l) => l.item.preco == null);

  function mudar(id, delta) {
    const q = Math.max(0, (pedido[id] || 0) + delta);
    if (q) pedido[id] = q; else delete pedido[id];
    salvar();
    atualizarPedido(delta > 0);
  }

  function controleQtd(id, nome) {
    const q = pedido[id] || 0;
    if (!q) {
      return `<button class="icone adicionar" type="button" data-mais="${id}" aria-label="Adicionar ${nome} ao pedido"><svg aria-hidden="true"><use href="#i-mais"/></svg></button>`;
    }
    return `<span class="quantidade">
      <button class="icone" type="button" data-menos="${id}" aria-label="Tirar um ${nome}"><svg aria-hidden="true"><use href="#i-menos"/></svg></button>
      <span class="qtd" aria-label="${q} no pedido">${q}</span>
      <button class="icone" type="button" data-mais="${id}" aria-label="Mais um ${nome}"><svg aria-hidden="true"><use href="#i-mais"/></svg></button>
    </span>`;
  }

  const precoHtml = (p) => p == null ? `<span class="item-preco sem">a confirmar</span>` : `<span class="item-preco">${real.format(p)}</span>`;

  /* ---------- Cardápio ---------- */
  function montarCardapio() {
    const abas = $("[data-abas]");
    const paineis = $("[data-paineis]");
    if (B.precosProvisorios) $("[data-aviso-precos]").hidden = false;

    abas.innerHTML = B.cardapio.map((c, i) =>
      `<button class="aba" type="button" role="tab" id="aba-${c.id}" aria-controls="painel-${c.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${c.nome}</button>`
    ).join("");

    paineis.innerHTML = B.cardapio.map((c, i) => `
      <div class="painel" role="tabpanel" id="painel-${c.id}" aria-labelledby="aba-${c.id}" ${i === 0 ? "" : "hidden"}>
        ${c.grupos.map((g) => `
          <div class="grupo">
            <h3>${g.nome}</h3>
            ${g.nota ? `<p class="grupo-nota">${g.nota}</p>` : ""}
            <ul class="itens">
              ${g.itens.map((it) => `
                <li class="item">
                  <div>
                    <div class="item-linha"><span class="item-nome">${it.nome}</span><span class="item-pontos"></span>${precoHtml(it.preco)}</div>
                    ${it.desc ? `<span class="item-desc">${it.desc}</span>` : ""}
                  </div>
                  <div data-controle="${it.id}">${controleQtd(it.id, it.nome)}</div>
                </li>`).join("")}
            </ul>
          </div>`).join("")}
      </div>`).join("");

    const botoes = $$(".aba", abas);
    const escolher = (aba, foco) => {
      botoes.forEach((b) => {
        const sel = b === aba;
        b.setAttribute("aria-selected", sel);
        b.tabIndex = sel ? 0 : -1;
        $("#" + b.getAttribute("aria-controls")).hidden = !sel;
      });
      if (foco) aba.focus();
      aba.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    abas.addEventListener("click", (e) => { const b = e.target.closest(".aba"); if (b) escolher(b); });
    abas.addEventListener("keydown", (e) => {
      const i = botoes.indexOf(document.activeElement);
      if (i < 0) return;
      const alvo = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: botoes.length - 1 }[e.key];
      if (alvo === undefined) return;
      e.preventDefault();
      escolher(botoes[(alvo + botoes.length) % botoes.length], true);
    });

    document.addEventListener("click", (e) => {
      const mais = e.target.closest("[data-mais]");
      const menos = e.target.closest("[data-menos]");
      if (!mais && !menos) return;
      const id = (mais || menos).dataset.mais || (mais || menos).dataset.menos;
      const noDialogo = !!e.target.closest("[data-controle-dialogo]");
      mudar(id, mais ? 1 : -1);
      // o controle é redesenhado: devolve o foco ao botão equivalente
      const ctrl = $(noDialogo ? `[data-controle-dialogo="${id}"]` : `[data-controle="${id}"]`);
      const alvo = ctrl && ($(mais ? `[data-mais="${id}"]` : `[data-menos="${id}"]`, ctrl) || $("button", ctrl));
      if (alvo) alvo.focus();
      else if (noDialogo) $("[data-pedido] .icone").focus();
    });
  }

  /* ---------- Pedido: janela ---------- */
  const dialogo = $("[data-pedido]");
  const flutuante = $("[data-abrir-pedido]");

  function atualizarPedido(adicionou) {
    $$("[data-controle]").forEach((el) => {
      const it = itensPorId.get(el.dataset.controle);
      el.innerHTML = controleQtd(it.id, it.nome);
    });
    const n = contagem();
    flutuante.hidden = n === 0;
    mostrarIrEncomenda();
    const semTotal = total() === 0;
    $("[data-pedido-resumo]").textContent = `${n} ${n === 1 ? "item" : "itens"}${semTotal ? "" : ", " + real.format(total())}`;
    if (adicionou && n) { flutuante.classList.remove("pulou"); void flutuante.offsetWidth; flutuante.classList.add("pulou"); }

    const lista = $("[data-pedido-itens]");
    lista.innerHTML = linhas().map(({ item, q }) => `
      <li>
        <div><span class="item-nome">${item.nome}</span><br>${item.preco == null ? `<span class="item-preco">preço a confirmar</span>` : `<span class="item-preco">${q} × ${real.format(item.preco)}</span>`}</div>
        <div data-controle-dialogo="${item.id}">${controleQtd(item.id, item.nome)}</div>
      </li>`).join("");
    $("[data-pedido-vazio]").hidden = n > 0;
    $("[data-pedido-total]").textContent = real.format(total());
    $("[data-pedido-obs]").hidden = !temSemPreco();
    $("[data-form-pedido]").hidden = n === 0;
  }

  flutuante.addEventListener("click", () => dialogo.showModal());
  dialogo.addEventListener("click", (e) => { if (e.target === dialogo) dialogo.close(); });
  $("[data-limpar-pedido]").addEventListener("click", () => { pedido = {}; salvar(); atualizarPedido(); dialogo.close(); });

  function erroCampo(input, msgEl, mostrar) {
    input.setAttribute("aria-invalid", mostrar ? "true" : "false");
    msgEl.hidden = !mostrar;
  }

  $("[data-form-pedido]").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const nome = f.nome.value.trim();
    erroCampo(f.nome, $("#pe-nome-erro"), !nome);
    if (!nome) { f.nome.focus(); return; }
    const msg = [
      "Olá! Quero fazer um pedido para retirada:",
      ...linhas().map(({ item, q }) => `${q}× ${item.nome}${item.preco == null ? "" : ` (${real.format(item.preco * q)})`}`),
      "",
      `Total estimado: ${real.format(total())}${temSemPreco() ? " + itens a confirmar" : ""}`,
      `Nome: ${nome}`,
      f.hora.value ? `Retirada às ${hora(f.hora.value)}` : "Retirada: assim que estiver pronto",
    ].join("\n");
    window.open(whatsUrl(msg), "_blank", "noopener");
  });

  /* ---------- Coffee break ---------- */
  function montarCoffee() {
    const f = $("[data-form-coffee]");
    $("[data-pacotes]").innerHTML = B.coffeeBreak.map((p, i) => `
      <label class="pacote">
        <input type="radio" name="pacote" value="${p.id}" ${i === 1 ? "checked" : ""}>
        <span class="pacote-nome">${p.nome}</span>
        <span class="pacote-preco">${real.format(p.preco)}<small>por pessoa</small></span>
      </label>`).join("");
    f.data.min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);

    const calc = () => {
      const p = B.coffeeBreak.find((x) => x.id === f.pacote.value);
      const n = Math.max(0, Math.floor(+f.pessoas.value || 0));
      $("[data-cb-total]").textContent = real.format(p.preco * n);
      $("[data-cb-conta]").textContent = `${n} ${n === 1 ? "pessoa" : "pessoas"} × ${real.format(p.preco)}, pacote ${p.nome}. Valor final no orçamento.`;
      return { p, n };
    };
    f.addEventListener("input", calc);
    calc();

    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const { p, n } = calc();
      erroCampo(f.data, $("#cb-data-erro"), !f.data.value);
      if (!f.data.value) { f.data.focus(); return; }
      const data = f.data.value.split("-").reverse().join("/");
      const msg = [
        "Olá! Quero um orçamento de coffee break:",
        `Pacote ${p.nome}, ${n} pessoas`,
        `Dia ${data}${f.hora.value ? `, às ${hora(f.hora.value)}` : ""}`,
        `Valor estimado: ${real.format(p.preco * n)}`,
        f.empresa.value.trim() ? `Empresa: ${f.empresa.value.trim()}` : "",
        "Podem me mandar o cardápio completo do pacote?",
      ].filter(Boolean).join("\n");
      window.open(whatsUrl(msg), "_blank", "noopener");
    });
  }

  /* ---------- Encomendas de festa ---------- */
  const festaPorId = new Map();
  B.festa.forEach((g) => g.itens.forEach((it) => { it.id = slug("festa-" + it.nome); festaPorId.set(it.id, it); }));
  const CHAVE_FESTA = "batel-encomenda";
  let encomenda = {};
  try { encomenda = JSON.parse(localStorage.getItem(CHAVE_FESTA)) || {}; } catch { encomenda = {}; }
  Object.keys(encomenda).forEach((id) => { if (!festaPorId.has(id) || !(encomenda[id] > 0)) delete encomenda[id]; });
  const salvarFesta = () => { try { localStorage.setItem(CHAVE_FESTA, JSON.stringify(encomenda)); } catch {} };

  const unidadeDe = (it) => (it.metro ? "m" : "un.");
  const qtdTexto = (it, q) => (it.metro ? `${q} m` : `${q}`);
  function valorFesta(it, q) {
    if (it.metro) return q * it.metro;
    if (it.peca) return q * it.peca;
    if (it.cento && q >= 100) return Math.floor(q / 100) * it.cento + (q % 100) * it.unidade;
    return q * it.unidade;
  }
  function precoFesta(it) {
    if (it.metro) return `${real.format(it.metro)} o metro`;
    if (it.peca) return real.format(it.peca);
    if (it.cento) return `${real.format(it.cento)} o cento, ${real.format(it.unidade)} a unidade`;
    return `${real.format(it.unidade)} a unidade`;
  }
  const linhasFesta = () => Object.entries(encomenda).map(([id, q]) => ({ it: festaPorId.get(id), q }));
  const totalFesta = () => linhasFesta().reduce((t, l) => t + valorFesta(l.it, l.q), 0);

  function controleFesta(it) {
    const q = encomenda[it.id] || 0;
    if (!q) {
      return `<button class="icone adicionar" type="button" data-fmais="${it.id}" aria-label="Adicionar ${it.nome} à encomenda"><svg aria-hidden="true"><use href="#i-mais"/></svg></button>`;
    }
    return `<span class="quantidade">
      <button class="icone" type="button" data-fmenos="${it.id}" aria-label="Menos ${it.nome}"><svg aria-hidden="true"><use href="#i-menos"/></svg></button>
      <input class="qtd-campo" type="number" inputmode="numeric" min="0" step="1" value="${q}" data-fqtd="${it.id}" aria-label="Quantidade de ${it.nome}, em ${it.metro ? "metros" : "unidades"}">
      <span class="qtd-unidade" aria-hidden="true">${unidadeDe(it)}</span>
      <button class="icone" type="button" data-fmais="${it.id}" aria-label="Mais ${it.nome}"><svg aria-hidden="true"><use href="#i-mais"/></svg></button>
    </span>`;
  }

  const irEncomenda = $("[data-ir-encomenda]");
  let resumoVisivel = false;

  function atualizarFesta(foco) {
    $$("[data-fcontrole]").forEach((el) => { el.innerHTML = controleFesta(festaPorId.get(el.dataset.fcontrole)); });
    const ls = linhasFesta();
    $("[data-encomenda-itens]").innerHTML = ls.map(({ it, q }) => `
      <li><div><span class="item-nome">${it.nome}</span><br><span class="item-preco">${qtdTexto(it, q)}${it.metro ? "" : " un."}</span></div><span class="item-preco">${real.format(valorFesta(it, q))}</span></li>`).join("");
    $("[data-encomenda-vazia]").hidden = ls.length > 0;
    $("[data-encomenda-total-linha]").hidden = ls.length === 0;
    $("[data-encomenda-total]").textContent = real.format(totalFesta());
    $("[data-encomenda-resumo]").textContent = real.format(totalFesta());
    mostrarIrEncomenda();
    if (foco) {
      const [tipo, id] = foco;
      const ctrl = $(`[data-fcontrole="${id}"]`);
      const alvo = ctrl && ($(`[data-${tipo}="${id}"]`, ctrl) || $("button", ctrl));
      if (alvo) alvo.focus();
    }
  }
  // os botões flutuantes somem enquanto o resumo da encomenda está na tela, para não cobri-lo
  function mostrarIrEncomenda() {
    flutuante.hidden = contagem() === 0 || resumoVisivel;
    irEncomenda.hidden = linhasFesta().length === 0 || resumoVisivel;
    irEncomenda.classList.toggle("empilhado", !flutuante.hidden);
  }
  function mudarFesta(id, q) {
    q = Math.max(0, Math.floor(q) || 0);
    if (q) encomenda[id] = q; else delete encomenda[id];
    salvarFesta();
  }

  function montarEncomendas() {
    $("[data-festa]").innerHTML = B.festa.map((g) => `
      <div class="grupo">
        <h3>${g.nome}</h3>
        <ul class="itens">
          ${g.itens.map((it) => `
            <li class="item item-festa">
              <div>
                <span class="item-nome">${it.nome}</span>
                ${it.sabores ? `<span class="item-desc">${it.sabores}</span>` : ""}
                <span class="item-preco-festa">${precoFesta(it)}</span>
              </div>
              <div data-fcontrole="${it.id}"></div>
            </li>`).join("")}
        </ul>
        ${g.nota ? `<p class="grupo-nota">${g.nota}</p>` : ""}
      </div>`).join("");

    const festa = $("[data-festa]");
    festa.addEventListener("click", (e) => {
      const mais = e.target.closest("[data-fmais]");
      const menos = e.target.closest("[data-fmenos]");
      if (!mais && !menos) return;
      const id = mais ? mais.dataset.fmais : menos.dataset.fmenos;
      const it = festaPorId.get(id);
      const atual = encomenda[id] || 0;
      // ao diminuir, volta para o múltiplo de passo anterior
      const novo = mais ? Math.floor(atual / it.passo) * it.passo + it.passo : Math.ceil(atual / it.passo) * it.passo - it.passo;
      mudarFesta(id, novo);
      atualizarFesta([mais ? "fmais" : "fmenos", id]);
    });
    festa.addEventListener("change", (e) => {
      const campo = e.target.closest("[data-fqtd]");
      if (!campo) return;
      mudarFesta(campo.dataset.fqtd, +campo.value);
      atualizarFesta(["fqtd", campo.dataset.fqtd]);
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([en]) => { resumoVisivel = en.isIntersecting; mostrarIrEncomenda(); }, { threshold: 0 }).observe($("#sua-encomenda"));
    }

    const f = $("[data-form-encomenda]");
    f.data.min = new Date(Date.now() + 864e5).toISOString().slice(0, 10);
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const ls = linhasFesta();
      const obs = f.obs.value.trim();
      const nome = f.nome.value.trim();
      const vazia = ls.length === 0 && !obs;
      $("#en-vazia-erro").hidden = !vazia;
      erroCampo(f.data, $("#en-data-erro"), !f.data.value);
      erroCampo(f.nome, $("#en-nome-erro"), !nome);
      if (vazia) { f.obs.focus(); return; }
      if (!f.data.value) { f.data.focus(); return; }
      if (!nome) { f.nome.focus(); return; }
      const data = f.data.value.split("-").reverse().join("/");
      const msg = [
        "Olá! Quero fazer uma encomenda:",
        ...ls.map(({ it, q }) => `${it.metro ? `${q} m de` : `${q}`} ${it.nome} (${real.format(valorFesta(it, q))})`),
        ls.length ? `Valor estimado: ${real.format(totalFesta())}` : "",
        `Retirada dia ${data}${f.hora.value ? `, às ${hora(f.hora.value)}` : ""}`,
        `Nome: ${nome}`,
        obs ? `Observações: ${obs}` : "",
      ].filter(Boolean).join("\n");
      window.open(whatsUrl(msg), "_blank", "noopener");
    });
    atualizarFesta();
  }

  /* ---------- Links simples de WhatsApp ---------- */
  $$("[data-whats-simples]").forEach((a) => { a.href = whatsUrl("Olá! Vim pelo site da Batel La Patisserie."); a.target = "_blank"; a.rel = "noopener"; });

  montarCardapio();
  montarCoffee();
  montarEncomendas();
  pintarStatus();
  pintarHorarios();
  atualizarPedido();
  setInterval(pintarStatus, 60e3);
})();
