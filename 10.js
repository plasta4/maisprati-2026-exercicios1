const prompt = require('prompt-sync')();

let nome;
const array = []; 

for(let i = 0; i < 7; i++){
    nome = prompt("Digite o nome.")
    array.push(nome)
}

for(let i = array.length - 1; i >= 0; i--){
    console.log(array[i]);
}