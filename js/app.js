/**
 * PONTO DE ENTRADA
 * Liga a interface (PedidoView) ao controle (ControlePedido).
 * Substitui os onclick="..." que ficavam dentro do HTML.
 */
document.addEventListener("DOMContentLoaded", () => {
  const view = new PedidoView();
  const controle = ControlePedido.getInstance();

  const produtos = ProdutoFactory.tiposDisponiveis().map((tipo) => ({
    tipo,
    nome: ProdutoFactory.criar(tipo).nome,
  }));
  view.preencherProdutos(produtos);

  const atualizarTela = () => view.renderizar(controle.itens, controle.total);

  const executar = (acao) => {
    try {
      acao();
    } catch (erro) {
      view.mostrarMensagem(erro.message);
    }
  };

  view.btnAdicionar.addEventListener("click", () =>
    executar(() => {
      const { tipo, quantidade } = view.lerFormulario();
      controle.adicionarItem(tipo, quantidade);
      view.limparQuantidade();
      atualizarTela();
    })
  );

  view.btnRemover.addEventListener("click", () =>
    executar(() => {
      controle.removerUltimo();
      atualizarTela();
    })
  );

  view.btnFinalizar.addEventListener("click", () =>
    executar(() => {
      const resumo = controle.finalizar();
      view.mostrarMensagem("Total final: " + resumo.totalFinal);
      atualizarTela();
    })
  );

  atualizarTela();
});
