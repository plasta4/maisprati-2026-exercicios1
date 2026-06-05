const prompt = require('prompt-sync')();

const numero = Number(prompt('Digite seu numero.'))
let total = 1

for(let i = 1; i <= numero; i++){
    total *= i    
}

console.log('Fatorial: ' + total)