//Camada de Serviços e Controle (services - Padrão Singleton): garante uma única instância central para gerenciar o estado do pedido ativo.
import { Pedido } from "../models/Pedido.js";
import { ItemPedido } from "../models/ItemPedido.js";
import { ProdutoFactory } from "../factories/ProdutoFactory.js";
import { StorageService } from "./StorageService.js";

export class PedidoManager {
  static #instancia = null;

  constructor() {
    if (PedidoManager.#instancia) {
      return PedidoManager.#instancia;
    }

    this.pedidoAtual = new Pedido();
    this.storageService = new StorageService();
    PedidoManager.#instancia = this;
  }

  static getInstance() {
    if (!PedidoManager.#instancia) {
      PedidoManager.#instancia = new PedidoManager();
    }
    return PedidoManager.#instancia;
  }

  adicionarProduto(nomeProduto, quantidade) {
    const produto = ProdutoFactory.criarProduto(nomeProduto);
    const item = new ItemPedido(produto, quantidade);
    this.pedidoAtual.adicionarItem(item);
    this.#sincronizarTotal();
  }

  removerUltimo() {
    this.pedidoAtual.removerUltimoItem();
    this.#sincronizarTotal();
  }

  limparPedido() {
    this.pedidoAtual.limpar();
    this.#sincronizarTotal();
  }

  finalizarPedido() {
    const totalFinal = this.pedidoAtual.calcularTotalFinal();
    this.storageService.salvarUltimoPedido(totalFinal);
    this.limparPedido();
    return totalFinal;
  }

  obterItens() {
    return [...this.pedidoAtual.itens];
  }

  obterTotalAtual() {
    return this.pedidoAtual.calcularSubtotalGeral();
  }

  #sincronizarTotal() {
    const total = this.obterTotalAtual();
    this.storageService.salvarTotalParcial(total);
  }
}