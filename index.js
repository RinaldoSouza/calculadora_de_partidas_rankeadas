function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

function determinarNivel(vitorias) {
    let nivel;

    if (vitorias <= 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    return nivel;
}

const jogadores = [
    { vitorias: 8, derrotas: 3 },
    { vitorias: 15, derrotas: 5 },
    { vitorias: 35, derrotas: 10 },
    { vitorias: 65, derrotas: 20 },
    { vitorias: 85, derrotas: 15 },
    { vitorias: 95, derrotas: 10 },
    { vitorias: 120, derrotas: 30 }
];

for (let i = 0; i < jogadores.length; i++) {
    const vitorias = jogadores[i].vitorias;
    const derrotas = jogadores[i].derrotas;

    const saldoVitorias = calcularSaldo(vitorias, derrotas);
    const nivel = determinarNivel(vitorias);

    console.log(
        `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`
    );
}