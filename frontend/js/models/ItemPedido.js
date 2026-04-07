//Camada de Domínio (models): associa um Produto à quantidade escolhida e calcula seu subtotal.
export class ItemPedido {
  constructor(produto, quantidade) {
    this.produto = produto;
    this.quantidade = Number(quantidade);
  }

  calcularSubtotal() {
    return this.produto.precoUnitario * this.quantidade;
  }
}