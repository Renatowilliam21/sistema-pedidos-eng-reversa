/**
 * Factory: cria pedidos e itens de pedido.
 * Centraliza a conversão/validação da quantidade e delega a criação
 * do produto à ProdutoFactory.
 */
const PedidoFactory = {
  criarPedido() {
    return new Pedido();
  },

  criarItem(tipoProduto, qtd) {
    const quantidade = Number(qtd);
    if (!Number.isFinite(quantidade) || quantidade <= 0) {
      throw new Error("Quantidade inválida");
    }
    return new ItemPedido(ProdutoFactory.criar(tipoProduto), quantidade);
  }
};
