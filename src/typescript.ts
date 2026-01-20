/* TIPOS PRIMITIVOS */
let valor:number = 3000;
let nome: string = "";
let isPago: boolean=false;
let qualquer: any="";
qualquer =22;

/* ARRAYS */
const lista:number[]=[];
lista.push(12,23.6,25,90,1.50);

/* TIPOS PERSONALIZADO */
type Transacao={
    tipoTransacao: TipoTransacao;
    data: Date;
    valor: number;
}

/* ENUM */
enum TipoTransacao{
    DEPOSITO="Depósito",
    TRANSFERENCIA="Transferência",
    PAGAMENTO_BOLETO="Pagamento de Boleto"
}

const novaTransacao: Transacao={
    tipoTransacao: TipoTransacao.PAGAMENTO_BOLETO,
    data: new Date(),
    valor: 0
}
