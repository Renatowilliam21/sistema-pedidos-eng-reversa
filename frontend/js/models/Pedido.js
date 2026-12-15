//Camada de Domínio (models): gerencia a lista de itens e centraliza os cálculos de subtotal, desconto, taxa e total final.
export class Pedido {
  constructor() {
    this.itens = [];
  }

  adicionarItem(itemPedido) {
    this.itens.push(itemPedido);
  }

  removerUltimoItem() {
    return this.itens.pop();
  }

  limpar() {
    this.itens = [];
  }

  calcularSubtotalGeral() {
    return this.itens.reduce(
      (acumulador, item) => acumulador + item.calcularSubtotal(),
      0
    );
  }

  calcularDesconto() {
    const subtotal = this.calcularSubtotalGeral();

    if (subtotal > 100) {
      return subtotal * 0.2;
    }
    if (subtotal > 50) {
      return subtotal * 0.1;
    }
    return 0;
  }

  calcularTaxa() {
    return this.calcularSubtotalGeral() * 0.05;
  }

  calcularTotalFinal() {
    const subtotal = this.calcularSubtotalGeral();
    const desconto = this.calcularDesconto();
    const taxa = this.calcularTaxa();

    return subtotal - desconto + taxa;
  }
}