const prompt = require('prompt-sync')();

let saldoVitorias;
let qtdVitorias;
let qtdDerrotas;
let nivel;

let continuar = true;

while (continuar) {
    let qtdVitorias = prompt("Digite a quantidade de vitórias: ");
    let qtdDerrotas = prompt("Digite a quantidade de derrotas: ");
 

saldoVitorias = classificarNivel(qtdVitorias, qtdDerrotas);

if (saldoVitorias <= 10) {
    nivel = "Ferro";
} else if (saldoVitorias > 11 && saldoVitorias <= 20) {
    nivel = "Bronze"
} else if (saldoVitorias > 21 && saldoVitorias <= 50) {
    nivel = "Prata"
} else if (saldoVitorias > 51 && saldoVitorias <= 80) {
    nivel = "Ouro"
} else if (saldoVitorias > 81 && saldoVitorias <= 90) {
    nivel = "Diamante"
} else if (saldoVitorias > 91 && saldoVitorias <= 100)   {
    nivel = "Lendário"
} else if (saldoVitorias >= 101) {
    nivel = "Imortal"
}

    console.log("\n O herói tem saldo **" + saldoVitorias + "** está no nivel de **" + nivel + "** \n");
    let teste = prompt("Deseja testar outra classificação de nível? Digite 'S' ou 'N': ");
    console.log("\n");

    if (teste == "N" || teste == "n") {
        continuar = false;
    }

}

function classificarNivel(qtdVitorias, qtdDerrotas) {
    return qtdVitorias - qtdDerrotas;
}