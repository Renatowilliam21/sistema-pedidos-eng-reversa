/**
 * INTERFACE: PedidoView
 * Só mexe no DOM: lê o formulário, desenha a lista, mostra mensagens.
 * Não contém regra de negócio nem acessa o localStorage.
 */
class PedidoView {
  constructor() {
    this.selectProduto = document.getElementById("produto");
    this.inputQtd = document.getElementById("qtd");
    this.lista = document.getElementById("lista");
    this.spanTotal = document.getElementById("total");

    this.btnAdicionar = document.getElementById("btn-adicionar");
    this.btnRemover = document.getElementById("btn-remover");
    this.btnFinalizar = document.getElementById("btn-finalizar");
  }

  preencherProdutos(produtos) {
    this.selectProduto.innerHTML = "";
    for (const { tipo, nome } of produtos) {
      const opcao = document.createElement("option");
      opcao.value = tipo;
      opcao.textContent = nome;
      this.selectProduto.appendChild(opcao);
    }
  }

  lerFormulario() {
    return {
      tipo: this.selectProduto.value,
      quantidade: this.inputQtd.value,
    };
  }

  limparQuantidade() {
    this.inputQtd.value = "";
  }

  renderizar(itens, total) {
    this.lista.innerHTML = "";
    for (const item of itens) {
      const li = document.createElement("li");
      li.textContent = `${item.produto.nome} | Qtd: ${item.quantidade} | R$ ${item.subtotal}`;
      this.lista.appendChild(li);
    }
    this.spanTotal.textContent = total;
  }

  mostrarMensagem(texto) {
    alert(texto);
  }
}
