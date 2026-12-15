# Sistema de Pedidos - Engenharia Reversa

## 🎓 Disciplina
Arquitetura de Sistemas  
**Professor:** Dr. Renato William Rodrigues de Souza  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** IFCE - Campus Boa Viagem  

---

## Sobre o Projeto

Este projeto consiste em um sistema de pedidos simples desenvolvido em HTML, CSS e JavaScript.

 **Importante:**  
O sistema foi propositalmente desenvolvido com problemas de organização, design e arquitetura.

---

## Objetivo da Atividade

O objetivo é aplicar conceitos de:

- Arquitetura de Software  
- Design de Software  
- Engenharia Reversa  
- Padrões de Projeto (Factory e Singleton)  
- Versionamento com Git  

---

## Desafio

Você deverá:

1. Analisar o sistema existente  
2. Identificar problemas estruturais  
3. Propor melhorias  
4. Refatorar o código  
5. Aplicar padrões de projeto  
6. Utilizar Git corretamente durante o processo  

---

## O que analisar

Durante a análise, identifique problemas relacionados a:

- Baixa coesão  
- Alto acoplamento  
- Falta de separação de responsabilidades  
- Duplicação de código  
- Organização do sistema  

---

## Implementações obrigatórias

Você deve aplicar no sistema:

### Factory
Utilizar para criação de objetos (ex: produtos, pedidos)

### Singleton
Utilizar para garantir uma única instância (ex: controle do pedido ou persistência)

---

## Como executar o projeto

1. Baixe ou clone o repositório  
2. Abra o arquivo `index.html` no navegador  

---

## 💻 Como clonar o repositório

```bash
git clone LINK_DO_REPOSITORIO
<<<<<<< HEAD

# Pastelaria do Zé — Sistema de Pedidos
**Prática Orientada 01 — Engenharia Reversa e Análise de Design de Software**  
**Discente:**  Diego José da Costa Mourão
**Disciplina:** Arquitetura de Sistemas | **Prof.:** Dr. Renato William Rodrigues de Souza  
**Curso:** Análise e Desenvolvimento de Sistemas — IFCE Campus Boa Viagem - S3

---

## Parte 1 — Compreensão do Sistema

1. **Objetivo do sistema:**  
   Gerenciar o registro e o fechamento de pedidos da lanchonete no navegador, calculando subtotais, descontos progressivos, taxa de serviço e persistindo dados no `localStorage`.

2. **Principais funcionalidades:**  
   - **Adicionar item (`adicionar`):** valida a quantidade (`> 0`), define o preço do produto e calcula o subtotal.
   - **Atualizar resumo (`atualizarLista`):** renderiza os itens na tela e recalcula o total acumulado.
   - **Remover último item (`removerUltimo`):** desfaz a última inserção no pedido.
   - **Limpar pedido (`limparTudo`):** zera a lista de itens e o total na memória e na tela.
   - **Finalizar pedido (`finalizar`):** aplica desconto (`10%` acima de R$ 50; `20%` acima de R$ 100), soma taxa de `5%`, exibe o total final e limpa o pedido.
   - **Persistência local:** grava `"total"` e `"ultimoPedido"` no `localStorage`.

3. **Interação do usuário:**  
   Pela interface web (`frontend/index.html`), selecionando o produto, digitando a quantidade, acionando os botões e visualizando a lista, o total e os alertas (`alert()`).

---

## Parte 2 — Identificação de Elementos

1. **Principais funções:**  
   `adicionar()`, `atualizarLista()`, `salvarTotal()`, `finalizar()`, `limparTudo()`, `removerUltimo()` e `calcularTotal()` (função duplicada não utilizada).

2. **Dados manipulados:**  
   - **Entrada:** `produto` (`string`) e `qtd` (`number`).
   - **Estado:** array `itens` e `total`.
   - **Cálculos:** preço unitário (`pastel`: R$ 5, `caldo`: R$ 7, `refrigerante`: R$ 4, `suco`: R$ 6), `subtotal`, `desconto`, `taxa` e `totalFinal`.
   - **Armazenamento (`localStorage`):** chaves `"total"` e `"ultimoPedido"`.

3. **Entidades extraídas:**  
   `Produto`, `ItemPedido`, `Pedido`, `ProdutoFactory`, `StorageService`, `PedidoManager` e `PedidoView`.

---

## Parte 3 — Arquitetura

1. **O sistema possui arquitetura definida?**  
   **Não.** O código original era um script procedural único com variáveis globais (`itens` e `total`), misturando regras de negócio, manipulação do DOM e `localStorage` nas mesmas funções.

2. **Ele segue algum padrão (MVC, camadas, etc.)?**  
   **Não.** Não seguia MVC ou divisão em camadas, funcionando como manipulação direta de eventos da interface.

3. **Classificação do sistema:**  
   Aplicação web estática *client-side* monolítica e procedural.

---

> ## Parte 4 — Modelagem (Diagrama de Classes UML)

![Diagrama de Classes UML](doc/diagrama-uml.png)

---

## Parte 5 — Análise de Problemas

- **Coesão:** Baixa coesão; `atualizarLista()` e `finalizar()` acumulavam manipulação de HTML, cálculos financeiros e gravação no `localStorage`.
- **Acoplamento:** Alto acoplamento entre regras de cálculo, IDs do DOM (`#produto`, `#qtd`, `#lista`, `#total`), `alert()` e `localStorage`.
- **Separação de responsabilidades:** Violação do Princípio da Responsabilidade Única (SRP) e exposição de estado global mutável (`itens` e `total`).
- **Duplicação de código:** Soma dos subtotais repetida em `atualizarLista()` e na função morta `calcularTotal()`.
- **Organização geral:** Arquivo único sem modularização, comparações frouxas (`==`) e falha na validação de quantidade (exibia `alert()`, mas não interrompia a execução com `return`).

---

## Parte 6 — Propostas de Melhoria

- **Organização em camadas:** Separar o projeto em `models/` (domínio), `factories/` (criação), `services/` (controle e persistência) e `ui/` (interface).
- **Criação de classes:** Encapsular dados e cálculos financeiros em `Produto`, `ItemPedido` e `Pedido`.
- **Padrões de projeto:** Aplicar **Factory** para instanciar produtos e **Singleton** para centralizar o controle do pedido.
- **Melhorias no código:** Adicionar `return` após alerta de quantidade inválida, trocar `innerHTML` por `textContent` (prevenção de XSS) e preservar todas as funções originais.

---

## Parte 7 — Refatoração

O código monolítico foi dividido em módulos ES (`frontend/js/`) com responsabilidade única, mantendo intactas todas as funcionalidades e funções globais (`adicionar`, `atualizarLista`, `removerUltimo`, `limparTudo`, `finalizar` e `calcularTotal`) em `frontend/script.js`.
---

## Parte 8 — Aplicação de Padrões de Projeto

### 1. Factory (`frontend/js/factories/ProdutoFactory.js`)
- **Onde foi aplicado:** Na classe `ProdutoFactory` (método estático `criarProduto`), utilizada pelo `PedidoManager` ao adicionar itens.
- **Por que foi utilizado:** Centraliza o catálogo de preços e elimina condicionais `if` espalhadas pela interface, facilitando a inclusão de novos produtos sem alterar o restante do código.

### 2. Singleton (`frontend/js/services/PedidoManager.js`)
- **Onde foi aplicado:** Na classe `PedidoManager` (`PedidoManager.getInstance()`), consumida pelo controlador `frontend/script.js`.
- **Por que foi utilizado:** Garante uma **única instância** gerenciando o pedido ativo em toda a aplicação, substituindo as variáveis globais e mantendo consistência entre memória, interface e `localStorage`.

---

## Estrutura do Projeto

```text
sistema-pedidos-eng-reversa/
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── js/
│       ├── models/        # Entidades e regras financeiras (Produto, ItemPedido, Pedido)
│       ├── factories/     # Criação de produtos (ProdutoFactory)
│       ├── services/      # Controle Singleton e persistência (PedidoManager, StorageService)
│       └── ui/            # Manipulação do DOM (PedidoView)
└── README.md
```

## Como Executar

1. Clone o repositório e entre na pasta do projeto.
2. Abra `frontend/index.html` com um servidor local (ex.: extensão **Live Server** no VS Code).
=======
>>>>>>> 228e463912cbd1e4fb7e053da977b302dc60276e
