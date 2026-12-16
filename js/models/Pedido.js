/** Pedido em andamento. Única fonte da verdade para o subtotal (substitui total + calcularTotal duplicados). */
class Pedido {
  constructor() {
    this.itens = [];
  }

  adicionarItem(item) {
    this.itens.push(item);
  }

  removerUltimo() {
    return this.itens.pop();
  }

  calcularSubtotal() {
    return this.itens.reduce((soma, item) => soma + item.subtotal, 0);
  }

  estaVazio() {
    return this.itens.length === 0;
  }

  limpar() {
    this.itens = [];
  }
}
