const prompt = require('prompt-sync')();

const idade = Number(prompt('Digite a idade.'))

const IDADE_MINIMA_ADOLESCENTE = 13
const IDADE_MINIMA_ADULTO = 18
const IDADE_MINIMA_IDOSO = 60

if(idade < IDADE_MINIMA_ADOLESCENTE){
    console.log('Criança.')
} 
else if(idade >= IDADE_MINIMA_ADOLESCENTE && idade < IDADE_MINIMA_ADULTO) {
    console.log('Adolescente.')
}
else if(idade >= IDADE_MINIMA_ADULTO && idade < IDADE_MINIMA_IDOSO) {
    console.log('Adulto.')
}
else {
    console.log('Idoso.')
}