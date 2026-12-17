# Comparação entre os Sistemas

## Parte 5 – Comparação com o Sistema Didático

Sistema didático analisado: Pizzaria do Seu João, feito com Node.js, Express e MySQL, com front-end em HTML, CSS e JavaScript puro.

- **Arquitetura:**



- Sistema real: Arquitetura cliente-servidor em três camadas, com front-end SPA em Vue desacoplado de uma API, em modelo SaaS multi-tenant. A separação entre interface e dados é comprovada pelo comportamento, mas a organização interna do back-end não pode ser vista.

- Sistema didático: Aplicação monolítica em um único projeto Node, com API REST. O mesmo servidor Express entrega o front-end estático e a API. As camadas estão explícitas no código: rotas (HTTP), serviços (regras de negócio) e banco MySQL, acessado por um pool de conexões. Há rotas separadas para três perfis: cliente, cozinha/entregador e administrador.



- **Coesão:**



- Sistema real: Alta no nível funcional aparente. Cardápio, busca, carrinho e login se comportam como blocos distintos, o que é coerente com componentes Vue. A coesão interna do back-end não pode ser avaliada sem o código.

- Sistema didático: Alta nas regras de negócio. Cada serviço faz uma coisa só: calcular o total, validar o pedido, criar o pedido, controlar a transação, controlar as transições de status e validar sabores. Esses serviços têm testes automatizados que não dependem do banco. Há dois pontos fracos. Primeiro, nas rotas da cozinha e do admin existem consultas SQL escritas diretamente na rota, o que mistura tratamento HTTP com acesso a dados. Segundo, no front-end o arquivo script.js reúne cardápio, carrinho, painel da cozinha e tela de entregas em um único arquivo de cerca de 290 linhas.



- **Acoplamento**



- Sistema real: baixo entre front-end e back-end, já que o front depende apenas do contrato da API. Há acoplamento com serviços externos (Cloudflare, Google Analytics, Google Ads e New Relic), mas a falha deles não impede o pedido.

- Sistema didático: baixo entre as regras de negócio e o HTTP, pois os serviços não conhecem o Express. Por outro lado, as rotas dependem diretamente do pool do banco e do SQL, e o front-end compartilha variáveis globais (cardápio, carrinho e taxa de entrega). O arquivo admin.js repete funções que já existem em script.js, como a conversão para centavos e a função de chamada à API. Há ainda constantes de fuso horário fixas no cálculo do balanço, e a autenticação depende de uma senha única enviada em um cabeçalho e lida do arquivo .env.



- **Organização**



- Sistema real: organização em camadas e em módulos funcionais, com infraestrutura, aplicação e telemetria separadas, e categorias claras para o usuário.

- Sistema didático: estrutura de pastas clara (src/rotas, src/services, tests, public, docs), esquema do banco em um único arquivo (schema.sql) e documentação do projeto, com a tabela da API e os códigos HTTP no README e as regras e convenções em um arquivo de contexto. Há decisões bem definidas e aplicadas de forma consistente, como valores em centavos, preço copiado para o item do pedido, total recalculado no servidor e consultas parametrizadas.



- **Flexibilidade**



- Sistema real: alta no nível da plataforma, pois o mesmo sistema atende várias lojas apenas mudando os dados, e a interface evolui sem alterar o servidor. Pelo que foi observado, há uma limitação na modelagem de produtos, já que tamanho e número de sabores aparecem como itens separados do cardápio.

- Sistema didático: boa para mudar regras, pois adicionar um status ou uma forma de pagamento mexe em um serviço específico e é coberto por teste. O modelo de dados separa o sabor dos preços por tamanho em duas tabelas, o que evita a repetição de itens vista no sistema real. Em compensação, atende uma única pizzaria, os tamanhos das pizzas estão fixos no código, o pagamento é apenas informativo (o sistema não cobra) e o front-end não usa framework.

