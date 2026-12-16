/**
 * Singleton: único ponto de acesso à persistência (localStorage).
 * Mantém as mesmas chaves do sistema original: "total" e "ultimoPedido".
 */
class PedidoRepository {
  constructor() {
    if (PedidoRepository._instancia) {
      throw new Error("Use PedidoRepository.getInstance()");
    }
    this.CHAVE_TOTAL = "total";
    this.CHAVE_ULTIMO_PEDIDO = "ultimoPedido";
  }

  static getInstance() {
    if (!PedidoRepository._instancia) {
      PedidoRepository._instancia = new PedidoRepository();
    }
    return PedidoRepository._instancia;
  }

  salvarTotal(total) {
    this._gravar(this.CHAVE_TOTAL, total);
  }

  salvarUltimoPedido(valor) {
    this._gravar(this.CHAVE_ULTIMO_PEDIDO, valor);
  }

  _gravar(chave, valor) {
    try {
      localStorage.setItem(chave, valor);
    } catch (e) {
      // armazenamento indisponível (modo privado, cota cheia): o sistema segue funcionando
      console.warn("Não foi possível persistir " + chave, e);
    }
  }
}
PedidoRepository._instancia = null;
