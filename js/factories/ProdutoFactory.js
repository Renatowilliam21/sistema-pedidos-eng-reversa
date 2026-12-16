class ProdutoFactory {
  static #tipos = {
    pastel: Pastel,
    caldo: Caldo,
    refrigerante: Refrigerante,
    suco: Suco
  };

  static criar(tipo) {
    const Classe = ProdutoFactory.#tipos[tipo];
    if (!Classe) {
      throw new Error("Produto desconhecido: " + tipo);
    }
    return new Classe();
  }
}