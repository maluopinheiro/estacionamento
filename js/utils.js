
export function formatarTempo(tempo) {
    const minutos = tempo % 60;
    const horas = Math.floor(tempo / 60);

    let mensagem = "";

    if (horas > 0) {
        mensagem += `${horas} hora${horas > 1 ? "s" : ""}`;
    }

    if (minutos > 0) {
        if (horas > 0) {
            mensagem += " e ";
        }

        mensagem += `${minutos} minuto${minutos > 1 ? "s" : ""}`;
    }

    return mensagem;
}

export function formatarMoeda(valor) {
    return valor.toFixed(2);
}
