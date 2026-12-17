/**
 * MODELO: Pedido
 * Coleção de itens. Concentra a regra "total = soma dos subtotais",
 * que antes existia duplicada (atualizarLista e calcularTotal).
 */
class Pedido {
  #itens = [];

  get itens() {
    return [...this.#itens]; // cópia: ninguém altera a lista por fora
  }

  get total() {
    return this.#itens.reduce((soma, item) => soma + item.subtotal, 0);
  }

  estaVazio() {
    return this.#itens.length === 0;
  }

  adicionarItem(item) {
    this.#itens.push(item);
  }

  removerUltimo() {
    return this.#itens.pop();
  }

  limpar() {
    this.#itens = [];
  }
}
