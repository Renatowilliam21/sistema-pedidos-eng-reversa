class PedidoView {
  constructor(controller) {
    this.controller = controller;
    this.selectProduto = document.getElementById("produto");
    this.inputQtd = document.getElementById("qtd");
    this.lista = document.getElementById("lista");
    this.total = document.getElementById("total");
  }

  iniciar() {
    document.getElementById("btn-adicionar").addEventListener("click", () => this.aoAdicionar());
    document.getElementById("btn-remover").addEventListener("click", () => this.aoRemoverUltimo());
    document.getElementById("btn-finalizar").addEventListener("click", () => this.aoFinalizar());
    this.renderizar();
  }

  aoAdicionar() {
    try {
      this.controller.adicionarItem(this.selectProduto.value, this.inputQtd.value);
      this.inputQtd.value = "";
      this.renderizar();
    } catch (erro) {
      alert(erro.message);
    }
  }

  aoRemoverUltimo() {
    this.controller.removerUltimo();
    this.renderizar();
  }

  aoFinalizar() {
    const totalFinal = this.controller.finalizar();
    alert("Total final: " + totalFinal.toFixed(2));
    this.renderizar();
  }

  renderizar() {
    this.lista.innerHTML = "";

    this.controller.getItens().forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.produto.nome} | Qtd: ${item.quantidade} | R$ ${item.subtotal}`;
      this.lista.appendChild(li);
    });

    this.total.textContent = this.controller.getSubtotal();
  }
}