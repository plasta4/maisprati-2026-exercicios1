function vendaFactory(vendedor, valor){
    return {
        vendedor: vendedor,
        valor: valor,
    }
}

function sumarizarVendas(arrayVendas) {
    return arrayVendas.reduce((acumulador, venda) => {
        const { vendedor, valor } = venda;
        
        acumulador[vendedor] = (acumulador[vendedor] || 0) + valor;
        
        return acumulador;
    }, {});
}

const arrayVendas = [
    vendaFactory("Alice", 10),
    vendaFactory("Bob", 20),
    vendaFactory("Alice", 10),
    vendaFactory("Carlos", 30),
    vendaFactory("Alice", 50),
    vendaFactory("Bob", 5),
]

console.log(sumarizarVendas(arrayVendas))