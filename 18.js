function objetoArrays(dados) {
    const resultado = {}
    for(const dado in dados){
        if(Array.isArray(dados[dado])){
            resultado[dado] = dados[dado]}
        }
    return resultado;
}

const dados = {
    a: 1,
    b: "b",
    c: [1, 2, 3, 4, 5],
    d: 100,
    e: ["Teste", 1, 2],
    f: "Olá mundo!",
}

console.log(objetoArrays(dados))