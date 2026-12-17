# Problemas, Melhorias e Reflexão

## Parte 7 – Problemas Identificados

- Modelagem de produto por combinação (P/1 sabor, P/2 sabores, M/1 sabor...) gera redundância e trabalho de manutenção para o lojista.

- Faltam fotos, e o placeholder deixa a interface pouco atrativa.

- A aba "Salgados de Forno" aparece destacada enquanto a seção visível é "Pizzas". Pode ser só o estado de hover ou foco no momento do print, mas se for um comportamento real é um bug de sincronização do scroll com as abas.

- A barra de rolagem horizontal das categorias esconde opções no desktop.

## Melhorias propostas

- **Produtos por combinação:** cadastrar um único produto "Pizza", com o tamanho em `VariacaoDeProduto` e os sabores em `GrupoDeOpcoes`.
- **Falta de fotos:** incentivar o lojista a enviar fotos no cadastro e usar uma imagem padrão por categoria quando não houver.
- **Aba de categoria destacada:** se o comportamento se confirmar, sincronizar a aba ativa com a seção visível, por exemplo com `IntersectionObserver`.
- **Categorias escondidas no desktop:** adicionar setas de navegação ou permitir que as categorias quebrem em mais de uma linha em telas largas.

## Parte 10 – Reflexão Crítica

**1. É possível modelar um sistema sem ver o código?**

Sim, mas o resultado é um modelo por inferência, com graus diferentes de certeza. Nesta análise, a interface permitiu identificar com segurança elementos como loja, categoria, produto e carrinho. A aba Rede e o teste com o JavaScript desativado mostraram que o front-end é uma SPA que busca os dados por requisições, e o w3techs ajudou a identificar parte da infraestrutura, como o Cloudflare.

Por outro lado, o banco de dados, a organização interna do back-end, o uso real de Factory ou Singleton e o local onde as regras de negócio são validadas não podem ser confirmados de fora. Por isso, uma boa engenharia reversa precisa separar o que foi observado, o que foi deduzido e o que é apenas hipótese. O modelo descreve bem o que o sistema faz, mas não garante como ele foi implementado.

**2. Qual a importância da modelagem?**

A modelagem permite entender e discutir o sistema antes de mexer no código. Ela torna visíveis as entidades, as responsabilidades e os relacionamentos, serve de documentação e cria uma linguagem comum entre desenvolvedores, professores e clientes.

Ela também ajuda a encontrar problemas de projeto. Neste trabalho, ao modelar o cardápio ficou evidente que tamanho e número de sabores são características de uma pizza, mas aparecem na loja como produtos separados. Perceber isso levou à proposta de separar Produto, VariacaoDeProduto e GrupoDeOpcoes. Corrigir esse tipo de decisão no modelo é muito mais barato do que corrigir depois, com o sistema em produção e dados cadastrados.

**3. Qual a diferença entre um sistema real e um didático?**

O sistema didático tem escopo controlado e é feito para ensinar. Na Pizzaria do Seu João, temos acesso ao código, ao banco, aos testes e à documentação, e o sistema atende uma única pizzaria. É possível verificar cada decisão e errar sem prejudicar ninguém.

O sistema real precisa atender várias lojas e clientes ao mesmo tempo, manter-se disponível, proteger dados pessoais, integrar serviços externos (Cloudflare, Google Analytics, New Relic) e evoluir sem interromper as vendas. Uma falha pode significar pedidos perdidos e prejuízo para o lojista. Além disso, ele carrega decisões tomadas por prazo, custo ou compatibilidade, que nem sempre são as ideais, como o cadastro de cada combinação de pizza como um item. Em resumo, no didático a pergunta principal é se a solução está correta; no real, é também se ela continua funcionando com escala, mudanças e uso diário.

