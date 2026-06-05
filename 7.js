const prompt = require('prompt-sync')();

let numero = Number(prompt('Digite seu numero.'))
let total = 0
let quantidadeDeNumeros = 0

while(numero !== 0){
    total += numero
    quantidadeDeNumeros++
    numero = Number(prompt('Digite seu numero.'))
}
console.log('Media dos números: ' + total/quantidadeDeNumeros)