const prompt = require('prompt-sync')();

const array = []
const arrayMenores = []

for(let i = 0; i < 9; i++){
    const nome = prompt("Digite o nome.")
    const idade = Number(prompt("Digite a idade."))
    array.push([nome, idade])
}

for(let i = 0; i < array.length; i++){
    if(array[i][1] < 18){
        arrayMenores.push(array[i])
    }
}

console.table(arrayMenores);
