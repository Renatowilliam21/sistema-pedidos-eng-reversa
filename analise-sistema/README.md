# Engenharia Reversa, Arquitetura e Modelagem — Tropykaly Pizzas e Lanches

**Disciplina:** Arquitetura de Sistemas  
**Professor:** Prof. Dr. Renato William Rodrigues de Souza  
**Instituição:** IFCE Campus Boa Viagem — Curso de Análise e Desenvolvimento de Sistemas  
**Aluno:** Diego José Mourão
**Sistema Analisado:** [https://tropykalypizzaselanches.com.br/](https://tropykalypizzaselanches.com.br/)

---

## Descrição da Atividade

Análise de engenharia reversa comportamental (caixa-preta) aplicada a um sistema web real de pedidos em produção (**Pizzaria Tropykaly Tibiquari**), abrangendo arquitetura de software, design, comparação com o sistema didático da Prática 01, modelagem UML, padrões de projeto e propostas de melhoria.

### Estrutura da Pasta `/analise-sistema`

- `README.md`: Identificação do aluno, descrição da atividade e reflexão crítica (Parte 10).
- `analise.md`: Análise do sistema real, arquitetura e design (Partes 1, 2 e 3).
- `comparacao.md`: Tabela comparativa e diferenças entre sistema real e didático (Parte 5).
- `modelagem.png`: Diagrama de Classes UML com entidades, relacionamentos e multiplicidades (Parte 6).
- `arquitetura.md`: Detalhamento das classes modeladas e proposta de arquitetura em camadas/MVC (Partes 6 e 8).
- `melhorias.md`: Análise de padrões de projeto, problemas identificados e propostas de aplicação (Partes 4, 7 e 9).

---

## Parte 10 — Reflexão Crítica

1. **É possível modelar um sistema sem ver o código?**  
   **Sim.** Por meio da engenharia reversa comportamental (análise de caixa-preta), observa-se o fluxo de navegação, entradas, saídas, validações e regras de negócio visíveis na interface para inferir as entidades, atributos, métodos e relacionamentos de um modelo conceitual.

2. **Qual a importância da modelagem?**  
   A modelagem abstrai a complexidade técnica e oferece uma visão estruturada do domínio (via UML), facilitando o entendimento do sistema, a comunicação técnica, a identificação de gargalos arquiteturais e o planejamento seguro de evoluções.

3. **Qual a diferença entre sistema real e didático?**  
   O **sistema didático** tem escopo reduzido e regras simplificadas para fixar conceitos isolados em aula. Já o **sistema real em produção** lida com catálogo dinâmico, personalização de produtos, cálculo de entrega por localização, múltiplos meios de pagamento, responsividade móvel e integração operacional com o atendimento da loja.