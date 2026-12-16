/**
 * Ponto de entrada: liga os botões ao controlador.
 * As funções globais abaixo mantêm a compatibilidade com os nomes originais
 * (adicionar, finalizar, removerUltimo).
 */
function adicionar() {
  return PedidoController.getInstance().adicionar();
}

function finalizar() {
  return PedidoController.getInstance().finalizar();
}

function removerUltimo() {
  return PedidoController.getInstance().removerUltimo();
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-adicionar").addEventListener("click", adicionar);
  document.getElementById("btn-finalizar").addEventListener("click", finalizar);
  document.getElementById("btn-remover").addEventListener("click", removerUltimo);
});
