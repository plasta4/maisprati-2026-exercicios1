const prompt = require('prompt-sync')();

const peso = prompt('Digite seu peso.')
const altura = prompt('Digite sua altura.')

const imc = peso / (altura ** 2)

const IMC_MINIMO_PESO_NORMAL = 18.5
const IMC_MINIMO_SOBREPESO = 25
const IMC_MINIMO_OBESIDADE = 30

if(imc < IMC_MINIMO_PESO_NORMAL){
    console.log('Baixo peso.')
} 
else if (imc >= IMC_MINIMO_PESO_NORMAL && imc < IMC_MINIMO_SOBREPESO){
    console.log('Peso normal.')
}
else if (imc >= IMC_MINIMO_SOBREPESO && imc < IMC_MINIMO_OBESIDADE){
    console.log('Sobrepeso.')
}
else {
    console.log('Obesidade.')
}