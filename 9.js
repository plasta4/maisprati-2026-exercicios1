let total = 1
let numeroAnterior = 0
let ajudante

for(let i = 0; i < 10; i++){
    console.log(total)
    ajudante = numeroAnterior
    numeroAnterior = total
    total += ajudante
}