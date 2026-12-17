# Arquitetura Proposta

## Parte 8 – Proposta de Arquitetura

- MVC no back-end, com controllers, services, repositories e models.

- Separar também o módulo de pagamento e o de entrega.

- Separar Produto de VariacaoDeProduto (tamanho) e de GrupoDeOpcoes (sabores).

## Parte 9 – Aplicação de Padrões

**Factory**

O Factory centraliza a criação de objetos de tipos diferentes. Quem precisa do objeto informa o tipo desejado e a fábrica decide qual classe instanciar.

**Problema:** Nesse tipo de cardápio digital, o pagamento pode ser feito de formas diferentes (Pix, cartão ou dinheiro, por inferência), e cada uma tem regras próprias. Sem o padrão, a classe Pedido tende a acumular vários if/else para tratar cada caso.

**Como aplicar.** Passos para aplicar:

1\. Definir um contrato comum, Pagamento, com o método processar(pedido).

2\. Criar uma classe para cada forma: PagamentoPix, PagamentoCartao e PagamentoDinheiro.

3\. Criar a PagamentoFactory, que recebe a forma escolhida e devolve o objeto correspondente.

4\. No serviço de pedidos, chamar a fábrica e usar o objeto recebido, sem conhecer a classe concreta.

Exemplo em JavaScript:

```javascript
class PagamentoPix {
  processar(pedido) { /* gera o QR Code e aguarda a confirmação */ }
}
class PagamentoCartao {
  processar(pedido) { /* envia a cobrança à operadora */ }
}
class PagamentoDinheiro {
  processar(pedido) { /* valida o valor informado para o troco */ }
}

class PagamentoFactory {
  static criar(forma) {
    switch (forma) {
      case "pix":      return new PagamentoPix();
      case "cartao":   return new PagamentoCartao();
      case "dinheiro": return new PagamentoDinheiro();
      default: throw new Error("Forma de pagamento inválida: " + forma);
    }
  }
}

// No serviço de pedidos
const pagamento = PagamentoFactory.criar(pedido.formaPagamento);
pagamento.processar(pedido);
```

**Resultado:** Para aceitar uma nova forma, como vale-refeição, basta criar a classe e registrá-la na fábrica. O código do pedido não muda, o que reduz o acoplamento e facilita os testes. A mesma ideia serve para o tipo de pedido (PedidoEntrega ou PedidoRetirada).

**Singleton**

O Singleton garante que uma classe tenha uma única instância e oferece um ponto de acesso global a ela.

**Problema:** Se cada requisição ao back-end criasse o seu próprio pool de conexões com o banco, o número de conexões cresceria sem controle em horários de pico, como sexta à noite em uma pizzaria.

**Como aplicar.** Passos para aplicar:

1\. Criar uma classe Database responsável pelo pool de conexões.

2\. Guardar a instância em um atributo estático privado.

3\. Oferecer o método getInstance(), que cria a instância na primeira chamada e devolve a mesma nas seguintes.

4\. Fazer os repositories obterem o pool sempre por esse método.

Exemplo em JavaScript (em JS o construtor não pode ser privado, então o acesso por getInstance() é uma convenção):

```javascript
class Database {
  static #instancia = null;

  constructor() {
    this.pool = criarPool(config);
  }

  static getInstance() {
    if (!Database.#instancia) {
      Database.#instancia = new Database();
    }
    return Database.#instancia;
  }
}

// Em qualquer repository
const a = Database.getInstance();
const b = Database.getInstance();
console.log(a === b); // true
```

**Resultado e cuidado:** A aplicação reaproveita as mesmas conexões (uma instância por processo do servidor). Como a plataforma é multi-tenant, o Singleton deve guardar apenas recursos globais. Carrinho, cardápio ou configurações de uma loja específica não podem ficar nele, pois os dados de uma loja poderiam aparecer para outra.

