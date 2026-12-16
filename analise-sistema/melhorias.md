# Padrões de Projeto, Problemas Identificados e Melhorias

Análise aplicada ao sistema em produção **Pizzaria Tropykaly Tibiquari** (`https://tropykalypizzaselanches.com.br/`).

---

## Parte 4 — Padrões de Projeto

1. **O sistema aparenta utilizar padrões de projeto?**  
   **Sim.** A sincronização em tempo real do contador do carrinho no topo da tela, o carregamento dinâmico de categorias/combos, o suporte a PWA (*Instalar App*) e a separação entre vitrine pública e *Painel Sistema* indicam o emprego de padrões arquiteturais e criacionais modernos.

2. **Onde poderiam existir Factory, Singleton e MVC no sistema?**  
   - **MVC:** Na separação entre os dados do catálogo e pedidos (*Model*), a interface responsiva/PWA (*View*) e o controle de pesquisa, filtros e checkout (*Controller*).
   - **Singleton:** No gerenciador global do estado do carrinho e no monitor de status operacional da loja (*Aberto / Fechado*), garantindo uma única fonte de verdade durante toda a sessão.
   - **Factory:** Na criação dinâmica dos diferentes tipos de itens do cardápio (produtos simples como bebidas vs. itens compostos como combos e pizzas por tamanho).

3. **Onde poderiam ser aplicados?**  
   - **Factory:** Na montagem de itens customizados (combinação de sabores, bordas e adicionais) e na instanciação de formas de pagamento (Pix, Cartão, Dinheiro com cálculo de troco).
   - **Singleton:** No cliente central de requisições HTTP para a API e no serviço de configurações operacionais da loja (horários, endereço e taxa de entrega).

---

## Parte 7 — Problemas Identificados

1. **Limitações de Arquitetura (Acoplamento a Fluxo Externo):**  
   Caso a confirmação do pedido dependa de redirecionamento para WhatsApp ou preenchimento manual de bairro/endereço, perde-se rastreabilidade automática do status do pedido em tempo real e aumenta-se o risco de inconsistências por edição manual da mensagem.
2. **Alto Acoplamento Estrutural no Catálogo de Pizzas:**  
   Conforme observado na vitrine, cada tamanho de pizza (*Pizzas - P*, *Pizzas - M*, *Pizzas - G*, *Pizzas - GG* e *Brotinho*) é cadastrado como uma categoria independente contendo os mesmos ~35 sabores. Isso gera redundância de dados e acopla o tamanho à estrutura de categorias em vez de tratá-lo como variação do produto.
3. **Dificuldade de Manutenção e Sincronia de Regras:**  
   Alterar o preço ou pausar um sabor de pizza exige atualizar manualmente 5 categorias distintas no *Painel Sistema*. Além disso, se o cálculo de adicionais e fretes estiver replicado entre frontend e backend sem contrato único, há risco de divergência de valores.

---

## Parte 9 — Aplicação de Padrões

### 1. Aplicação do Padrão Factory (`ProdutoConfiguradoFactory` / `PagamentoFactory`)
- **Como aplicar:** Criar uma fábrica `ProdutoConfiguradoFactory.criar(produtoBase, tamanho, opcoes)` que recebe o produto único (ex.: *Pizza Calabresa*), o tamanho selecionado (`P`, `M`, `G`, `GG` ou `Brotinho`) e os adicionais, devolvendo um `ItemPedido` já com a regra de preço correspondente. De forma análoga, `PagamentoFactory` instancia o processador específico (`Pix`, `Cartao` ou `Dinheiro`).
- **Benefício:** Elimina a duplicação de ~35 sabores em 5 categorias diferentes, reduz cadeias de `if/else` na interface e facilita a inclusão de novos tamanhos ou promoções.

### 2. Aplicação do Padrão Singleton (`CarrinhoManager` / `LojaConfigManager`)
- **Como aplicar:** Implementar `CarrinhoManager.getInstance()` como ponto único de acesso ao carrinho ativo no navegador, sincronizando automaticamente alterações com o `localStorage` e notificando o ícone contador no cabeçalho e a tela de checkout.
- **Benefício:** Evita múltiplas instâncias dessincronizadas do carrinho entre o catálogo, os combos e o fechamento do pedido, assegurando consistência nos totais.