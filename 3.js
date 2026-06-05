const prompt = require('prompt-sync')();

const nota = Number(prompt('Digite a nota.'))

const NOTA_MINIMA_RECUPERACAO = 4
const NOTA_MINIMA_APROVADO = 6

if(nota < NOTA_MINIMA_RECUPERACAO){
    console.log('Reprovado.')
} 
else if(nota >= NOTA_MINIMA_RECUPERACAO && nota < NOTA_MINIMA_APROVADO) {
    console.log('Recuperação.')
}
else {
    console.log('Aprovado.')
}