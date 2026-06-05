function positivoOuNegativo() {
    return Math.random() < 0.5 ? -1 : 1;
}

const matriz = []
const vetorC = []


for(let i = 0; i < 6; i++){
    const ajudante = []
    for(let j = 0; j < 8; j++){
        ajudante.push(positivoOuNegativo())
    }
    matriz.push(ajudante)
}

for(let i = 0; i < matriz.length; i++){
    let totalNegativos = 0
    for(let j = 0; j < matriz[i].length; j++){
        if(matriz[i][j] < 0) totalNegativos++
    }
    vetorC.push(totalNegativos)
}

console.table(matriz)
console.table(vetorC)