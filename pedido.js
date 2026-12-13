/* Página 2 (pedido.html): montar o pedido do cliente */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var itens = Dados.itens(), pedido = Dados.pedido(), confirmando = false;

  function cardapio() {
    var m = $("cardapio"); m.textContent = "";
    if (!itens.length) {
      m.className = "";
      m.appendChild(Dados.el("div", "empty", "Nenhum item ainda. Cadastre na página Itens."));
      return;
    }
    m.className = "grid";
    itens.forEach(function (it) {
      var b = Dados.el("button", "item"); b.type = "button";
      b.appendChild(Dados.imagem(it, "ph"));
      var t = Dados.el("div", "t");
      t.appendChild(Dados.el("b", "", it.nome));
      t.appendChild(Dados.el("span", "price", Dados.brl(it.preco)));
      b.appendChild(t);
      b.onclick = function () { pedido[it.id] = (pedido[it.id] || 0) + 1; confirmando = false; carrinho(); };
      m.appendChild(b);
    });
  }

  function carrinho() {
    Dados.salvarPedido(pedido);
    var c = $("carrinho"); c.textContent = "";
    var ls = Dados.linhas(), n = 0;
    if (!ls.length) c.appendChild(Dados.el("div", "empty", "Pedido vazio. Toque num item acima para adicionar."));

    ls.forEach(function (l) {
      n += l.qtd;
      var r = Dados.el("div", "row");
      r.appendChild(Dados.imagem(l.item, "thumb"));
      var nm = Dados.el("div", "n");
      nm.appendChild(Dados.el("b", "", l.item.nome));
      nm.appendChild(Dados.el("small", "", Dados.brl(l.item.preco) + " cada"));
      r.appendChild(nm);

      var q = Dados.el("div", "qty");
      var menos = Dados.el("button", "", "−"); menos.type = "button";
      menos.setAttribute("aria-label", "Diminuir " + l.item.nome);
      menos.onclick = function () { pedido[l.item.id]--; if (pedido[l.item.id] <= 0) delete pedido[l.item.id]; carrinho(); };
      var mais = Dados.el("button", "", "+"); mais.type = "button";
      mais.setAttribute("aria-label", "Aumentar " + l.item.nome);
      mais.onclick = function () { pedido[l.item.id]++; carrinho(); };
      q.appendChild(menos); q.appendChild(Dados.el("b", "", String(l.qtd))); q.appendChild(mais);
      r.appendChild(q);
      c.appendChild(r);
    });

    if (confirmando && ls.length) {
      var cf = Dados.el("div", "confirm");
      cf.appendChild(Dados.el("span", "", "Apagar todo o pedido?"));
      var sim = Dados.el("button", "sm del", "Sim, cancelar");
      sim.onclick = function () { pedido = {}; confirmando = false; carrinho(); };
      var nao = Dados.el("button", "sm", "Voltar");
      nao.onclick = function () { confirmando = false; carrinho(); };
      cf.appendChild(sim); cf.appendChild(nao);
      c.appendChild(cf);
    }

    $("qtdTotal").textContent = n + (n === 1 ? " item" : " itens");
    $("valorTotal").textContent = Dados.brl(Dados.total());
    $("finalizar").disabled = !ls.length;
    $("cancelar").disabled = !ls.length;
  }

  $("cancelar").onclick = function () { confirmando = true; carrinho(); };
  $("finalizar").onclick = function () { location.href = "resumo.html"; };

  cardapio(); carrinho();
})();
