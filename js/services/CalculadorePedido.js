class CalculadoraPedido {
  static LIMITE_DESCONTO_ALTO = 100;
  static LIMITE_DESCONTO_MEDIO = 50;
  static DESCONTO_ALTO = 0.2;
  static DESCONTO_MEDIO = 0.1;
  static TAXA_SERVICO = 0.05;

  static calcularDesconto(subtotal) {
    if (subtotal > CalculadoraPedido.LIMITE_DESCONTO_ALTO) {
      return subtotal * CalculadoraPedido.DESCONTO_ALTO;
    }
    if (subtotal > CalculadoraPedido.LIMITE_DESCONTO_MEDIO) {
      return subtotal * CalculadoraPedido.DESCONTO_MEDIO;
    }
    return 0;
  }

  static calcularTaxa(subtotal) {
    return subtotal * CalculadoraPedido.TAXA_SERVICO;
  }

  static calcularTotalFinal(subtotal) {
    return subtotal - CalculadoraPedido.calcularDesconto(subtotal) + CalculadoraPedido.calcularTaxa(subtotal);
  }
}