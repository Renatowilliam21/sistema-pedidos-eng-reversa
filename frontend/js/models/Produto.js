// Camada de Domínio (models): representa um item do cardápio com nome e preço unitário.
export class Produto {
  constructor(nome, precoUnitario) {
    this.nome = nome;
    this.precoUnitario = precoUnitario;
  }
}