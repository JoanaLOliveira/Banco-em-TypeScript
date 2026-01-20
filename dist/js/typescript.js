/* TIPOS PRIMITIVOS */
let valor = 3000;
let nome = "";
let isPago = false;
let qualquer = "";
qualquer = 22;
/* ARRAYS */
const lista = [];
lista.push(12, 23.6, 25, 90, 1.50);
/* ENUM */
var TipoTransacao;
(function (TipoTransacao) {
    TipoTransacao["DEPOSITO"] = "Dep\u00F3sito";
    TipoTransacao["TRANSFERENCIA"] = "Transfer\u00EAncia";
    TipoTransacao["PAGAMENTO_BOLETO"] = "Pagamento de Boleto";
})(TipoTransacao || (TipoTransacao = {}));
const novaTransacao = {
    tipoTransacao: TipoTransacao.PAGAMENTO_BOLETO,
    data: new Date(),
    valor: 0
};
