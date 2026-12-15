//Controlador Principal: orquestra a comunicação entre a interface (PedidoView) e o gerenciador de pedidos (PedidoManager).
import { PedidoManager } from "./js/services/PedidoManager.js";
import { PedidoView } from "./js/ui/PedidoView.js";

const pedidoManager = PedidoManager.getInstance();
const pedidoView = new PedidoView();

function atualizarLista() {
  const itens = pedidoManager.obterItens();
  const total = pedidoManager.obterTotalAtual();
  pedidoView.renderizar(itens, total);
}

function adicionar() {
  const { produto, quantidade } = pedidoView.obterDadosFormulario();
  const qtdNumerica = Number(quantidade);

  if (quantidade === "" || Number.isNaN(qtdNumerica) || qtdNumerica <= 0) {
    pedidoView.exibirAlerta("Quantidade inválida");
    return;
  }

  pedidoManager.adicionarProduto(produto, qtdNumerica);
  atualizarLista();
}

function removerUltimo() {
  pedidoManager.removerUltimo();
  atualizarLista();
}

function limparTudo() {
  pedidoManager.limparPedido();
  atualizarLista();
}

function finalizar() {
  const totalFinal = pedidoManager.finalizarPedido();
  pedidoView.exibirAlerta("Total final: " + totalFinal);
  atualizarLista();
}

function calcularTotal() {
  return pedidoManager.obterTotalAtual();
}

//Exposição global para manter compatibilidade total com os botões (onclick) do HTML original
window.adicionar = adicionar;
window.atualizarLista = atualizarLista;
window.removerUltimo = removerUltimo;
window.limparTudo = limparTudo;
window.finalizar = finalizar;
window.calcularTotal = calcularTotal;