# Comparação: Sistema Real × Sistema Didático

Sistema real: **Pizzaria Tropykaly**. Sistema didático: **Pastelaria do Zé** (atividade anterior),
considerado em dois momentos: **original** (`script.js` único) e **refatorado** (camadas, Factory e Singleton).

## Parte 5 – Tabela comparativa

| Critério | Sistema Real (Tropykaly) | Sistema Didático (original) | Didático refatorado |
|---|---|---|---|
| **Arquitetura** | Cliente-servidor, PHP + banco, loja e painel separados (monolito) | Nenhuma: um `script.js` com estado global | Camadas (View, Controller, Domínio, Repositório) |
| **Coesão** | Média a boa (módulos por assunto) | Baixa (`adicionar()` valida, calcula, guarda e desenha) | Alta (uma classe, um motivo para mudar) |
| **Acoplamento** | Médio a alto (inferido: tela, regra e dados no mesmo código PHP) | Alto (DOM, globais e localStorage misturados) | Baixo (dependência de cima para baixo, sem DOM nas regras) |
| **Organização** | Organizado por URL e categorias; painel à parte; cardápio com duplicação por tamanho | Um arquivo, funções soltas, código duplicado (`calcularTotal`) | Pastas por responsabilidade, um arquivo por classe |
| **Flexibilidade** | Alta para o dono (painel permite mudar cardápio sem programar); baixa para evoluir o código (monolito) | Baixa: novo produto exige mexer em vários `if` | Alta: novo produto = nova classe + registro na Factory |

## Principais diferenças

1. **Escala e propósito.** O sistema real atende clientes de verdade (cardápio com centenas de itens,
   imagens, banners, loja aberta/fechada, painel). O didático tem 4 produtos e uma tela.
2. **Quem muda o sistema.** No real, o dono altera o cardápio pelo **painel**, sem mexer em código. No didático,
   preços e produtos estão dentro do código.
3. **Persistência.** O real usa banco e arquivos de imagem; o didático usa só `localStorage`.
4. **Dívida técnica.** Os dois têm acoplamento e mistura de responsabilidades, mas no real isso é inferido
   e fica "escondido" atrás da interface; no didático o problema está exposto no código.
5. **Redundância de modelo.** O real repete ~34 sabores em 4 categorias de pizza (P, M, G, GG). O didático
   repetia a regra de preço em vários `if`. Em ambos falta um conceito de **variação** (tamanho) ou de **fábrica**.

## Parte 10 – Reflexão Crítica

**1. É possível modelar um sistema sem ver o código?** Sim, com limites. É possível **inferir** entidades,
fluxos e camadas observando telas, URLs, dados exibidos, textos e comportamento (foi o que se fez aqui).
Mas a modelagem é uma **hipótese**: não dá para garantir métodos internos, regras ocultas nem como os dados
são armazenados. Por isso a modelagem deve ser justificada e revisada quando surgir mais evidência.

**2. Qual a importância da modelagem?** Modelar obriga a pensar em **entidades, responsabilidades e
relacionamentos** antes de programar. Ajuda a comunicar o sistema para outras pessoas, a achar problemas
(duplicação, acoplamento) cedo e a evoluir o sistema com segurança. Sem modelo, cada mudança vira tentativa e erro.

**3. Diferença entre sistema real e didático.** O sistema real tem **requisitos concretos e restrições**
(clientes, dinheiro, disponibilidade, segurança, manutenção por equipes) e arquitetura que cresce ao longo do
tempo. O didático é pequeno e foi feito para **expor problemas de propósito**. O real mostra que "funcionar"
não basta, e que decisões de design aparecem como custo de manutenção e dificuldade de mudar.
