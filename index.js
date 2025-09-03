const entrada = require('prompt-sync')({sigint: false});

let papas = [];
let votos = [0, 0, 0, 0, 0];
let nomePapa;

for (let i = 0; i < 5; i++) {
    nomePapa = entrada(`Digite o nome do cardeal ${i + 1}: `);
    papas.push(nomePapa);
    console.log(`Cardeal cadastrado: ${nomePapa} (ID: ${i})`);
}

function votar() {
    votos = [0, 0, 0, 0, 0]; 
    console.log("\n Iniciando Votação ");

    for (let i = 0; i < 5; i++) {
        console.log(`\nCardeal ${papas[i]}, escolha em quem votar:`);

        let voto = Number(entrada(
            papas.map((nome, index) => `${nome} - Digite ${index}`).join("\n") +
            "\nDigite o número do seu voto: "
        ));

        if (voto >= 0 && voto < 5) {
            console.log(`Voto para ${papas[voto]}`);
            votos[voto] += 1;
        } else {
            console.log(" Voto nulo");
        }
    }

    
    console.log("\n Resultado da votação:");
    for (let i = 0; i < 5; i++) {
        console.log(`${papas[i]} recebeu ${votos[i]} voto(s).`);
    }

    
    for (let i = 0; i < 5; i++) {
        if (votos[i] >= 4) {
            console.log(`\n🎉 O novo papa eleito é: ${papas[i]} com ${votos[i]} votos!`);
            return true; 
        }
    }
    return false; 
}

let eleito = false;
while (!eleito) {
    eleito = votar();

    if (!eleito) {
        let opcao = entrada("\nNinguém atingiu 2/3. Deseja:\n1 - Nova votação\n2 - Encerrar\nEscolha: ");
        if (opcao === "2") {
            console.log("\n Votação encerrada sem papa eleito.");
            break;
        }
    }
}
