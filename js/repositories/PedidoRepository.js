class PedidoRepository {
  static #instancia = null;

  constructor() {
    if (PedidoRepository.#instancia) {
      throw new Error("Use PedidoRepository.getInstance()");
    }
  }

  static getInstance() {
    if (!PedidoRepository.#instancia) {
      PedidoRepository.#instancia = new PedidoRepository();
    }
    return PedidoRepository.#instancia;
  }

  salvarTotal(total) {
    this.#gravar("total", total);
  }

  salvarUltimoPedido(totalFinal) {
    this.#gravar("ultimoPedido", totalFinal);
  }

  #gravar(chave, valor) {
    try {
      localStorage.setItem(chave, valor);
    } catch (erro) {
      console.warn("Não foi possível salvar no localStorage:", erro);
    }
  }
}
