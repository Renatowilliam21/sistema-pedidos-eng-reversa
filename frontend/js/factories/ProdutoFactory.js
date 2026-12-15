//Camada de Criação (factories - Padrão Factory): centraliza o catálogo de preços e a instanciação de objetos Produto.
import { Produto } from "../models/Produto.js";

const CATALOGO_PRECOS = {
  pastel: 5,
  caldo: 7,
  refrigerante: 4,
  suco: 6
};

export class ProdutoFactory {
  static criarProduto(tipoProduto) {
    const chave = String(tipoProduto).trim().toLowerCase();
    const preco = Object.hasOwn(CATALOGO_PRECOS, chave)
      ? CATALOGO_PRECOS[chave]
      : 0;

    return new Produto(tipoProduto, preco);
  }
}