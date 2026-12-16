# Proposta de Arquitetura

Proposta para reorganizar o sistema da Pizzaria Tropykaly, aplicando o que foi feito na refatoração do
sistema didático (camadas, separação de responsabilidades, Factory e Singleton).

## Parte 8 – Organização em MVC e camadas

```mermaid
flowchart TB
    subgraph Apresentacao["Apresentação (View)"]
        V1[Templates da loja: cardápio, produto, carrinho]
        V2[Templates do painel administrativo]
    end
    subgraph Aplicacao["Aplicação (Controller)"]
        C1[CardapioController]
        C2[CarrinhoController]
        C3[PedidoController]
        C4[AdminController]
    end
    subgraph Dominio["Domínio (Model + Services)"]
        M1[Produto, Combo, Categoria, Adicional]
        M2[Pedido, ItemPedido, Carrinho]
        S1[PedidoService / PrecoService]
        F1[ProdutoFactory]
    end
    subgraph Infra["Infraestrutura"]
        R1[ProdutoRepository / PedidoRepository]
        DB[(Banco de dados)]
        IMG[Armazenamento de imagens]
        WA[Envio por WhatsApp]
    end
    V1 --> C1 & C2 & C3
    V2 --> C4
    C1 & C2 & C3 & C4 --> S1
    S1 --> M1 & M2
    F1 --> M1
    S1 --> R1 --> DB
    C4 --> IMG
    C3 --> WA
```

**Separação de responsabilidades**

| Camada | Responsabilidade | Não deve conter |
|---|---|---|
| View | Mostrar dados, formulários e botões | Regras de preço ou SQL |
| Controller | Receber a requisição, chamar o serviço e escolher a tela | Cálculos e acesso direto ao banco |
| Service/Domínio | Regras: preço, promoções, adicionais, loja aberta/fechada | HTML |
| Repository | Consultas e gravações no banco | Regras de negócio |

**Componentes principais:** `CardapioController`, `CarrinhoController`, `PedidoController`, `AdminController`,
`PedidoService`, `PrecoService`, `ProdutoFactory`, `ProdutoRepository`, `PedidoRepository`, `ConfigLoja`.

**Outras decisões**
- Separar a **loja pública** do **painel administrativo** em módulos independentes, com autenticação própria (hoje o link do painel aparece no rodapé da loja).
- Modelar **tamanho** como variação de `Produto`, em vez de repetir os sabores em uma categoria por tamanho.
- Expor uma **API** (JSON) usada pela loja e por um possível aplicativo (o site já oferece "Instalar App").

## Parte 9 – Aplicação de Padrões

### Factory
Criar o objeto certo a partir de um registro do banco, escondendo a lógica de escolha.

```php
class ProdutoFactory {
    private static array $tipos = [
        'pizza'  => Pizza::class,
        'combo'  => Combo::class,
        'esfirra'=> Esfirra::class,
        'bebida' => Bebida::class,
    ];

    public static function criar(array $registro): Produto {
        $classe = self::$tipos[$registro['tipo']] ?? throw new InvalidArgumentException('Tipo inválido');
        return new $classe($registro);
    }
}
```

- **Onde:** na leitura do cardápio (`ProdutoRepository`) e na criação de `ItemPedido` ao adicionar ao carrinho.
- **Por quê:** a loja tem tipos com regras diferentes (pizza por tamanho, combo com itens inclusos, bebida simples). A Factory evita `if/else` por tipo espalhados e facilita criar um tipo novo sem mexer no resto. É o mesmo ganho da `ProdutoFactory` da Pastelaria do Zé.

### Singleton
Garantir uma única instância de recursos compartilhados.

```php
class ConfigLoja {
    private static ?ConfigLoja $instancia = null;
    private function __construct(private array $dados) {}

    public static function getInstance(): ConfigLoja {
        return self::$instancia ??= new ConfigLoja(Banco::carregarConfiguracoes());
    }

    public function estaAberta(): bool { return $this->dados['aberta']; }
}
```

- **Onde:** (1) `ConfigLoja` (loja aberta/fechada, telefone, taxa de entrega); (2) conexão com o banco de dados; (3) `Carrinho` da sessão do cliente.
- **Por quê:** essas informações precisam ser as mesmas em todo o sistema. Uma única instância evita várias conexões abertas e telas mostrando "aberto" e "fechado" ao mesmo tempo. É a ideia usada em `PedidoController` e `PedidoRepository` na refatoração anterior.
- **Cuidado:** Singleton dificulta testes e esconde dependências; deve ser usado só nesses recursos realmente únicos.
