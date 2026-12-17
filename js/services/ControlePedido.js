/**
 * PADRÃO SINGLETON
 * Garante que exista UM ÚNICO controle e, portanto, UM ÚNICO pedido em
 * andamento em toda a aplicação. Quem precisar dele chama
 * ControlePedido.getInstance(); usar "new" diretamente lança erro.
 *
 * Também é a camada de "serviço": orquestra modelo, cálculo e armazenamento,
 * sem saber nada de HTML.
 */
class ControlePedido {
  static #instancia = null;
  #pedido = new Pedido();

  constructor() {
    if (ControlePedido.#instancia) {
      throw new Error("Use ControlePedido.getInstance()");
    }
  }

  static getInstance() {
    if (!ControlePedido.#instancia) {
      ControlePedido.#instancia = new ControlePedido();
    }
    return ControlePedido.#instancia;
  }

  get itens() {
    return this.#pedido.itens;
  }

  get total() {
    return this.#pedido.total;
  }

  adicionarItem(tipoProduto, quantidade) {
    const qtd = Number(quantidade);
    if (!Number.isInteger(qtd) || qtd <= 0) {
      throw new Error("Quantidade inválida");
    }

    const produto = ProdutoFactory.criar(tipoProduto); // Factory em ação
    this.#pedido.adicionarItem(new ItemPedido(produto, qtd));
    Armazenamento.salvarTotal(this.total);
  }

  removerUltimo() {
    this.#pedido.removerUltimo();
    Armazenamento.salvarTotal(this.total);
  }

  finalizar() {
    if (this.#pedido.estaVazio()) {
      throw new Error("Adicione pelo menos um item ao pedido");
    }

    const resumo = CalculadoraPedido.calcularResumo(this.total);
    Armazenamento.salvarUltimoPedido(resumo.totalFinal);
    this.#pedido.limpar();
    return resumo;
  }
}
