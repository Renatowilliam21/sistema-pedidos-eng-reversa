/**
 * PADRÃO FACTORY (Factory Method simplificado)
 * Único lugar do sistema que sabe QUAL classe de produto instanciar.
 * Para criar um produto novo: crie a classe e registre uma linha abaixo.
 * Nenhum outro arquivo precisa mudar.
 */
class ProdutoFactory {
  static #tipos = {
    pastel: Pastel,
    caldo: Caldo,
    refrigerante: Refrigerante,
    suco: Suco,
  };

  static criar(tipo) {
    const Classe = ProdutoFactory.#tipos[tipo];
    if (!Classe) {
      throw new Error(`Produto desconhecido: ${tipo}`);
    }
    return new Classe();
  }

  static tiposDisponiveis() {
    return Object.keys(ProdutoFactory.#tipos);
  }
}
