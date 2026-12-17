/**
 * MODELO: Produto
 * Representa algo que pode ser vendido. Guarda apenas dados (nome e preço).
 * Antes, os preços estavam espalhados em vários "if" dentro de adicionar().
 */
class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class Pastel extends Produto {
  constructor() {
    super("Pastel", 5);
  }
}

class Caldo extends Produto {
  constructor() {
    super("Caldo", 7);
  }
}

class Refrigerante extends Produto {
  constructor() {
    super("Refrigerante", 4);
  }
}

class Suco extends Produto {
  constructor() {
    super("Suco", 6);
  }
}
