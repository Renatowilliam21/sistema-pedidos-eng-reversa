/**
 * Factory: cria produtos a partir do tipo escolhido na tela.
 * O catálogo substitui a cadeia de `if` que existia em adicionar().
 * Para incluir um produto novo basta adicionar uma linha ao catálogo
 * (e uma <option> no HTML).
 */
const ProdutoFactory = {
  CATALOGO: {
    pastel: { nome: "Pastel", preco: 5 },
    caldo: { nome: "Caldo", preco: 7 },
    refrigerante: { nome: "Refrigerante", preco: 4 },
    suco: { nome: "Suco", preco: 6 }
  },

  criar(tipo) {
    const dados = this.CATALOGO[tipo];
    if (!dados) {
      throw new Error("Produto desconhecido: " + tipo);
    }
    return new Produto(tipo, dados.nome, dados.preco);
  },

  tiposDisponiveis() {
    return Object.keys(this.CATALOGO);
  }
};
