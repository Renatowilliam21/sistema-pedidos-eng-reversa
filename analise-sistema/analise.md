---

## Parte 3 — Análise de Design

- **Coesão:**  
  **Alta coesão funcional.** A interface segrega claramente cada responsabilidade em blocos independentes: barra de pesquisa textual, grade de categorias (*Pizzas - P/M/G/GG*, *Brotinho*, *Esfirras*, *Hambúrgueres Artesanais*), vitrine de combos, contador dinâmico do carrinho e barra fixa inferior de status e contato (*Fechado/Aberto*, endereço, WhatsApp e *Painel Sistema*)

- **Acoplamento:**  
  **Baixo a moderado entre frontend e backend**, pois a vitrine pública consome dados dinâmicos (contagem de itens por categoria, preços e status da loja) sem depender da estrutura interna do *Painel Sistema*. Entretanto, observa-se **acoplamento estrutural no catálogo de pizzas**, já que cada tamanho (*P*, *M*, *G*, *GG* e *Brotinho*) é modelado como uma categoria separada, replicando os mesmos ~35 sabores em cinco seções distintas.

- **Separação de responsabilidades:**  
  **Consistente.** O design separa nitidamente a camada de consumo do cliente (navegação e montagem do pedido), o estado transitório da sessão (carrinho no topo direito) e a gestão operacional do estabelecimento (*Painel Sistema* no rodapé), evitando mistura entre regras administrativas e interface de compra.