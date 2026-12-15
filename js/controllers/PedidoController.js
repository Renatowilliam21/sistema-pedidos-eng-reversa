class PedidoController {
  static #instancia = null;

  constructor() {
    if (PedidoController.#instancia) {
      throw new Error("Use PedidoController.getInstance()");
    }
    this.pedido = PedidoFactory.criarPedido();
    this.repositorio = PedidoRepository.getInstance();
  }

  static getInstance() {
    if (!PedidoController.#instancia) {
      PedidoController.#instancia = new PedidoController();
    }
    return PedidoController.#instancia;
  }

  adicionarItem(tipoProduto, quantidade) {
    const item = PedidoFactory.criarItem(tipoProduto, quantidade);
    this.pedido.adicionarItem(item);
    this.#persistirTotal();
  }

  removerUltimo() {
    this.pedido.removerUltimo();
    this.#persistirTotal();
  }

  finalizar() {
    const totalFinal = CalculadoraPedido.calcularTotalFinal(this.pedido.calcularSubtotal());
    this.repositorio.salvarUltimoPedido(totalFinal);
    this.pedido.limpar();
    this.#persistirTotal();
    return totalFinal;
  }

  getItens() {
    return this.pedido.itens;
  }

  getSubtotal() {
    return this.pedido.calcularSubtotal();
  }

  #persistirTotal() {
    this.repositorio.salvarTotal(this.pedido.calcularSubtotal());
  }
}
