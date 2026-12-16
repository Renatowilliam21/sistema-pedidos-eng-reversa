/**
 * Modelo: coleção de itens de um pedido em andamento.
 * Não conhece DOM, localStorage nem regras de desconto.
 */
class Pedido {
  constructor() {
    this._itens = [];
  }

  adicionarItem(item) {
    this._itens.push(item);
  }

  removerUltimo() {
    return this._itens.pop();
  }

  limpar() {
    this._itens = [];
  }

  getItens() {
    return [...this._itens];
  }

  estaVazio() {
    return this._itens.length === 0;
  }

  // Única fonte de verdade para o total (substitui calcularTotal() duplicada).
  total() {
    return this._itens.reduce((soma, item) => soma + item.subtotal(), 0);
  }
}
