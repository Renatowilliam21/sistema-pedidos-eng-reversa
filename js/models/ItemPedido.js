/**
 * MODELO: ItemPedido
 * Um produto + a quantidade pedida. Sabe calcular o próprio subtotal.
 */
class ItemPedido {
  constructor(produto, quantidade) {
    this.produto = produto;
    this.quantidade = quantidade;
  }

  get subtotal() {
    return this.produto.preco * this.quantidade;
  }
}
