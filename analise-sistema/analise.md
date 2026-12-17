# Análise do Sistema Real

## Parte 1 – Análise do Sistema Real

**1. Qual é o objetivo do sistema?**

É um Sistema PDV e Delivery Online Gratuito para pequenos estabelecimentos.

**2. Quais funcionalidades ele oferece?**

- O site exibe "Aberto!" e “Fechado” e o horário de funcionamento.



![Print da análise](imagens/image1.PNG)



- Regra de negócio de pedido mínimo R\$ 10,00.



![Print da análise](imagens/image2.PNG)



- Link para contato por WhatsApp e botão de compartilhar a loja.



![Print da análise](imagens/image3.PNG)





![Print da análise](imagens/image4.PNG)



- 

![Print da análise](imagens/image5.PNG)

Busca de itens por texto.

- 

![Print da análise](imagens/image6.PNG)

Navegação por categorias.

- Carrinho sempre visível ao lado do cardápio, com contador.



![Print da análise](imagens/image7.PNG)



- 

![Print da análise](imagens/image8.PNG)

Login opcional, já que dá para navegar sem entrar.

**3. Como o usuário interage com o sistema?**

O cliente acessa a loja pelo link, navega ou busca itens, escolhe um produto, adiciona ao carrinho, faz login e conclui o pedido. Tudo acontece em uma única página sem recarregar.

**4. Como os produtos estão organizados?**

- 

![Print da análise](imagens/image6.PNG)

**Categorias:** Pizzas, Salgados de Forno, Fatias de Torta, Salgados Fritos, Porções, Pastéis, Cachorro-quente, Bebidas e Cervejas. Dentro de cada categoria há uma lista vertical de cartões com nome, imagem e preço.

- 

![Print da análise](imagens/image9.PNG)

**Preço "A partir de":** o valor final depende de escolhas feitas depois (sabores, adicionais). Isso indica que o produto tem opções configuráveis.

- **Combinação**: O tamanho e número de sabores viraram produtos separados: "Pizza P - 1 sabor", "Pizza P - 2 sabores", "Pizza M - 1 sabor". Ou seja, a loja modela cada combinação como um item do cardápio, em vez de ter um produto "Pizza" com variações de tamanho.

> 

![Print da análise](imagens/image10.PNG)



- As imagens são um ícone genérico, o que indica uma **imagem padrão (placeholder)** quando o lojista não cadastra foto.



![Print da análise](imagens/image11.PNG)

## Parte 2 – Análise de Arquitetura

**• Tipo de arquitetura:**

O sistema segue uma arquitetura cliente-servidor em três camadas (apresentação, aplicação e dados), com o front-end desacoplado do back-end. O front-end é uma SPA que consome uma API. A plataforma também funciona como um SaaS multi-tenant, em que um mesmo sistema atende várias lojas. Essa conclusão se apoia em quatro observações.

- Primeiro, ao abrir a página com o JavaScript desativado, aparece apenas a mensagem "InstaDelivery doesn't work properly without JavaScript enabled", que é o texto padrão do Vue CLI. Isso mostra que a página chega praticamente vazia e que a interface é montada no navegador, o que explica por que carrinho, busca e categorias funcionam sem recarregar a página.

- 

![Print da análise](imagens/image12.PNG)

Segundo, a aba Rede, filtrada por Fetch/XHR, mostra duas requisições aos dados da loja, uma com o nome lucaspizzasesalgados e outra com um identificador UUID, ambas iniciadas por um arquivo chunk.js, que é código da própria aplicação. Isso indica que o front-end não recebe HTML pronto do servidor, e sim busca os dados por uma API depois que a tela carrega.

- Terceiro, a loja é identificada por um nome na URL e uma das requisições busca os dados exatamente dessa loja, o que sugere uma única aplicação parametrizada por loja, característica de um modelo multi-tenant (inferência).

- Quarto, o formato da API é provavelmente REST com respostas em JSON, mas isso é inferência e só se confirmaria inspecionando a resposta das requisições.

**• Possível divisão em camadas:**

1.  A camada de apresentação é a SPA em Vue, responsável por exibir cardápio, busca, categorias, carrinho e login. Há alta certeza sobre ela, pois o comportamento sem JavaScript e a origem das requisições a confirmam.

2.  A camada de aplicação é a API que recebe as requisições do front-end e devolve os dados da loja e do cardápio. A certeza é média, porque ela é deduzida das requisições XHR, sem acesso ao servidor.

3.  As regras de negócio, como pedido mínimo, loja aberta ou fechada, cálculo do total e validação do pedido, aparecem na interface, mas não é possível saber se são executadas no front-end ou no back-end. Por isso a certeza é baixa.

4.  A camada de dados armazena lojas, produtos, clientes e pedidos. Sabemos que ela existe, porque os dados vêm de fora do front-end, mas a tecnologia do banco de dados não é visível. A certeza sobre a existência é alta e sobre a tecnologia é apenas inferida.

5.  A camada da infraestrutura e os serviços transversais. O w3techs mostra que a plataforma usa o Cloudflare como CDN, proxy reverso e DNS, com HTTP/2 e HSTS, e a aba Rede mostra requisições de telemetria do Google Ads, do Google Analytics 4 e do New Relic. A certeza aqui é alta.

6.  

**• Existência de separação de responsabilidades**

Existe separação de responsabilidades em três níveis.

1.  O primeiro é entre front-end e back-end: o front-end apenas exibe a interface e coleta as ações do usuário, enquanto os dados vêm da API, o que permite evoluir a interface sem alterar os dados.

2.  O segundo é entre o negócio e o monitoramento: as requisições de métricas são feitas por scripts de terceiros e são independentes das que carregam o cardápio, então uma falha na telemetria não impede o pedido.

3.  O terceiro é entre infraestrutura e aplicação: o Cloudflare cuida de CDN, DNS e HTTPS sem fazer parte da lógica do sistema.

## Parte 3 – Análise de Design

- **Coesão:** alta no nível funcional aparente (catálogo, carrinho e checkout se comportam como módulos distintos).

- **Acoplamento:** o front depende totalmente do contrato da API. Há também acoplamento a serviços externos (Cloudflare, Analytics, Pixel). O modelo multi-tenant sugere uma única base de código parametrizada por loja.

- **Separação de responsabilidades:** boa no nível observável. O front-end em Vue cuida da exibição e da interação (cardápio, busca, carrinho e login), a API fornece os dados da loja e o Cloudflare assume CDN, proxy e DNS. A telemetria (Google Analytics, Google Ads e New Relic) usa requisições próprias, separadas das que carregam o cardápio. O ponto incerto são as regras de negócio, como pedido mínimo, loja aberta ou fechada e cálculo do total: sem o código, não é possível saber se ficam concentradas no back-end ou se parte delas está no front-end. O ideal é que o front-end as use apenas para orientar o usuário e que o back-end valide todas, pois o código que roda no navegador pode ser alterado pelo cliente.

## Parte 4 – Padrões de Projeto

1.  **O sistema aparenta utilizar padrões?**

> Sim, em especial padrões arquiteturais. O primeiro é o cliente-servidor, evidente pela separação entre o navegador e a API que fornece os dados da loja. O segundo é a arquitetura baseada em componentes, típica do Vue: cardápio, busca, categorias, carrinho e login funcionam como blocos independentes na tela, e o contador do carrinho muda sem recarregar a página. Esse comportamento sugere ainda o padrão Observer, que no Vue aparece como reatividade, em que a interface se atualiza provavelmente sozinha quando os dados mudam. Por fim, o Cloudflare funciona como proxy reverso entre o cliente e o servidor, o que lembra o padrão Proxy em nível de infraestrutura, e o uso de CDN distribui o conteúdo estático. Outro padrão provável é o de plataforma multi-tenant, já que a mesma aplicação atende várias lojas identificadas pelo endereço.

2.  **Onde poderiam existir Factory, Singleton e MVC?**

- MVC: o mais provável é que exista no back-end, com os modelos representando loja, produto, cliente e pedido, os controladores recebendo as requisições da API e a camada de dados fazendo a persistência. No front-end, o Vue segue uma variação do MVC chamada MVVM, em que o componente liga a visão aos dados por meio de um modelo reativo. Como o front-end não renderiza HTML pronto do servidor, a camada de visão do back-end praticamente não existe: a visão é a própria SPA, e a API apenas devolve os dados.

- Factory: poderia existir na criação de objetos que variam conforme o tipo. Os candidatos mais naturais são a forma de pagamento (Pix, cartão e dinheiro, cada uma com regras próprias), o tipo de pedido (entrega ou retirada, com ou sem endereço e taxa) e os diferentes tipos de produto do cardápio, que podem ter opções e adicionais. O fato de o preço aparecer como "a partir de" indica que o produto é montado a partir de várias escolhas, o que é um cenário típico para uma fábrica.

- Singleton: poderia existir nos recursos que devem ter uma única instância compartilhada. No servidor, são a conexão ou o pool de conexões com o banco e as configurações gerais da aplicação. No navegador, é a store de estado da aplicação, que guarda o carrinho e a loja atual e é única para toda a SPA. No Vue, bibliotecas de estado como Vuex e Pinia seguem essa lógica, embora o uso delas aqui seja uma suposição.

3.  **Onde poderiam ser aplicados?**

- Factory. Poderia ser aplicado em duas situações. A primeira é uma fábrica de pagamento (PagamentoFactory), que recebe a forma escolhida e devolve o objeto correto, com a validação e o fluxo de cada forma, de modo que acrescentar uma nova forma de pagamento não exija alterar o código do pedido. A segunda é uma fábrica de pedido (PedidoFactory), que monta um pedido de entrega ou de retirada aplicando a taxa e exigindo o endereço apenas quando necessário. Uma terceira aplicação seria resolver o problema observado no cardápio, em que tamanho e número de sabores viram produtos separados: uma fábrica de produto poderia montar o item a partir de um produto base e de suas variações, evitando repetir cadastros como "Pizza P - 1 sabor" e "Pizza P - 2 sabores".

- Singleton. Poderia ser aplicado ao pool de conexões com o banco, para que toda a aplicação reaproveite as mesmas conexões em vez de abrir uma nova a cada requisição, e a um gerenciador de configurações da plataforma. Em um sistema multi-tenant, é preciso ter cuidado: o que é único é a conexão e a configuração global, e não os dados de cada loja, que devem ser carregados por loja. Usar um Singleton para guardar dados de uma loja específica poderia misturar informações entre lojas, o que seria um erro grave.

- MVC. Poderia ser aplicado ao organizar o back-end em modelos, controladores e serviços, deixando as regras como pedido mínimo, loja aberta ou fechada e cálculo do total em uma camada de serviço independente da interface e do banco. Isso facilitaria os testes e permitiria reaproveitar as mesmas regras em outros canais, como um aplicativo móvel ou a integração com o WhatsApp. No front-end, o ideal é manter a separação entre componentes de exibição e a store de estado, para que a lógica do carrinho não fique espalhada pelos componentes.

## Parte 6 – Modelagem do Sistema

1.  **Identificaçao de Entidades:**

- Loja: o estabelecimento que usa a plataforma. É observada, pois a página mostra logo, horário, pedido mínimo e WhatsApp.

- Categoria: agrupamento de produtos, como Pizzas, Salgados de Forno e Pastéis. É observada nas abas do cardápio.

- Produto: item vendido, com nome, imagem e preço. É observado.

- GrupoDeOpcoes e Opcao: escolhas que o cliente faz ao montar o produto, como sabores e adicionais. São inferidas a partir do preço "a partir de".

- Cliente: quem faz o pedido. É inferido a partir do botão de login.

- Endereco: local de entrega do cliente. É inferido, pois o sistema oferece entrega.

- Carrinho e ItemCarrinho: a seleção temporária de produtos antes de fechar o pedido. São observados na lateral da página.

- Pedido e ItemPedido: o pedido confirmado e as linhas que o compõem. São inferidos, pois o fluxo termina em um pedido.

- Pagamento: forma e situação do pagamento do pedido. É inferido.

2.  **Definição de Classes:**

- **Classe Loja**  
  Atributos: id, nome, slug (nome usado na URL), logo, whatsapp, horarioAbertura, horarioFechamento, pedidoMinimo, taxaEntrega.  
  Métodos: estaAberta(), aceitaPedido(total), buscarProdutos(texto).

- **Classe Categoria**  
  Atributos: id, nome, ordem.  
  Métodos: listarProdutos().

- **Classe Produto**  
  Atributos: id, nome, descricao, imagem, precoBase, ativo.  
  Métodos: estaDisponivel(), calcularPreco(opcoesEscolhidas).

- **Classe GrupoDeOpcoes**  
  Atributos: id, nome, minimo, maximo (quantidade de escolhas permitida).  
  Métodos: validarSelecao(opcoesEscolhidas).

- **Classe Opcao**  
  Atributos: id, nome, precoAdicional.  
  Métodos: nenhum relevante.

- **Classe Cliente**  
  Atributos: id, nome, telefone.  
  Métodos: fazerLogin(), cadastrarEndereco(endereco), fazerPedido(carrinho).

- **Classe Endereco**  
  Atributos: id, rua, numero, bairro, complemento.  
  Métodos: formatar().

- **Classe Carrinho**  
  Atributos: itens (lista de ItemCarrinho).  
  Métodos: adicionarItem(produto, quantidade, opcoes), removerItem(item), alterarQuantidade(item, quantidade), calcularSubtotal(), esvaziar(), estaVazio().

- **Classe ItemCarrinho**  
  Atributos: quantidade, opcoesEscolhidas, observacao.  
  Métodos: calcularSubtotal().

- **Classe Pedido**  
  Atributos: id, dataHora, status, tipo (entrega ou retirada), subtotal, taxaEntrega, total.  
  Métodos: calcularTotal(), alterarStatus(novoStatus), cancelar().

- **Classe ItemPedido**  
  Atributos: nomeProduto, quantidade, precoUnitario, observacao.  
  Métodos: calcularSubtotal().

- **Classe Pagamento**  
  Atributos: id, forma (Pix, cartão ou dinheiro), valor, status.  
  Métodos: confirmar(), calcularTroco(valorPago).

3.  **Diagrama de Classes:**



![Diagrama de Classes](modelagem.png)



- **Relacionamentos**

1.  Loja e Categoria: composição. A categoria não existe sem a loja.

2.  Categoria e Produto: agregação. O produto é agrupado em uma categoria, mas continua existindo como cadastro se mudar de categoria.

3.  Produto e GrupoDeOpcoes: associação. O produto tem grupos de escolhas, como tamanho e sabor.

4.  GrupoDeOpcoes e Opcao: composição. A opção não existe fora do seu grupo.

5.  Cliente e Endereco: composição. O endereço pertence ao cliente que o cadastrou.

6.  Cliente e Pedido: associação. O cliente faz pedidos.

7.  Loja e Pedido: associação. A loja recebe pedidos.

8.  Carrinho e ItemCarrinho: composição. O item não existe sem o carrinho.

9.  ItemCarrinho e Produto: associação. O item referencia o produto escolhido.

10. Carrinho e Loja: associação. O carrinho é montado dentro de uma loja.

11. Carrinho e Cliente: associação opcional. O carrinho passa a se ligar ao cliente quando ele faz login.

12. Pedido e ItemPedido: composição. O item não existe sem o pedido.

13. ItemPedido e Produto: associação. Serve apenas de referência histórica.

14. Pedido e Pagamento: associação. Cada pedido tem um pagamento.

15. Pedido e Endereco: associação. O endereço é usado somente quando o pedido é de entrega.



1.  **Multiplicidade:**



1.  Loja 1 para Categoria 0..\*: uma loja tem nenhuma ou várias categorias, e cada categoria pertence a uma única loja.

2.  Categoria 1 para Produto 0..\*: uma categoria tem nenhum ou vários produtos, e cada produto está em uma única categoria.

3.  Produto 1 para GrupoDeOpcoes 0..\*: um produto tem nenhum ou vários grupos de opções, e cada grupo pertence a um produto.

4.  GrupoDeOpcoes 1 para Opcao 1..\*: um grupo tem pelo menos uma opção, e cada opção pertence a um único grupo.

5.  Cliente 1 para Endereco 0..\*: um cliente tem nenhum ou vários endereços, e cada endereço pertence a um cliente.

6.  Cliente 1 para Pedido 0..\*: um cliente faz nenhum ou vários pedidos, e cada pedido é de um único cliente.

7.  Loja 1 para Pedido 0..\*: uma loja recebe nenhum ou vários pedidos, e cada pedido é de uma única loja.

8.  Carrinho 1 para ItemCarrinho 0..\*: um carrinho tem nenhum ou vários itens, e cada item está em um único carrinho.

9.  ItemCarrinho \* para Produto 1: vários itens podem referenciar o mesmo produto, e cada item referencia um único produto.

10. Carrinho \* para Loja 1: uma loja pode ter vários carrinhos em andamento, e cada carrinho pertence a uma loja.

11. Carrinho 0..1 para Cliente 0..1: um carrinho pode estar ligado a no máximo um cliente (só após o login), e um cliente tem no máximo um carrinho ativo.

12. Pedido 1 para ItemPedido 1..\*: um pedido tem pelo menos um item, e cada item pertence a um único pedido.

13. ItemPedido \* para Produto 1: vários itens de pedido podem referenciar o mesmo produto, e cada item referencia um produto.

14. Pedido 1 para Pagamento 1: cada pedido tem exatamente um pagamento, e cada pagamento pertence a um pedido.

15. Pedido \* para Endereco 0..1: um pedido tem no máximo um endereço de entrega (nenhum se for retirada), e um endereço pode estar em vários pedidos.

