class Produto {
  constructor(id, nome, preco) {
    this.id = id;
    this.nome = nome;
    this.preco = preco;
  }
}

class Pastel extends Produto {
  constructor() { super("pastel", "Pastel", 5); }
}

class Caldo extends Produto {
  constructor() { super("caldo", "Caldo", 7); }
}

class Refrigerante extends Produto {
  constructor() { super("refrigerante", "Refrigerante", 4); }
}

class Suco extends Produto {
  constructor() { super("suco", "Suco", 6); }
}