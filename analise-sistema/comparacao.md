# Comparação: Sistema Real vs. Sistema Didático

Comparação estrutural entre o sistema em produção **Pizzaria Tropykaly Tibiquari** (`https://tropykalypizzaselanches.com.br/`) e o código original do sistema didático **Pastelaria do Zé**.

---

## Parte 5 — Comparação com Sistema Didático

| Critério | Sistema Real (`Tropykaly Pizzas e Lanches`) | Sistema Didático (`Pastelaria do Zé` — original) |
| :--- | :--- | :--- |
| **Arquitetura** | Cliente-Servidor Web com suporte a **PWA** (*Instalar App*), separando a vitrine pública do módulo administrativo (*Painel Sistema*). | Monolítica procedural *client-side* concentrada em um único arquivo (`script.js`), sem divisão em camadas. |
| **Coesão** | **Alta:** blocos funcionais bem delimitados para busca, categorias, combos, carrinho e barra de status/contato. | **Baixa:** funções acumulavam leitura de DOM, regras de cálculo, exibição de `alert()` e gravação no `localStorage`. |
| **Acoplamento** | **Baixo a moderado:** interface desacoplada dos dados via serviços/API, permitindo atualizar catálogo e status sem alterar a tela. | **Alto:** regras financeiras presas diretamente aos IDs do HTML (`#produto`, `#qtd`, `#lista`, `#total`) e variáveis globais (`itens`, `total`). |
| **Organização** | Catálogo hierárquico por categorias, tamanhos, quantidade de sabores, combos, imagens e disponibilidade dinâmica. | Lista plana e estática com apenas 4 produtos codificados diretamente em condicionais `if`. |
| **Flexibilidade** | **Alta:** permite cadastrar itens, alterar preços e abrir/fechar a loja pelo *Painel Sistema* sem editar código-fonte. | **Baixa:** qualquer novo produto ou ajuste de preço exige alterar manualmente o código JavaScript. |

---

## Principais Diferenças

1. **Gestão de Dados vs. Código Fixo (*Hardcoded*):**  
   No sistema didático, produtos e preços estavam fixos dentro da função `adicionar()`. No sistema real, o catálogo é orientado a dados dinâmicos geridos pelo *Painel Sistema*, permitindo refletir alterações de preços, combos e status (*Aberto/Fechado*) imediatamente na interface.

2. **Separação entre Operação e Interface:**  
   O sistema didático misturava estado global, lógica matemática e manipulação direta do DOM no mesmo escopo. O sistema real isola a experiência de compra do cliente da administração do estabelecimento, reduzindo o impacto de manutenções.

3. **Escala e Experiência de Uso:**  
   Enquanto o sistema didático operava apenas com seleção simples de quantidade e persistência local básica (`localStorage`), o sistema real suporta centenas de variações organizadas em categorias, busca textual, instalação como aplicativo (PWA) e canais integrados de atendimento.