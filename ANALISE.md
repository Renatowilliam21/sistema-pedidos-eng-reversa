# Prática Orientada 01 — Engenharia Reversa e Análise de Design

Sistema analisado: **Pastelaria do Zé – Sistema de Pedidos** (`index.html`, `script.js`, `style.css`).
A análise das partes 1 a 6 descreve o sistema **original**. As partes 7 e 8 descrevem o que foi feito no código.

---

## Parte 1 – Compreensão do Sistema

**1. Qual é o objetivo do sistema?**
Permitir que um atendente de uma pastelaria monte um pedido (produto + quantidade), veja o total em tempo real e finalize a venda com desconto e taxa de serviço aplicados.

**2. Principais funcionalidades**
- Adicionar item ao pedido (produto + quantidade), calculando o subtotal pelo preço fixo do produto.
- Listar os itens do pedido e mostrar o total parcial.
- Finalizar o pedido: aplica desconto progressivo e taxa de 5%, exibe o total final e zera o pedido.
- Persistir o total parcial (`localStorage["total"]`) e o último pedido (`localStorage["ultimoPedido"]`).
- Remover o último item (`removerUltimo()` existe no código, mas **não há botão** que a chame — funcionalidade "órfã").

**3. Como o usuário interage?**
Pela página `index.html`: escolhe o produto em um `<select>`, digita a quantidade em um `<input type="number">` e usa os botões **Adicionar** e **Finalizar Pedido** (ligados por `onclick` inline às funções globais `adicionar()` e `finalizar()`). Os feedbacks são dados por `alert()` e pela atualização da lista e do total na tela.

---

## Parte 2 – Identificação de Elementos

**1. Principais funções**

| Função | O que faz |
|---|---|
| `adicionar()` | Lê a tela, valida a quantidade, descobre o preço, calcula o subtotal, guarda o item e redesenha a lista |
| `atualizarLista()` | Redesenha o `<ul>`, recalcula o total, atualiza o DOM e chama `salvarTotal()` |
| `salvarTotal()` | Grava o total no `localStorage` |
| `finalizar()` | Calcula desconto e taxa, mostra alert, grava o último pedido e limpa tudo |
| `limparTudo()` | Zera o estado e a tela |
| `removerUltimo()` | Remove o último item (sem botão) |
| `calcularTotal()` | Soma os subtotais (**nunca é chamada**; duplica a lógica de `atualizarLista`) |

**2. Dados manipulados**
- Produto selecionado (string) e quantidade (lida como string do input).
- Tabela de preços (hardcoded em `if`s): pastel 5, caldo 7, refrigerante 4, suco 6.
- Lista de itens `{produto, qtd, subtotal}` e o total acumulado (variáveis globais `itens` e `total`).
- Regras de negócio: desconto de 20% se total > 100, 10% se total > 50; taxa de 5%.
- Dados persistidos: `total` e `ultimoPedido`.

**3. Entidades extraíveis**
`Produto`, `ItemPedido`, `Pedido`, além de serviços/objetos de apoio: `CalculadoraPedido` (regras de preço/desconto/taxa), `PedidoRepository` (persistência) e `PedidoView` (interface).

---

## Parte 3 – Arquitetura

**1. Possui arquitetura definida?**
Não. Toda a lógica está em um único `script.js` com funções soltas e estado em variáveis globais. Não há camadas, módulos nem fronteiras entre interface, regra de negócio e persistência.

**2. Segue algum padrão?**
Nenhum (nem MVC, nem camadas). A `adicionar()` lê o DOM (visão), aplica regra de negócio (preços) e altera o estado (modelo) na mesma função.

**3. Classificação**
Aplicação **monolítica, procedural e *client-side* (front-end estático)**, com estilo de *script* único ("Big Ball of Mud" em pequena escala). Funciona, mas é difícil de testar, reutilizar e evoluir.

---

## Parte 4 – Modelagem (Diagrama de Classes UML)

### 4.1 Classes extraídas do sistema original (engenharia reversa)

```mermaid
classDiagram
    class Produto {
        +String nome
        +Number preco
    }
    class ItemPedido {
        +Produto produto
        +Number qtd
        +subtotal() Number
    }
    class Pedido {
        +ItemPedido[] itens
        +adicionarItem(item)
        +removerUltimo()
        +total() Number
        +limpar()
    }
    class CalculadoraPedido {
        +calcularDesconto(total) Number
        +calcularTaxa(total) Number
        +calcularTotalFinal(total) Number
    }
    class PedidoRepository {
        +salvarTotal(total)
        +salvarUltimoPedido(valor)
    }
    Pedido "1" *-- "0..*" ItemPedido : contém
    ItemPedido "*" --> "1" Produto : refere-se a
    Pedido ..> CalculadoraPedido : usa
    Pedido ..> PedidoRepository : persiste via
```

### 4.2 Classes da versão refatorada (com Factory e Singleton)

```mermaid
classDiagram
    class Produto {
        +String id
        +String nome
        +Number preco
    }
    class ItemPedido {
        +Produto produto
        +Number qtd
        +subtotal() Number
    }
    class Pedido {
        -ItemPedido[] itens
        +adicionarItem(item)
        +removerUltimo()
        +total() Number
        +limpar()
        +getItens() ItemPedido[]
        +estaVazio() Boolean
    }
    class ProdutoFactory {
        <<Factory>>
        +criar(tipo)$ Produto
        +tiposDisponiveis()$ String[]
    }
    class PedidoFactory {
        <<Factory>>
        +criarPedido()$ Pedido
        +criarItem(tipo, qtd)$ ItemPedido
    }
    class CalculadoraPedido {
        +calcularDesconto(total)$ Number
        +calcularTaxa(total)$ Number
        +calcularTotalFinal(total)$ Number
    }
    class PedidoRepository {
        <<Singleton>>
        -instancia$ PedidoRepository
        +getInstance()$ PedidoRepository
        +salvarTotal(total)
        +salvarUltimoPedido(valor)
    }
    class PedidoController {
        <<Singleton>>
        -instancia$ PedidoController
        -Pedido pedido
        +getInstance()$ PedidoController
        +adicionar(tipo, qtd) Boolean
        +finalizar() Number
        +removerUltimo()
    }
    class PedidoView {
        +lerFormulario() Object
        +renderizar(itens, total)
        +mostrarMensagem(texto)
    }
    ProdutoFactory ..> Produto : cria
    PedidoFactory ..> Pedido : cria
    PedidoFactory ..> ItemPedido : cria
    PedidoFactory ..> ProdutoFactory : usa
    Pedido "1" *-- "0..*" ItemPedido
    ItemPedido --> Produto
    PedidoController --> Pedido
    PedidoController ..> PedidoFactory
    PedidoController ..> CalculadoraPedido
    PedidoController --> PedidoRepository
    PedidoController --> PedidoView
```

---

## Parte 5 – Análise de Problemas

| Critério | Problema encontrado no código original |
|---|---|
| **Coesão** | `adicionar()` faz cinco coisas: lê o DOM, valida, resolve o preço, calcula o subtotal e atualiza o estado. `atualizarLista()` desenha a tela, soma o total **e** persiste no `localStorage`. `finalizar()` calcula regras de negócio, exibe `alert`, persiste e limpa o estado. |
| **Acoplamento** | Lógica de negócio depende diretamente do DOM (`document.getElementById`), do `localStorage` e do `alert`. Tudo depende de variáveis globais mutáveis (`itens`, `total`), e o HTML chama funções globais por `onclick` inline. Impossível testar a regra de desconto sem navegador. |
| **Separação de responsabilidades** | Não existe: interface, regras (preços, desconto, taxa) e persistência estão misturadas no mesmo arquivo e nas mesmas funções. |
| **Duplicação de código** | `calcularTotal()` repete a soma feita em `atualizarLista()` e nunca é usada. `limparTudo()` repete o reset de tela feito em `atualizarLista()`. `salvarTotal()` e `finalizar()` repetem o acesso direto ao `localStorage`. |
| **Organização geral** | Um único arquivo, estado global, preços *hardcoded* em cadeia de `if` (adicionar produto exige editar `adicionar()`), números mágicos (`0.2`, `0.1`, `0.05`, `100`, `50`), funções órfãs (`removerUltimo`) e comentários que admitem o problema. |

**Bugs e riscos adicionais**
1. **Validação quebrada:** em `adicionar()`, a quantidade inválida mostra o `alert`, mas **não há `return`**, então o item é adicionado mesmo assim (com subtotal `0` ou negativo).
2. **Tipos:** `qtd` é guardada como string (valor do input); só funciona por coerção implícita em `preco * qtd`. `==` em vez de `===`.
3. **XSS em potencial:** `li.innerHTML` concatena dados da tela; o correto é `textContent`.
4. **Finalizar pedido vazio:** `finalizar()` aceita total 0 e grava "último pedido" de R$ 0.
5. **Estado persistido nunca é lido:** `localStorage["total"]` é gravado, mas nada o recupera.
6. **Formatação:** valores monetários exibidos sem casas decimais fixas.

---

## Parte 6 – Propostas de Melhoria

**Organização em camadas**
- **Modelo / domínio:** `Produto`, `ItemPedido`, `Pedido` (sem DOM, sem `localStorage`).
- **Serviços (regras de negócio):** `CalculadoraPedido` com desconto, taxa e total final.
- **Persistência:** `PedidoRepository` encapsulando o `localStorage`.
- **Apresentação:** `PedidoView` (DOM) e `PedidoController` (orquestra view, modelo, serviço e repositório).

**Criação de classes**
`Produto`, `ItemPedido`, `Pedido`, `CalculadoraPedido`, `PedidoRepository`, `PedidoView`, `PedidoController`.

**Padrões de projeto**
- **Factory** (`ProdutoFactory`, `PedidoFactory`): centraliza a criação de produtos e pedidos/itens; novo produto = novo registro no catálogo, sem alterar `adicionar()`.
- **Singleton** (`PedidoRepository`, `PedidoController`): garante um único ponto de acesso à persistência e um único controle do pedido em andamento.

**Melhorias no código**
- Eliminar variáveis globais e a função duplicada `calcularTotal()`.
- Constantes nomeadas para as regras (faixas de desconto, taxa).
- `===`, `Number()` e validação com `return`.
- `textContent` no lugar de `innerHTML`.
- `addEventListener` no lugar de `onclick` inline (mantendo `adicionar`/`finalizar`/`removerUltimo` expostas por compatibilidade).
- Impedir finalização de pedido vazio.
- Expor `removerUltimo()` na interface (botão).

---

## Parte 7 – Refatoração

Estrutura final:

```
index.html
style.css
script.js                     (arquivo original, mantido só com um aviso; lógica migrou para js/)
js/
  models/Produto.js
  models/ItemPedido.js
  models/Pedido.js
  factories/ProdutoFactory.js
  factories/PedidoFactory.js
  services/CalculadoraPedido.js
  repositories/PedidoRepository.js
  views/PedidoView.js
  controllers/PedidoController.js
  main.js
```

| Objetivo | Como foi aplicado |
|---|---|
| **Separação de responsabilidades** | Cada arquivo/classe tem uma responsabilidade: modelo, regra, persistência, interface, orquestração. |
| **Melhoria de funções** | `adicionar()` foi quebrada em leitura da tela, validação, criação do item (factory) e renderização. O cálculo de desconto/taxa saiu de `finalizar()` para `CalculadoraPedido`. A soma duplicada virou `Pedido.total()`. |
| **Organização do código** | Estado global eliminado; constantes nomeadas; bugs corrigidos (validação, tipos, `innerHTML`, pedido vazio). |

Os scripts são carregados como *scripts* clássicos (sem `import`/`export`) para que o projeto continue funcionando ao abrir `index.html` direto no navegador (`file://`), como pede a atividade.

---

## Parte 8 – Padrões de Projeto

### Factory

**Onde:**
- `js/factories/ProdutoFactory.js`: `ProdutoFactory.criar("pastel")` devolve um `Produto` com nome e preço do catálogo.
- `js/factories/PedidoFactory.js`: `PedidoFactory.criarPedido()` cria um `Pedido` vazio e `PedidoFactory.criarItem(tipo, qtd)` cria um `ItemPedido` já com o `Produto` correto.

**Por quê:** antes, a criação do item e a resolução de preço estavam espalhadas em `adicionar()` (cadeia de `if`). Com as factories, quem usa não conhece detalhes de construção, tipos inválidos são tratados em um só lugar, e adicionar um produto novo exige alterar apenas o catálogo (Aberto/Fechado: OCP).

### Singleton

**Onde:**
- `js/repositories/PedidoRepository.js`: `PedidoRepository.getInstance()` é o único ponto de acesso ao `localStorage`.
- `js/controllers/PedidoController.js`: `PedidoController.getInstance()` mantém **um único** pedido em andamento.

**Por quê:** o pedido em andamento precisa ser único na aplicação; duas instâncias do controlador teriam listas de itens divergentes. O repositório é Singleton para centralizar o acesso a um recurso compartilhado (o armazenamento do navegador) com uma só configuração. Substitui as variáveis globais `itens` e `total` por estado encapsulado e controlado.
