# Modelagem do Sistema (Parte 6)

![Diagrama de classes](modelagem.png)

## Identificação de entidades

`Loja`, `Banner`, `Categoria`, `Produto`, `Combo`, `Promocao`, `Adicional`, `Carrinho`, `ItemPedido`,
`Pedido`, `Cliente` e `Administrador`.

## Definição de classes (resumo)

| Classe | Atributos principais | Métodos principais |
|---|---|---|
| Loja | nome, endereco, telefone, aberta | estaAberta() |
| Banner | imagem, ordem | exibir() |
| Categoria | nome, descricao, slug | listarProdutos() |
| Produto | nome, descricao, preco, imagem, tamanho | calcularPreco() |
| Combo (herda de Produto) | itensInclusos | calcularPreco() |
| Promocao | titulo, desconto | aplicar(produto) |
| Adicional | nome, preco | (apenas dados) |
| Carrinho | subtotal | adicionarItem(), removerItem(), calcularSubtotal() |
| ItemPedido | quantidade, observacao | calcularSubtotal() |
| Pedido | data, status, total, enderecoEntrega | finalizar(), enviarPorWhatsApp() |
| Cliente | nome, telefone, endereco | fazerPedido() |
| Administrador | login, senha | gerenciarCardapio(), gerenciarBanners() |

## Relacionamentos e multiplicidade

- **Loja 1 — * Categoria** e **Loja 1 — * Banner** (agregação): a loja organiza seu cardápio e sua divulgação.
- **Categoria 1 — * Produto** (agregação): cada produto pertence a uma categoria, que o agrupa (ex.: "Sucos").
- **Combo → Produto** (herança): o combo é um produto com preço fixo e vários itens.
- **Produto * — * Adicional**: um produto oferece vários adicionais e um adicional serve a vários produtos.
- **Promocao * — * Produto**: uma promoção vale para vários produtos.
- **Cliente 1 — * Pedido** e **Cliente 1 — 1 Carrinho**: o cliente tem um carrinho e faz vários pedidos.
- **Pedido 1 ◆— 1..* ItemPedido** (composição): sem itens, o pedido não existe.
- **Carrinho 1 ◇— * ItemPedido** (agregação): o carrinho acumula itens antes de virar pedido.
- **ItemPedido * — 1 Produto** e **ItemPedido * — * Adicional**: cada item refere-se a um produto e pode ter adicionais.
- **Administrador * — 1 Loja**: quem administra a loja pelo painel.

## Justificativa

- O cardápio mostrado ao cliente tem a forma **Categoria → Produto**, e daí vêm essas duas classes.
- **Combo** foi modelado como especialização de `Produto` porque aparece na vitrine com nome, descrição e preço, igual aos demais itens.
- A rota `adicionais-<produto>` indica que cada produto pode ter **adicionais**, por isso `Adicional` é uma classe com associação muitos-para-muitos.
- O carrinho e o pedido são separados porque o carrinho é **temporário** e o pedido é **registrado** (data, status, total). O `ItemPedido` liga os dois e guarda a quantidade.
- Por observar `fechado.png` e o contato no rodapé, criei `Loja` (com estado aberta/fechada) e `Banner`, que são conteúdos configurados no painel.
- Em vez de uma categoria por tamanho de pizza, o atributo `tamanho` de `Produto` representa a variação (P, M, G, GG). Isso é uma **proposta**; o site real parece usar categorias separadas.
- Tudo é **inferência**: nomes de métodos e atributos são hipóteses coerentes com o comportamento observado.
