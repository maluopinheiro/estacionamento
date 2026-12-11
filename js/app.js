
import { Estacionamento } from "./classes.js";

import {
    formatarTempo,
    formatarMoeda
} from "./utils.js";

const estacionamento = new Estacionamento();

const valorInput = document.getElementById("valor");
const calcular = document.getElementById("calcular");
const resultadoDiv = document.getElementById("resultado");

calcular.addEventListener("click", () => {
    const valorInserido = Number(valorInput.value);

    const resultado = estacionamento.calcularTempo(valorInserido);

    resultadoDiv.innerHTML = "";

    if (resultado.erro) {
        resultadoDiv.innerHTML = `
            <p class="mensagem-erro">
                ${resultado.erro}
            </p>
        `;

        return;
    }

    const mensagemTempo = formatarTempo(resultado.tempo);

    resultadoDiv.innerHTML = `
        <p>
            Tempo de estacionamento:
            <strong>${mensagemTempo}</strong>
        </p>

        <p>
            Troco:
            <strong>R$ ${formatarMoeda(resultado.troco)}</strong>
        </p>
    `;
});

// Testes dos métodos funcionais no console
console.log("Teste de cálculo:", estacionamento.calcularTempo(5));

console.log(
    "Teste de formatação:",
    formatarTempo(120)
);
