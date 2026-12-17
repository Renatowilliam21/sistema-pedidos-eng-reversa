/**
 * INFRAESTRUTURA: Armazenamento
 * Único ponto de acesso ao localStorage. As chaves ("total" e "ultimoPedido")
 * são as mesmas do sistema original, então nada muda para quem já usava.
 */
class Armazenamento {
  static salvarTotal(valor) {
    localStorage.setItem("total", valor);
  }

  static salvarUltimoPedido(valor) {
    localStorage.setItem("ultimoPedido", valor);
  }
}
