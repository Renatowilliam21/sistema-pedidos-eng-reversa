# Problemas Identificados e Melhorias Propostas

> Problemas inferidos pela observação do site. Itens marcados com **(observado)** foram vistos na página;
> os demais são **(inferência)**.

## Parte 7 – Problemas identificados

| # | Problema | Categoria | Evidência |
|---|---|---|---|
| 1 | Cardápio de pizzas **duplicado por tamanho** (P, M, G, GG, com ~34 sabores cada) | Modelagem / manutenção | **(observado)** quatro categorias quase iguais; mudar um sabor exige mexer em quatro lugares |
| 2 | Monolito em PHP, com tela, regra e dados provavelmente misturados | Limitação de arquitetura / acoplamento | **(inferência)** |
| 3 | Link do **painel administrativo** (`/sistema`) exposto no rodapé público | Segurança / arquitetura | **(observado)** |
| 4 | Links vazios (`#`) nos cards de combo e link do Instagram quebrado (`instagram.com//`) | Qualidade / manutenção | **(observado)** |
| 5 | Descrições cortadas com "..." e textos genéricos ("Várias opções de sabores", "category-thumb", "First slide") | Usabilidade e acessibilidade | **(observado)** |
| 6 | Mesmo link repetido várias vezes por categoria (imagem, título, botão) | Duplicação no front-end | **(observado)** |
| 7 | Dependência do WhatsApp para fechar pedidos, sem controle do pedido no sistema | Acoplamento externo / rastreabilidade | **(inferência)** |
| 8 | Sistema genérico ("delivery interativo") difícil de personalizar para a loja | Flexibilidade / manutenção | **(inferência)** |
| 9 | Difícil testar regras (preço, promoção, adicionais) sem a interface | Dificuldade de manutenção | **(inferência)** |

## Melhorias propostas

| Problema | Melhoria |
|---|---|
| 1 | Criar a entidade **Variação/Tamanho** (ou `tamanho` em `Produto`) e manter cada sabor **uma única vez**, com preço por tamanho |
| 2 e 9 | Adotar **MVC + camadas** (ver `arquitetura.md`) com `PedidoService` e `PrecoService` testáveis sem a interface |
| 3 | Mover o painel para endereço não divulgado, exigir autenticação forte e **não exibir o link** na loja pública |
| 4 e 5 | Corrigir links, preencher textos alternativos (`alt`) e descrições completas, com "ver mais" em vez de cortar o texto |
| 6 | Criar **componentes reutilizáveis** de card de categoria e de produto (um link por card) |
| 7 | Registrar o pedido no próprio sistema (`PedidoRepository`) e só **notificar** pelo WhatsApp, com status de acompanhamento |
| 8 | Usar **Factory** para tipos de produto e **configuração por loja** (`ConfigLoja` como Singleton) |

**Resultado esperado:** menos duplicação, manutenção mais simples do cardápio, regras testáveis, painel
mais seguro e uma base pronta para evoluir (API, aplicativo e novos tipos de produto).
