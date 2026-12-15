//Camada de Serviços e Persistência (services): isola o acesso e a gravação de dados no localStorage do navegador.
export class StorageService {
  salvarTotalParcial(valor) {
    localStorage.setItem("total", valor);
  }

  salvarUltimoPedido(valor) {
    localStorage.setItem("ultimoPedido", valor);
  }
}