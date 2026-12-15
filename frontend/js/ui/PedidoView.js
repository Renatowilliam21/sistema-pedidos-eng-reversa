//Camada de Apresentação (ui): isola toda a leitura e manipulação do DOM, sem conter regras de negócio.
export class PedidoView {
  constructor() {
    this.inputProduto = document.getElementById("produto");
    this.inputQuantidade = document.getElementById("qtd");
    this.listaElemento = document.getElementById("lista");
    this.totalElemento = document.getElementById("total");
  }

  obterDadosFormulario() {
    return {
      produto: this.inputProduto.value,
      quantidade: this.inputQuantidade.value
    };
  }

  renderizar(itens, total) {
    this.listaElemento.innerHTML = "";

    itens.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = `${item.produto.nome} | Qtd: ${item.quantidade} | R$ ${item.calcularSubtotal()}`;
      this.listaElemento.appendChild(li);
    });

    this.totalElemento.innerText = total;
  }

  exibirAlerta(mensagem) {
    alert(mensagem);
  }
}