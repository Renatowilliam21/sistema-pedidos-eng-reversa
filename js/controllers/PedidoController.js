/**
 * Singleton: controla o pedido em andamento.
 * Garante uma única instância (e, portanto, um único pedido) na aplicação
 * e orquestra view, factory, calculadora e repositório.
 */
class PedidoController {
  constructor() {
    if (PedidoController._instancia) {
      throw new Error("Use PedidoController.getInstance()");
    }
    this.pedido = PedidoFactory.criarPedido();
    this.view = new PedidoView();
    this.repositorio = PedidoRepository.getInstance();
  }

  static getInstance() {
    if (!PedidoController._instancia) {
      PedidoController._instancia = new PedidoController();
    }
    return PedidoController._instancia;
  }

  adicionar() {
    const { produto, qtd } = this.view.lerFormulario();

    let item;
    try {
      item = PedidoFactory.criarItem(produto, qtd);
    } catch (erro) {
      this.view.mostrarMensagem(erro.message);
      return false; // o original não interrompia aqui e adicionava item inválido
    }

    this.pedido.adicionarItem(item);
    this._atualizarTela();
    return true;
  }

  removerUltimo() {
    this.pedido.removerUltimo();
    this._atualizarTela();
  }

  finalizar() {
    if (this.pedido.estaVazio()) {
      this.view.mostrarMensagem("Adicione ao menos um item ao pedido");
      return null;
    }

    const totalFinal = CalculadoraPedido.calcularTotalFinal(this.pedido.total());

    this.view.mostrarMensagem("Total final: " + totalFinal.toFixed(2));
    this.repositorio.salvarUltimoPedido(totalFinal);

    this.pedido.limpar();
    this._atualizarTela();
    return totalFinal;
  }

  _atualizarTela() {
    const total = this.pedido.total();
    this.view.renderizar(this.pedido.getItens(), total);
    this.repositorio.salvarTotal(total);
  }
}
PedidoController._instancia = null;
