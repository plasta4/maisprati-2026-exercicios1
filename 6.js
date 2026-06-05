const prompt = require('prompt-sync')();

const ladoA = Number(prompt('Digite o lado A.'))
const ladoB = Number(prompt('Digite o lado B.'))
const ladoC = Number(prompt('Digite o lado C.'))

let valido

if(ladoA < (ladoB + ladoC) && ladoB < (ladoA + ladoC) && ladoC < (ladoA + ladoB)){
    valido = true
} else {
    valido = false
}

if(valido){
    if(ladoA === ladoB || ladoA === ladoC || ladoB === ladoC){
        if(ladoA === ladoB && ladoB === ladoC){
            console.log('Triângulo equilátero.')
        } else {
            console.log('Triângulo isósceles.')
        }
    }
    else {
        console.log('Triângulo escaleno.')
    }
} 
else{
    console.log('Triangulo inválido.')
}