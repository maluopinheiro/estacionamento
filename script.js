//Receber valor inserido pelo usuário e calcular o tempo no estacionamento 
//Definir tempos baseado no valor inserido 
//Exibir o tempo correspondente ao valor e o troco (Se houver) 
//Exibir mensagem de erro se o valor for inválido

class Estacionamento {
    constructor() {
        this.tabelaPrecos = [
            { valor: 1.00, tempo: 30 },
            { valor: 1.75, tempo: 60 },
            { valor: 3.00, tempo: 120 },
        ];
    }

    calcularTempo(valorInserido) {

        if (valorInserido < 1.00) {
            return { tempo: null, troco: null, erro: "Valor insufiente. O valor mínimo é R$1,00." };
        }

        let tempoCalculado = 0;
        let troco = 0;

        for (const item of this.tabelaPrecos) {
            if (valorInserido >= item.valor) {
                tempoCalculado = item.tempo;
                troco = valorInserido - item.valor;
            } else {
                break;
            }
        }

        troco = troco.toFixed(2);

        return { tempo: tempoCalculado, troco: parseFloat(troco), erro: null };
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const estacionamento = new Estacionamento();
    const valorInput = document.getElementById('valor');
    const calcular = document.getElementById('calcular');
    const resultadoDiv = document.getElementById('resultado');

    calcular.addEventListener('click', () => {
        const valorInserido = parseFloat(valorInput.value);
        const resultado = estacionamento.calcularTempo(valorInserido);

        resultadoDiv.innerHTML = ''; // Limpa o resultado anterior

        if (resultado.erro) {
            resultadoDiv.innerHTML = `<p class="mensagem-erro">${resultado.erro}</p>`;
        } else {
            const minutos = resultado.tempo % 60;
            const horas = Math.floor(resultado.tempo / 60);

            let mensagemTempo = '';
            if (horas > 0) {
                mensagemTempo += `${horas} hora${horas > 1 ? 's' : ''}`;
            }
            if (minutos > 0) {
                if (horas > 0) {
                    mensagemTempo += ' e ';
                }
                mensagemTempo += `${minutos} minuto${minutos > 1 ? 's' : ''}`;
            }

            resultadoDiv.innerHTML = `
                <p>Tempo de estacionamento: <strong>${mensagemTempo}</strong></p>
                <p>Troco: <strong>R$ ${resultado.troco.toFixed(2)}</strong></p>
            `;
        }
    });
});



