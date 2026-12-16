# Modelagem Conceitual e Proposta de Arquitetura

---

## Parte 6 — Modelagem do Sistema

O Diagrama de Classes UML completo com relacionamentos e multiplicidades encontra-se em [`modelagem.png`](modelagem.png).

### 2. Justificativa das Escolhas

- **Separação entre `Carrinho` e `Pedido`:** O `Carrinho` representa um estado transitório e editável durante a navegação (`0..*` itens), enquanto o `Pedido` representa a transação confirmada com status, pagamento e ao menos um item (`1..*`).
- **Composição (`*--`):** Aplicada entre `Carrinho`/`Pedido` e `ItemPedido`, e entre `Cliente` e `Endereco`, pois os itens e endereços do pedido dependem do ciclo de vida da entidade principal.
- **Agregação (`o--`):** Aplicada entre `Categoria` e `Produto` (um produto continua existindo mesmo se mudar de categoria) e entre `ItemPedido` e `Adicional`.

---

## Parte 8 — Proposta de Arquitetura

Para estruturar o sistema com alta manutenibilidade e escalabilidade, propõe-se uma **Arquitetura em Camadas combinada com MVC (Model-View-Controller)** no frontend e **API REST** no backend:

### 1. Organização em Camadas

1. **Camada de Apresentação (`View`):** Interface responsiva/PWA responsável apenas por renderizar o cardápio, o modal de customização, o carrinho e o checkout, sem lógica de cálculo.
2. **Camada de Controle (`Controller`):** Captura eventos da interface (busca, filtros, adição ao carrinho, submissão de checkout), valida entradas e aciona os serviços.
3. **Camada de Domínio / Negócio (`Model` & `Services`):** Encapsula entidades (`Produto`, `Carrinho`, `Pedido`, `Cliente`) e regras de negócio (precificação de sabores/adicionais, taxa de entrega por bairro e pedido mínimo).
4. **Camada de Infraestrutura / Persistência (`Repository` & `Storage`):** Isola a comunicação HTTP com a API REST, a persistência local (`localStorage`) do carrinho e a integração com o *Painel Sistema* e canais de atendimento.

### 2. Componentes Principais

- **`CatalogoComponent`:** Consulta, pesquisa e filtragem de categorias, combos e produtos ativos.
- **`CarrinhoService`:** Gerenciamento centralizado dos itens selecionados e recálculo automático de subtotais.
- **`CheckoutService`:** Validação de endereço/bairro, cálculo de frete, definição de pagamento e registro do pedido.
- **`AdminPainelModule`:** Gestão operacional de cardápio, preços e status da loja (*Aberto/Fechado*).