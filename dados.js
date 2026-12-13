/* Funções compartilhadas pelas 3 páginas: guardar itens e pedido no aparelho */
var Dados = (function () {
  var KI = "pedidos-itens-v2", KP = "pedidos-pedido-v2";

  function ler(k) {
    try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }
  function gravar(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function itens() {
    var l = ler(KI);
    if (!l) {
      l = [
        { id: "a1", nome: "Pastel de carne", preco: 8, foto: "" },
        { id: "a2", nome: "Macarrão pastel", preco: 18, foto: "" },
        { id: "a3", nome: "Caldo de cana", preco: 7, foto: "" }
      ];
      gravar(KI, l);
    }
    return l;
  }
  function salvarItens(l) { gravar(KI, l); }

  function pedido() { return ler(KP) || {}; }          // { idDoItem: quantidade }
  function salvarPedido(p) { gravar(KP, p); }

  function linhas() {
    var its = itens(), p = pedido();
    return Object.keys(p).map(function (id) {
      var it = its.find(function (x) { return x.id === id; });
      return it ? { item: it, qtd: p[id] } : null;
    }).filter(Boolean);
  }
  function total() {
    return linhas().reduce(function (s, l) { return s + l.item.preco * l.qtd; }, 0);
  }

  function brl(n) { return n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
  function el(tag, cls, texto) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function imagem(item, cls) {
    var d = el("div", cls);
    if (item.foto) { var i = document.createElement("img"); i.src = item.foto; i.alt = ""; d.appendChild(i); }
    else d.textContent = "🍽";
    return d;
  }

  return { itens: itens, salvarItens: salvarItens, pedido: pedido, salvarPedido: salvarPedido,
           linhas: linhas, total: total, brl: brl, el: el, imagem: imagem };
})();
