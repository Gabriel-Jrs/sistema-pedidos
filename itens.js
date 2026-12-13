/* Página 1 (index.html): cadastrar, editar e excluir itens */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var itens = Dados.itens(), editId = null, foto = null;

  function lista() {
    var l = $("lista"); l.textContent = "";
    if (!itens.length) l.appendChild(Dados.el("div", "empty", "Nenhum item cadastrado."));
    itens.forEach(function (it) {
      var r = Dados.el("div", "row");
      r.appendChild(Dados.imagem(it, "thumb"));
      var n = Dados.el("div", "n");
      n.appendChild(Dados.el("b", "", it.nome));
      n.appendChild(Dados.el("small", "", Dados.brl(it.preco)));
      r.appendChild(n);

      var ed = Dados.el("button", "sm", "Editar");
      ed.onclick = function () { editar(it); };
      var dl = Dados.el("button", "sm del", "Excluir");
      dl.onclick = function () {
        if (dl.dataset.certeza) {
          itens = itens.filter(function (x) { return x.id !== it.id; });
          Dados.salvarItens(itens);
          var p = Dados.pedido(); delete p[it.id]; Dados.salvarPedido(p);
          lista();
        } else { dl.dataset.certeza = 1; dl.textContent = "Confirmar?"; }
      };
      r.appendChild(ed); r.appendChild(dl);
      l.appendChild(r);
    });
  }

  function editar(it) {
    editId = it.id; foto = it.foto;
    $("nome").value = it.nome; $("preco").value = it.preco; $("foto").value = "";
    $("formTitulo").textContent = "Editar item";
    $("salvar").textContent = "Salvar alterações";
    $("cancelarEdicao").classList.remove("hide");
    window.scrollTo(0, 0);
  }
  function limpar() {
    editId = null; foto = null; $("f").reset();
    $("formTitulo").textContent = "Novo item";
    $("salvar").textContent = "Adicionar item";
    $("cancelarEdicao").classList.add("hide");
  }
  $("cancelarEdicao").onclick = limpar;

  /* reduz a foto para não encher a memória do aparelho */
  $("foto").onchange = function () {
    var arq = this.files[0]; if (!arq) return;
    var rd = new FileReader();
    rd.onload = function () {
      var im = new Image();
      im.onload = function () {
        var s = Math.min(1, 480 / Math.max(im.width, im.height));
        var cv = document.createElement("canvas");
        cv.width = Math.round(im.width * s); cv.height = Math.round(im.height * s);
        cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
        foto = cv.toDataURL("image/jpeg", 0.75);
      };
      im.src = rd.result;
    };
    rd.readAsDataURL(arq);
  };

  $("f").onsubmit = function (e) {
    e.preventDefault();
    var nome = $("nome").value.trim(), preco = parseFloat($("preco").value);
    if (!nome || isNaN(preco)) return;
    if (editId) {
      var it = itens.find(function (x) { return x.id === editId; });
      if (it) { it.nome = nome; it.preco = preco; it.foto = foto || ""; }
    } else {
      itens.push({ id: "i" + Date.now(), nome: nome, preco: preco, foto: foto || "" });
    }
    Dados.salvarItens(itens);
    limpar(); lista();
  };

  lista();
})();
