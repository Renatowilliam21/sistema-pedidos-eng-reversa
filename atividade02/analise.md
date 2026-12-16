# Análise do Sistema Real – Pizzaria Tropykaly

> Método: engenharia reversa **sem acesso ao código**, por observação do comportamento e da estrutura
> pública do site. O que não pôde ser observado diretamente está marcado como **(inferência)**.

## O que foi observado

| Observação | O que indica |
|---|---|
| Link da home para `/index.php` | Back-end em **PHP** |
| URLs amigáveis: `/categoria-sabores-pizzas-g`, `/adicionais-combo-big-cheddar`, `/carrinho` | Roteamento por *rewrite*; uma rota por categoria e por produto |
| Imagens em `/sistema/painel/images/banner_rotativo/...` e `/produtos/...` com data e hora no nome | Existe um **painel administrativo** em `/sistema`, e os arquivos são enviados por ele |
| Metadado `author: SJ INFORMATICA` e `keywords: delivery interativo` | Produto de uma empresa de software (sistema de delivery pronto para várias lojas, **(inferência)**) |
| Texto "First slide" nos banners | Carrossel padrão do **Bootstrap** **(inferência)** |
| Botão "Instalar App" | O site pode ser instalado no celular (**PWA**, **(inferência)**) |
| Imagem `fechado.png` no rodapé | Existe estado **loja aberta/fechada** |
| Carrinho com "Subtotal: R$" e "Ver carrinho" | Carrinho mantido durante a navegação |
| Contato por WhatsApp, Instagram e endereço (Tibiquari, Boa Viagem-CE) | O fechamento do pedido pode envolver o WhatsApp (**inferência**) |

*Limitação:* as páginas internas (produto, carrinho e checkout) não puderam ser carregadas na coleta
automática, então os fluxos de adicionais, pagamento e entrega são inferidos pela URL
`adicionais-...` e pelo comportamento típico desse tipo de sistema. Confirme no navegador antes de entregar.

## Parte 1 – Análise do Sistema Real

**1. Objetivo.** Ser o canal de **vendas online (delivery)** da pizzaria: mostrar o cardápio, permitir
montar um carrinho e fazer o pedido sem ligar para a loja.

**2. Funcionalidades**
- Cardápio por **categorias** (pizzas por tamanho, brotinho, esfirras, sanduíches, hambúrgueres, sucos, vitaminas, refrigerantes, porções).
- Seção de **combos** com preço fixo (de R$ 38,00 a R$ 48,00) e aba de **promoções**.
- **Banners rotativos** de divulgação.
- Página de produto com **adicionais** (rota `adicionais-<produto>`).
- **Carrinho** com subtotal e página `/carrinho`.
- Indicação de **loja fechada**, contato por **WhatsApp**, Instagram e instalação como aplicativo.
- **Painel administrativo** (`/sistema`) para a loja manter produtos, banners e preços.

**3. Interação do usuário.** Fluxo inferido: entra na home → escolhe uma aba (*Categorias*, *Combos* ou
*Promoções*) → abre uma categoria ou um combo → escolhe o produto e os adicionais → adiciona ao carrinho
→ confere em "Ver carrinho" → finaliza o pedido (entrega e contato).

**4. Organização dos produtos.** Hierarquia **Categoria → Produto**, com contagem de itens por categoria
(ex.: Pizzas G: 35 itens, Brotinho: 36, Esfirras Salgadas: 27, Porções: 2). As **pizzas têm uma categoria
por tamanho** (P, M, G, GG), cada uma com quase os mesmos ~34 sabores. Os **combos** formam uma lista
própria, em destaque, com nome, descrição resumida (cortada com "...") e preço.

## Parte 2 – Análise de Arquitetura

**Tipo de arquitetura.** Aplicação **web cliente-servidor**, com renderização no servidor (**PHP**) e
banco de dados relacional (**inferência**: cardápio, pedidos e usuários do painel precisam persistir). É um
**monolito**, com loja pública e painel no mesmo sistema (`/` e `/sistema`).

**Possível divisão em camadas**

| Camada | Evidência / inferência |
|---|---|
| Apresentação | Páginas HTML com Bootstrap, carrossel, cards de categoria e produto |
| Lógica de aplicação | Scripts PHP que montam carrinho, calculam subtotal e tratam rotas |
| Dados | Banco de dados (cardápio, pedidos) e pasta de imagens enviadas pelo painel |
| Administração | Painel `/sistema/painel`, separado da loja do cliente |

**Separação de responsabilidades.** **Parcial.** Há duas separações claras: (1) loja pública × painel
administrativo e (2) imagens e conteúdo enviados pelo painel × páginas da loja. Dentro de cada parte, não
dá para afirmar que haja camadas de código separadas; sistemas PHP desse tipo costumam misturar HTML, regras
e consultas SQL no mesmo arquivo **(inferência)**.

## Parte 3 – Análise de Design

- **Coesão: média a boa na visão do usuário** (os módulos são por assunto: categorias, combos, promoções, carrinho). Internamente não se pode garantir, mas o painel separado sugere módulos por função.
- **Acoplamento: médio a alto (inferência).** Um sistema único, em PHP, com HTML gerado pelo servidor, tende a acoplar tela, regra de negócio e acesso a dados. A dependência do **WhatsApp** (e de serviços externos) também acopla o fechamento do pedido a um canal.
- **Separação de responsabilidades: parcial.** Boa entre loja e painel; fraca em evidência de camadas internas. O cardápio com **uma categoria por tamanho de pizza** mostra que o modelo de dados mistura "produto" com "tamanho", em vez de ter variações.

## Parte 4 – Padrões de Projeto

**1. O sistema usa padrões?** Sim, de forma implícita:
- **MVC (inferência):** URLs amigáveis levam a "controladores" (categoria, adicionais, carrinho), que usam "modelos" (produtos, categorias) e "visões" (páginas HTML).
- **Front Controller / roteamento:** todas as rotas passam por um ponto de entrada (`index.php`, **inferência**).
- **Template / componentes de interface:** o mesmo card de categoria e de produto se repete em toda a página.
- **Carrossel e abas:** componentes de interface prontos do Bootstrap.

**2 e 3. Onde Factory, Singleton e MVC poderiam existir**

| Padrão | Onde poderia ser aplicado |
|---|---|
| **Factory** | Criar o objeto certo conforme o tipo: `Pizza` (com tamanho), `Combo`, `Esfirra`, `Bebida` a partir de um registro do banco; criar `ItemPedido` já validado |
| **Singleton** | Conexão com o banco de dados, configurações da loja (aberta/fechada, taxa de entrega, telefone) e o carrinho da sessão |
| **MVC** | Separar rotas/controladores (`CardapioController`, `CarrinhoController`, `PedidoController`), modelos (`Produto`, `Categoria`, `Pedido`) e visões (templates) |
