const prompt = require('prompt-sync')();

const numero = Number(prompt('Digite seu número.'))

if(numero % 2 === 0){
    console.log('Número digitado é par.')
} 
else {
    console.log('Número digitado é impar.')
}