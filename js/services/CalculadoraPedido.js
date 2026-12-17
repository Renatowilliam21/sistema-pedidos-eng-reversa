/**
 * SERVIÇO: CalculadoraPedido
 * Regras de negócio de desconto e taxa, sem nenhuma dependência de tela.
 * Os "números mágicos" (100, 50, 0.2, 0.1, 0.05) viraram constantes nomeadas.
 */
class CalculadoraPedido {
  // Faixas de desconto, da maior para a menor.
  static FAIXAS_DESCONTO = [
    { acima: 100, percentual: 0.2 },
    { acima: 50, percentual: 0.1 },
  ];

  static PERCENTUAL_TAXA = 0.05;

  static calcularDesconto(total) {
    const faixa = CalculadoraPedido.FAIXAS_DESCONTO.find((f) => total > f.acima);
    return faixa ? total * faixa.percentual : 0;
  }

  static calcularTaxa(total) {
    return total * CalculadoraPedido.PERCENTUAL_TAXA;
  }

  static calcularResumo(total) {
    const desconto = CalculadoraPedido.calcularDesconto(total);
    const taxa = CalculadoraPedido.calcularTaxa(total);
    return { total, desconto, taxa, totalFinal: total - desconto + taxa };
  }
}
