/* Página 3 (resumo.html): total e lista do que foi pedido */
(function () {
  var lista = document.getElementById("lista");
  var ls = Dados.linhas();

  if (!ls.length) lista.appendChild(Dados.el("div", "empty", "Nenhum item no pedido."));
  ls.forEach(function (l) {
    var linha = Dados.el("div", "l");
    linha.appendChild(Dados.el("span", "q", l.qtd + "×"));
    var d = Dados.el("div", "d");
    d.appendChild(Dados.el("b", "", l.item.nome));
    d.appendChild(Dados.el("small", "", Dados.brl(l.item.preco) + " cada"));
    linha.appendChild(d);
    linha.appendChild(Dados.el("b", "", Dados.brl(l.item.preco * l.qtd)));
    lista.appendChild(linha);
  });
  document.getElementById("total").textContent = Dados.brl(Dados.total());

  document.getElementById("novo").onclick = function () {
    Dados.salvarPedido({});
    location.href = "pedido.html";
  };
})();
