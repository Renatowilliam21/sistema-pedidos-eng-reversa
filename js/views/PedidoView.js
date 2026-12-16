/**
 * Visão: único lugar que toca no DOM e em alert().
 * Não contém regra de negócio.
 */
class PedidoView {
  lerFormulario() {
    return {
      produto: document.getElementById("produto").value,
      qtd: document.getElementById("qtd").value
    };
  }

  renderizar(itens, total) {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    itens.forEach(item => {
      const li = document.createElement("li");
      // textContent evita injeção de HTML (o original usava innerHTML)
      li.textContent =
        item.produto.nome.toLowerCase() +
        " | Qtd: " + item.qtd +
        " | R$ " + item.subtotal();
      lista.appendChild(li);
    });

    document.getElementById("total").textContent = total;
  }

  mostrarMensagem(texto) {
    alert(texto);
  }
}
