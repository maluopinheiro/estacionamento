
export class Estacionamento {
    constructor() {
        this.tabelaPrecos = [
            { valor: 1.00, tempo: 30 },
            { valor: 1.75, tempo: 60 },
            { valor: 3.00, tempo: 120 }
        ].map(item => ({ ...item }));
    }

    calcularTempo(valorInserido) {
        if (!Number.isFinite(valorInserido) || valorInserido < 1.00) {
            return {
                tempo: null,
                troco: null,
                erro: "Valor insuficiente. O valor mínimo é R$1,00."
            };
        }

        const faixaExata = this.tabelaPrecos.find(
            item => item.valor === valorInserido
        );

        const melhorOpcao = this.tabelaPrecos.reduce(
            (melhor, item) => {
                if (
                    valorInserido >= item.valor &&
                    item.valor > melhor.valor
                ) {
                    return item;
                }

                return melhor;
            },
            { valor: 0, tempo: 0 }
        );

        const opcao = faixaExata || melhorOpcao;

        const troco = Number(
            (valorInserido - opcao.valor).toFixed(2)
        );

        return {
            tempo: opcao.tempo,
            troco: troco,
            erro: null
        };
    }
}
