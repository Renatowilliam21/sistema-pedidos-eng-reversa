/**
 * Serviço: regras de negócio de desconto e taxa.
 * Funções puras, testáveis sem navegador.
 */
const CalculadoraPedido = {
  // Faixas de desconto, da maior para a menor (total estritamente maior que o limite).
  FAIXAS_DESCONTO: [
    { acimaDe: 100, percentual: 0.2 },
    { acimaDe: 50, percentual: 0.1 }
  ],
  TAXA_SERVICO: 0.05,

  calcularDesconto(total) {
    const faixa = this.FAIXAS_DESCONTO.find(f => total > f.acimaDe);
    return faixa ? total * faixa.percentual : 0;
  },

  calcularTaxa(total) {
    return total * this.TAXA_SERVICO;
  },

  calcularTotalFinal(total) {
    return total - this.calcularDesconto(total) + this.calcularTaxa(total);
  }
};
