const matriz = [];

for(let i = 0; i < 7; i++){
    const linha = [];
    for(let j = 0; j < 7; j++){
        if(i === j){
            linha.push(1);
        } else{
            linha.push(null);
        }
    }
    matriz.push(linha);
}

console.table(matriz);