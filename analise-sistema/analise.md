# Análise do Sistema Real, Arquitetura e Design

Análise baseada na observação comportamental (caixa-preta) da plataforma em produção **Pizzaria Tropykaly Tibiquari** (`https://tropykalypizzaselanches.com.br/`).

---

## Parte 1 — Análise do Sistema Real

1. **Qual é o objetivo do sistema?**  
   Um cardápio digital interativo para pedidos online de pizzas, esfirras, sanduíches, hambúrgueres artesanais, combos e bebidas, permitindo ao cliente consultar produtos, montar o carrinho e enviar pedidos ao estabelecimento.

2. **Quais funcionalidades ele oferece?**  
   - Exibição em tempo real do estado operacional da loja (**Aberto / Fechado**), endereço da loja e redes sociais (WhatsApp e Instagram).
   - Navegação rápida por atalhos principais (*Categorias*, *Combos* e *Promoções*) e barra de pesquisa por nome do produto.
   - Listagem de categorias com indicação da quantidade exata de itens disponíveis em cada secção.
   - Seleção e personalização de produtos (escolha de sabores, adicionais e observações) com adição ao carrinho e contador dinâmico de itens no topo do ecrã.
   - Suporte à instalação como aplicação (*Progressive Web App — Instalar App*) e ligação de acesso restrito ao módulo administrativo (**Painel Sistema**).

3. **Como o usuário interage com o sistema?**  
   Por meio de uma interface web responsiva, onde o utilizador navega pelos atalhos superiores ou cartões de categorias, utiliza o campo de busca textual, seleciona os produtos ou combos desejados, acompanha a quantidade de itens no ícone de carrinho no canto superior direito e avança para a finalização do pedido.

4. **Como os produtos estão organizados?**  
   Os produtos estão estruturados hierarquicamente em **categorias** e **secções promocionais**:
   - **Por tamanho e tipo:** *Pizzas - P* (34 itens), *Pizzas - M* (34 itens), *Pizzas - G* (35 itens), *Pizzas - GG* (35 itens), *Brotinho* (36 itens), *Esfirras Salgadas* (27 itens), *Esfirras Doces* (7 itens), *Sanduíches* (27 itens), *Hambúrgueres Artesanais* (24 itens) e *Bebidas*.
   - **Por ofertas agrupadas:** secção dedicada *Aproveite Nossos Combos* (exibindo fotografia, título, descrição resumida dos ingredientes e preço unitário em reais) e secção *Promoções*.

---

## Parte 2 — Análise de Arquitetura

- **Tipo de arquitetura:**  
  Arquitetura **Cliente-Servidor Web** com suporte a **PWA (*Progressive Web App*)**, evidenciada pela opção nativa de instalação (*Instalar App*), carregamento dinâmico de catálogo e separação entre a vitrine pública e o módulo administrativo (*Painel Sistema*).

- **Possível divisão em camadas:**  
  1. **Apresentação (Frontend / PWA):** Interface web responsiva responsável por renderizar categorias, busca, status da loja, carrinho e cache offline (*Service Worker*).
  2. **Aplicação / Negócio (Backend):** Processamento de pedidos, validação de regras de entrega/pagamento e controle administrativo via *Painel Sistema*.
  3. **Dados (Persistência):** Banco de dados centralizado (categorias, produtos, preços e pedidos) combinado com armazenamento local no navegador (`localStorage`) para manter o estado do carrinho.

- **Existência de separação de responsabilidades (Justificativa):**  
  **Sim.** A existência do *Painel Sistema* desacoplado da interface do cliente comprova que dados e regras operacionais são geridos no servidor, permitindo alterar preços, quantidades de itens por categoria e o status em tempo real (*Aberto/Fechado*) sem modificar o código da camada de apresentação.

---

## Parte 3 — Análise de Design

- **Coesão:**  
  **Alta coesão funcional.** A interface segrega claramente cada responsabilidade em blocos independentes: barra de pesquisa textual, grade de categorias (*Pizzas - P/M/G/GG*, *Brotinho*, *Esfirras*, *Hambúrgueres Artesanais*), vitrine de combos, contador dinâmico do carrinho e barra fixa inferior de status e contato (*Fechado/Aberto*, endereço, WhatsApp e *Painel Sistema*)

- **Acoplamento:**  
  **Baixo a moderado entre frontend e backend**, pois a vitrine pública consome dados dinâmicos (contagem de itens por categoria, preços e status da loja) sem depender da estrutura interna do *Painel Sistema*. Entretanto, observa-se **acoplamento estrutural no catálogo de pizzas**, já que cada tamanho (*P*, *M*, *G*, *GG* e *Brotinho*) é modelado como uma categoria separada, replicando os mesmos ~35 sabores em cinco seções distintas.

- **Separação de responsabilidades:**  
  **Consistente.** O design separa nitidamente a camada de consumo do cliente (navegação e montagem do pedido), o estado transitório da sessão (carrinho no topo direito) e a gestão operacional do estabelecimento (*Painel Sistema* no rodapé), evitando mistura entre regras administrativas e interface de compra.