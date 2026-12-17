# Engenharia Reversa e Análise de Design: Sistema de Pedidos

- **Aluna:** Luana Soares de Alencar
- **Disciplina:** Arquitetura de Sistemas
- **Professor:** Prof. Dr. Renato William Rodrigues de Souza
- **Curso:** Análise e Desenvolvimento de Sistemas, IFCE Campus Boa Viagem

As Partes 1, 2, 3 e 5 analisam o **sistema original** (um `index.html` e um `script.js`). As Partes 6, 7 e 8 tratam das melhorias e da **versão refatorada**.

## Parte 1 – Compreensão do Sistema

### 1. Qual é o objetivo do sistema?

Registrar pedidos de uma pastelaria (a "Pastelaria do Zé"): montar a lista de itens consumidos e calcular o valor a pagar, com desconto e taxa.

### 2. Quais são suas principais funcionalidades?

- Selecionar um produto: pastel (R$ 5), caldo (R$ 7), refrigerante (R$ 4) ou suco (R$ 6)
- Informar a quantidade e adicionar o item ao pedido
- Listar os itens com quantidade e subtotal
- Exibir o total atualizado
- Finalizar o pedido, com 10% de desconto acima de R$ 50 ou 20% acima de R$ 100, e taxa de 5% sobre o total sem desconto
- Salvar o total e o valor do último pedido no `localStorage`
- Remover o último item (a função existia no código, mas não havia botão na tela)

### 3. Como o usuário interage com o sistema?

Por uma única página aberta no navegador. O usuário escolhe o produto, digita a quantidade e clica em **Adicionar**, repetindo para cada item. Ao clicar em **Finalizar Pedido**, um `alert` mostra o total final e a lista é limpa.

## Parte 2 – Identificação de Elementos

### 1. Quais são as principais funções do sistema?

| Função | O que faz |
|---|---|
| `adicionar()` | Lê o formulário, valida, define o preço, calcula o subtotal e guarda o item |
| `atualizarLista()` | Desenha a lista, recalcula o total, exibe o total e manda salvá-lo |
| `salvarTotal()` | Grava o total no `localStorage` |
| `finalizar()` | Calcula desconto e taxa, exibe o resultado, salva o pedido e limpa tudo |
| `limparTudo()` | Zera os itens, o total e a tela |
| `removerUltimo()` | Remove o último item e atualiza a lista |
| `calcularTotal()` | Soma os subtotais (duplicada e nunca chamada) |

### 2. Quais dados são manipulados?

- Produto selecionado e seu preço
- Quantidade informada
- Subtotal de cada item
- Lista de itens do pedido
- Total, desconto, taxa e total final
- Chaves `total` e `ultimoPedido` no `localStorage`

### 3. Quais entidades podem ser extraídas?

- **Produto:** nome e preço
- **ItemPedido:** produto, quantidade e subtotal
- **Pedido:** coleção de itens e total

## Parte 3 – Arquitetura

### 1. O sistema possui arquitetura definida?

Não. Todo o comportamento está em um único arquivo, com funções soltas e duas variáveis globais (`itens` e `total`). A mesma função pode ler a tela, aplicar regra de negócio e alterar o estado, e o HTML chama as funções diretamente por `onclick`. Não há módulos nem fronteiras entre responsabilidades.

### 2. Ele segue algum padrão (MVC, camadas, etc.)?

Não. Não existe separação entre modelo, visão e controle, nem divisão em camadas de apresentação, negócio e persistência.

### 3. Como você classificaria esse sistema?

Uma aplicação web **somente front-end, monolítica e procedural**, orientada a eventos, sem back-end e com persistência local no navegador.

## Parte 4 – Modelagem

- Sistema original: [diagrama-classes-atual.mermaid](diagrama-classes-atual.mermaid)
- Sistema refatorado: [diagrama-classes-Luana.drawio](diagrama-classes-Luana.drawio)

Visão resumida do sistema refatorado:

```mermaid
classDiagram
  class Produto {
    +nome
    +preco
  }
  Produto <|-- Pastel
  Produto <|-- Caldo
  Produto <|-- Refrigerante
  Produto <|-- Suco
  class ItemPedido {
    +produto
    +quantidade
    +subtotal
  }
  class Pedido {
    -itens
    +total
    +adicionarItem(item)
    +removerUltimo()
    +limpar()
    +estaVazio()
  }
  class ProdutoFactory {
    +criar(tipo)$
    +tiposDisponiveis()$
  }
  class ControlePedido {
    -instancia$
    -pedido
    +getInstance()$
    +adicionarItem(tipo, quantidade)
    +removerUltimo()
    +finalizar()
  }
  class CalculadoraPedido {
    +calcularDesconto(total)$
    +calcularTaxa(total)$
    +calcularResumo(total)$
  }
  class Armazenamento {
    +salvarTotal(valor)$
    +salvarUltimoPedido(valor)$
  }
  class PedidoView {
    +preencherProdutos(produtos)
    +lerFormulario()
    +limparQuantidade()
    +renderizar(itens, total)
    +mostrarMensagem(texto)
  }
  Pedido "1" *-- "0..*" ItemPedido
  ItemPedido "0..*" --> "1" Produto
  ControlePedido "1" *-- "1" Pedido
  ControlePedido ..> ProdutoFactory : usa
  ControlePedido ..> CalculadoraPedido : usa
  ControlePedido ..> Armazenamento : usa
  ProdutoFactory ..> Produto : cria
```

## Parte 5 – Análise de Problemas

### Coesão

Baixa. `adicionar()` lê a tela, valida, decide o preço, calcula o subtotal e altera a lista. `atualizarLista()`, apesar do nome, também recalcula o total e dispara a gravação no `localStorage`. `finalizar()` calcula, exibe, persiste e limpa.

### Acoplamento

Alto. As funções dependem dos `id` do HTML, das variáveis globais e da API do `localStorage`. O HTML, por sua vez, depende dos nomes das funções por causa do `onclick`. Renomear um elemento ou trocar a forma de persistência obriga a alterar a lógica.

### Separação de responsabilidades

Inexistente. Interface, regras de negócio (preços, desconto, taxa) e persistência estão misturadas no mesmo arquivo e, muitas vezes, na mesma função.

### Duplicação de código

- A soma dos subtotais aparece em `atualizarLista()` e de novo em `calcularTotal()`.
- A limpeza da lista na tela (`innerHTML = ""`) aparece em `atualizarLista()` e em `limparTudo()`.
- Os produtos estão definidos duas vezes: nas `<option>` do HTML e nos `if` de preço do JavaScript.

### Organização geral

- Não há pastas nem módulos.
- Preços, faixas de desconto e taxa são números mágicos no meio do código.
- A validação da quantidade exibe um alerta, mas não tem `return`, então o item inválido é adicionado assim mesmo.
- É possível finalizar um pedido vazio.
- A lista é montada com `innerHTML` por concatenação, prática que abre espaço para injeção de HTML.
- `removerUltimo()` não tinha botão correspondente e `calcularTotal()` nunca era chamada.

## Parte 6 – Propostas de Melhoria

### Organização em camadas

```
js/
├── models/      dados e comportamento do domínio
├── factories/   criação dos produtos
├── services/    regras de negócio e controle do pedido
├── infra/       acesso ao localStorage
├── ui/          manipulação do DOM
└── app.js       ponto de entrada
```

### Criação de classes

- `Produto` e suas subclasses, para concentrar nome e preço
- `ItemPedido`, responsável pelo próprio subtotal
- `Pedido`, responsável pela lista de itens e pelo total
- `CalculadoraPedido`, para desconto e taxa
- `Armazenamento`, para a persistência
- `PedidoView`, para a interface
- `ControlePedido`, para coordenar as operações

### Aplicação de padrões de projeto

- **Factory** para criar os produtos a partir do tipo selecionado
- **Singleton** para garantir um único controle do pedido

### Melhorias no código

- Substituir os `if` de preço por classes de produto
- Transformar os números mágicos em constantes nomeadas
- Trocar `onclick` por `addEventListener`
- Trocar `innerHTML` por `textContent` na exibição dos itens
- Bloquear quantidade inválida e pedido vazio
- Eliminar o cálculo de total duplicado
- Gerar as opções do `select` a partir da Factory

## Parte 7 – Refatoração

As propostas acima foram implementadas na branch `melhoria-sistema`:

- **Separação de responsabilidades:** o DOM ficou em `PedidoView`, as regras em `CalculadoraPedido` e a persistência em `Armazenamento`.
- **Melhoria de funções:** a antiga `finalizar()` foi dividida entre cálculo (`calcularResumo`), persistência (`salvarUltimoPedido`), limpeza (`Pedido.limpar`) e exibição (`mostrarMensagem`).
- **Organização do código:** o `script.js` foi substituído por arquivos separados por camada, ligados em `app.js`.

## Parte 8 – Aplicação de Padrões de Projeto

### Factory

**Onde foi aplicado:** em `js/factories/ProdutoFactory.js`. O método `criar(tipo)` recebe uma chave como `"pastel"`, procura a classe correspondente e devolve uma instância dela. É chamado por `ControlePedido.adicionarItem()` e, na inicialização, por `app.js` para preencher o `select`.

```javascript
static criar(tipo) {
  const Classe = ProdutoFactory.#tipos[tipo];
  if (!Classe) {
    throw new Error(`Produto desconhecido: ${tipo}`);
  }
  return new Classe();
}
```

**Por que foi utilizado:** no original, o preço de cada produto era decidido por uma sequência de `if` e as opções eram repetidas no HTML. Com a Factory, o restante do sistema não precisa conhecer as classes concretas. Para incluir um novo produto, basta criar a classe e registrá-la na fábrica, e ele aparece automaticamente no `select`.

### Singleton

**Onde foi aplicado:** em `js/services/ControlePedido.js`. A instância fica em um atributo estático privado e é obtida por `ControlePedido.getInstance()`. Depois que ela existe, o construtor lança um erro se alguém tentar criar outra.

```javascript
static getInstance() {
  if (!ControlePedido.#instancia) {
    ControlePedido.#instancia = new ControlePedido();
  }
  return ControlePedido.#instancia;
}
```

**Por que foi utilizado:** o sistema trabalha com um pedido em andamento por vez. Se existissem dois controles, cada um teria a sua lista de itens e o seu total, e ambos gravariam na mesma chave do `localStorage`, gerando valores inconsistentes. O Singleton garante um único ponto de controle desse estado.

**Cuidado:** o Singleton é um estado global, o que pode dificultar testes. Se o sistema passasse a atender várias mesas ou pedidos simultâneos, essa decisão precisaria ser revista.
