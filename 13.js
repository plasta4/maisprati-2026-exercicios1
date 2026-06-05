function empregadoFactory(matricula, nome, salarioBruto){
    return {
        matricula: matricula,
        nome: nome,
        salarioBruto: salarioBruto,
    }
}

function exibirContracheque(empregado) {
    const PERCENTUAL_INSS = 0.12;
    const deducaoInss = empregado.salarioBruto * PERCENTUAL_INSS;
    const salarioLiquido = empregado.salarioBruto - deducaoInss

    console.log("Matricula: " + empregado.matricula);
    console.log("Nome: " + empregado.nome);
    console.log("Salário bruto: " + empregado.salarioBruto);
    console.log("Dedução do INSS: " + deducaoInss);
    console.log("Salario Líquido: " + salarioLiquido);
    console.log("---");
}

const arrayEmpregados = [
    empregadoFactory(0, "Alice", 1000.00),
    empregadoFactory(1, "Bob", 1200.00),
    empregadoFactory(2, "Carlos", 1900.00),
    empregadoFactory(3, "Daniela", 3250.50),
    // Isso é só para simular a leitura da tabela de 80 funcionários. 
];

for(const empregado of arrayEmpregados){
    exibirContracheque(empregado);
}
