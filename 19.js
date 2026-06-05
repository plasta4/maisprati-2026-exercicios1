function novoObjeto(obj1, obj2){
    const novoObjeto = {... obj1};

    for(const chave in obj2){
        novoObjeto[chave] = obj2[chave];
    }

    return novoObjeto;
}

const obj1 = {
    a: 1,
    b: "b",
    c: [1, 2, 3, 4, 5],
    d: 100,
}

const obj2 = {
    c: [2, 3],
    d: 20,
    e: ["Teste", 1, 2],
    f: "Olá mundo!",
}

console.log(novoObjeto(obj1, obj2));