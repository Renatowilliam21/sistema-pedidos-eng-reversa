# Prática Orientada 01 – Engenharia Reversa e Análise de Design

**Disciplina:** Arquitetura de Sistemas – IFCE Campus Boa Viagem (ADS)
**Sistema analisado:** Pastelaria do Zé – Sistema de Pedidos (HTML + CSS + JavaScript)

---

## Parte 1 – Compreensão do Sistema

**1. Objetivo.** Registrar pedidos de uma pastelaria: o atendente escolhe produtos e quantidades, vê a lista e o total e finaliza o pedido com desconto e taxa de serviço.

**2. Funcionalidades principais**
- Adicionar item (produto + quantidade) ao pedido.
- Listar itens com subtotal e exibir o total parcial.
- Finalizar pedido: aplica desconto progressivo e taxa, mostra o total final e zera o pedido.
- Persistir `total` e `ultimoPedido` no `localStorage`.
- Remover o último item (`removerUltimo()` existe no código, mas **não havia botão** na tela).

**3. Interação.** Pelo navegador: `<select>` de produto, `<input>` de quantidade e os botões **Adicionar** e **Finalizar Pedido** (chamam `adicionar()` e `finalizar()` via `onclick`). O resultado aparece na lista `<ul>`, no total e em um `alert`.

## Parte 2 – Identificação de Elementos

**1. Funções (original, `script.js`)**

| Função | Responsabilidade real |
|---|---|
| `adicionar()` | lê DOM, valida, define preço, calcula subtotal, guarda item, atualiza tela |
| `atualizarLista()` | desenha lista, recalcula total, atualiza DOM e salva no storage |
| `salvarTotal()` | grava `total` no localStorage |
| `finalizar()` | calcula desconto/taxa, mostra alert, grava storage, limpa tudo |
| `limparTudo()` | zera estado e DOM |
| `removerUltimo()` | remove último item e redesenha |
| `calcularTotal()` | soma subtotais (**nunca usada**, duplica `atualizarLista`) |

**2. Dados manipulados**
- Variáveis globais `itens[]` e `total`.
- Item: `{ produto, qtd, subtotal }`.
- Tabela de preços (embutida em `if`s): pastel R$ 5, caldo R$ 7, refrigerante R$ 4, suco R$ 6.
- Regras: total > 100 → 20% de desconto; total > 50 → 10%; taxa de serviço de 5% sobre o total.
- localStorage: `total` e `ultimoPedido`.

**3. Entidades extraíveis:** `Produto` (e seus tipos), `ItemPedido`, `Pedido`, além de responsabilidades que viram classes de serviço: cálculo de preço (`CalculadoraPedido`) e persistência (`PedidoRepository`).

## Parte 3 – Arquitetura

**1. Arquitetura definida?** Não. Há um único arquivo com estado global, lógica de negócio, acesso ao DOM e persistência misturados. A única separação existente é a estrutura de arquivos HTML (estrutura), CSS (estilo) e JS (comportamento), que não é uma arquitetura de software.

**2. Padrão?** Nenhum (nem MVC nem camadas). Não há separação entre apresentação, regra de negócio e dados.

**3. Classificação.** Sistema monolítico de um único módulo, procedural, orientado a eventos do DOM (*script-driven*, "big ball of mud" em pequena escala), com forte acoplamento à interface.

## Parte 4 – Modelagem (UML)

### 4.1 Diagrama de classes – o que foi extraído do sistema original

```mermaid
classDiagram
    class ScriptGlobal {
        -itens : Array
        -total : number
        +adicionar()
        +atualizarLista()
        +salvarTotal()
        +finalizar()
        +limparTudo()
        +removerUltimo()
        +calcularTotal() number
    }
    class Item {
        +produto : string
        +qtd : string
        +subtotal : number
    }
    ScriptGlobal "1" o-- "*" Item : itens
    ScriptGlobal ..> DOM : manipula
    ScriptGlobal ..> localStorage : grava
```

### 4.2 Diagrama de classes – proposta (implementada)

```mermaid
classDiagram
    class Produto {
        +id : string
        +nome : string
        +preco : number
    }
    class Pastel
    class Caldo
    class Refrigerante
    class Suco
    Produto <|-- Pastel
    Produto <|-- Caldo
    Produto <|-- Refrigerante
    Produto <|-- Suco

    class ItemPedido {
        +produto : Produto
        +quantidade : number
        +subtotal() number
    }
    class Pedido {
        +itens : ItemPedido[]
        +adicionarItem(item)
        +removerUltimo()
        +calcularSubtotal() number
        +estaVazio() boolean
        +limpar()
    }
    class ProdutoFactory {
        -tipos$
        +criar(tipo)$ Produto
    }
    class PedidoFactory {
        +criarPedido()$ Pedido
        +criarItem(tipo, qtd)$ ItemPedido
    }
    class CalculadoraPedido {
        +calcularDesconto(subtotal)$ number
        +calcularTaxa(subtotal)$ number
        +calcularTotalFinal(subtotal)$ number
    }
    class PedidoRepository {
        -instancia$
        +getInstance()$ PedidoRepository
        +salvarTotal(total)
        +salvarUltimoPedido(total)
    }
    class PedidoController {
        -instancia$
        -pedido : Pedido
        +getInstance()$ PedidoController
        +adicionarItem(tipo, qtd)
        +removerUltimo()
        +finalizar() number
        +getItens()
        +getSubtotal()
    }
    class PedidoView {
        +iniciar()
        +renderizar()
        +aoAdicionar()
        +aoRemoverUltimo()
        +aoFinalizar()
    }

    ItemPedido --> Produto
    Pedido "1" *-- "*" ItemPedido
    ProdutoFactory ..> Produto : cria
    PedidoFactory ..> Pedido : cria
    PedidoFactory ..> ItemPedido : cria
    PedidoFactory ..> ProdutoFactory : usa
    PedidoController --> Pedido
    PedidoController --> PedidoRepository
    PedidoController ..> PedidoFactory
    PedidoController ..> CalculadoraPedido
    PedidoView --> PedidoController
```

## Parte 5 – Análise de Problemas

**Coesão (baixa).** `adicionar()` valida, consulta preço, calcula, guarda e atualiza a tela; `atualizarLista()` desenha a lista **e** recalcula o total **e** salva no storage; `finalizar()` calcula, mostra mensagem, persiste e limpa.

**Acoplamento (alto).** Toda função acessa o DOM por `getElementById` e as variáveis globais `itens` e `total`. Regras de negócio dependem da interface e do `localStorage`, então é impossível testar o cálculo sem navegador. O HTML depende dos nomes das funções globais (`onclick="adicionar()"`).

**Separação de responsabilidades (inexistente).** Interface, regra de negócio (preços, desconto, taxa) e persistência estão no mesmo lugar. O próprio código tem o comentário "duplicação de responsabilidade" em `salvarTotal()`.

**Duplicação.**
- `calcularTotal()` repete a soma feita em `atualizarLista()` (e nunca é usada).
- `limparTudo()` repete a limpeza de tela que `atualizarLista()` já faz.
- Preços e regras como `if`s soltos (um `if` por produto).

**Organização geral e bugs.**
- **Bug:** em `adicionar()`, a validação mostra `alert("Quantidade inválida")` mas **não interrompe** a função (falta `return`), então o item inválido é adicionado mesmo assim (inclusive com quantidade negativa ou vazia, gerando `NaN`/valores negativos).
- `qtd` fica como *string* (vem do `.value`), dependendo de coerção implícita.
- Números mágicos (`100`, `50`, `0.2`, `0.1`, `0.05`) sem nome.
- Variáveis globais mutáveis, `removerUltimo()` sem botão, `innerHTML` com concatenação de strings.
- Preços definidos por `if` em vez de dados; adicionar um produto exige mexer em várias partes.

## Parte 6 – Propostas de Melhoria

**Organização em camadas**

| Camada | Arquivos | Papel |
|---|---|---|
| Apresentação | `views/PedidoView.js`, `index.html`, `style.css` | DOM e eventos |
| Aplicação | `controllers/PedidoController.js` | orquestra o caso de uso |
| Domínio | `models/*`, `services/CalculadoraPedido.js`, `factories/*` | entidades e regras |
| Infraestrutura | `repositories/PedidoRepository.js` | acesso ao localStorage |

**Criação de classes.** `Produto` (+ subclasses), `ItemPedido`, `Pedido`, `CalculadoraPedido`, `PedidoRepository`, `PedidoController`, `PedidoView`.

**Padrões de projeto.** Factory (criação de produtos/itens/pedidos) e Singleton (controller e repositório). Possíveis evoluções: *Strategy* para as regras de desconto e *Observer* para atualizar a view automaticamente.

**Melhorias no código.** Corrigir a validação com `throw`/`return`; converter quantidade para número; constantes nomeadas; remover `calcularTotal()` duplicada e unificar o subtotal em `Pedido.calcularSubtotal()`; trocar `onclick` inline por `addEventListener`; usar `textContent` em vez de `innerHTML`; tratar erros do `localStorage`.

## Parte 7 – Refatoração

Antes (`script.js`, 1 arquivo, ~100 linhas, tudo misturado) → depois:

```
sistema-pedidos-eng-reversa/
├── index.html
├── style.css
├── ANALISE.md
└── js/
    ├── main.js
    ├── models/        Produto.js · ItemPedido.js · Pedido.js
    ├── factories/     ProdutoFactory.js · PedidoFactory.js
    ├── services/      CalculadoraPedido.js
    ├── repositories/  PedidoRepository.js
    ├── controllers/   PedidoController.js
    └── views/         PedidoView.js
```

- **Separação de responsabilidades:** cada arquivo tem um motivo para mudar (preço → `Produto`; desconto → `CalculadoraPedido`; storage → `PedidoRepository`; tela → `PedidoView`).
- **Melhoria de funções:** funções pequenas e com um único propósito; `finalizar()` virou `calcularTotalFinal()` (cálculo) + `salvarUltimoPedido()` (persistência) + `renderizar()` (tela).
- **Organização:** um arquivo por classe, ordem de carregamento documentada no `index.html`. Sem ES Modules para que o projeto continue abrindo direto pelo `index.html` (`file://`), como pede a atividade.
- **Funcionalidades mantidas:** adicionar, listar, total, finalizar (mesmas regras de desconto/taxa), remover último (agora com botão), gravação de `total` e `ultimoPedido`.
- **Correções:** validação de quantidade passou a realmente bloquear a entrada inválida; valor final do alert com 2 casas decimais.

## Parte 8 – Padrões de Projeto

### Factory
- **Onde:** `ProdutoFactory.criar(tipo)` cria o produto concreto (`Pastel`, `Caldo`, `Refrigerante`, `Suco`); `PedidoFactory.criarItem(tipo, qtd)` valida a quantidade e monta o `ItemPedido`; `PedidoFactory.criarPedido()` cria o `Pedido`.
- **Por quê:** remove os `if (produto == ...)` espalhados e a criação manual de objetos literais. Quem usa pede pelo tipo, sem conhecer as classes concretas. Para um novo produto basta criar a classe e registrá-la na factory (princípio aberto/fechado). A validação fica em um ponto só.

### Singleton
- **Onde:** `PedidoController.getInstance()` e `PedidoRepository.getInstance()` (construtor lança erro se alguém tentar `new` uma segunda vez).
- **Por quê:** o sistema só pode ter **um pedido em andamento** (controle de pedidos) e **um ponto de acesso ao armazenamento**. Isso evita estados duplicados ou conflitantes entre partes da aplicação e substitui as variáveis globais soltas (`itens`, `total`) por estado encapsulado.
