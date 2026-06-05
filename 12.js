const prompt = require('prompt-sync')();

function pesoIdeal(sexo, altura) {
    switch(sexo){
        case "masculino":
            return (72.7 * altura) - 58;
        case "feminino":
            return (62.1 * altura) - 44.7
        default:
            return 0;
    }
}

const sexo = prompt("Digite seu sexo. (masculino ou feminino)").toLowerCase();
const altura = Number(prompt("Digite a altura em metros."));

const pesoIdeal = pesoIdeal(sexo, altura);

if(pesoIdeal > 0){
    console.log("Peso ideal: " + pesoIdeal);
} else{
    console.log("Ocorreu um erro ao calcular o peso ideal.")
}