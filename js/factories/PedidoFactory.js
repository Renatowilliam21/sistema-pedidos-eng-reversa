class PedidoFactory {
  static criarPedido() {
    return new Pedido();
  }

  static criarItem(tipoProduto, quantidade) {
    const qtd = Number(quantidade);

    if (!Number.isInteger(qtd) || qtd <= 0) {
      throw new Error("Quantidade inválida");
    }

    const produto = ProdutoFactory.criar(tipoProduto);
    return new ItemPedido(produto, qtd);
  }
}