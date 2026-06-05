function habitanteFactory(salario, numeroDeFilhos){
    return {
        salario: salario,
        numeroDeFilhos: numeroDeFilhos,
    }
}

function mediaDeSalarios(arrayHabitantes){
    const somaDosSalarios = arrayHabitantes.reduce((accumulator, habitante) => accumulator + habitante.salario, 0);
    const totalDeHabitantes = arrayHabitantes.length;
    
    return somaDosSalarios/totalDeHabitantes;
}

function mediaDeFilhos(arrayHabitantes){
    const somaDosFilhos = arrayHabitantes.reduce((accumulator, habitante) => accumulator + habitante.numeroDeFilhos, 0);
    const totalDeHabitantes = arrayHabitantes.length;
    
    return somaDosFilhos/totalDeHabitantes;
}

function maiorSalario(arrayHabitantes){
    let maiorSalario = arrayHabitantes[0].salario;
    for(let i = 0; i < arrayHabitantes.length; i++){
        maiorSalario = Math.max(maiorSalario, arrayHabitantes[i].salario);
    }
    return maiorSalario;
}

function porcentagemDeSalario(arrayHabitantes) {
    const SALARIO_MINIMO = 350;
    const totalDeHabitantes = arrayHabitantes.length;
    let contador = 0;

    for(const habitante of arrayHabitantes){
        if(habitante.salario < SALARIO_MINIMO) contador++;
    }

    return (contador/totalDeHabitantes)*100
}

const arrayHabitantes = [
    habitanteFactory(1000.00, 0),
    habitanteFactory(1200.00, 1),
    habitanteFactory(1900.00, 2),
    habitanteFactory(325.50, 3),
    // Isso é só para simular a leitura dos dados da prefeitura.
];

console.log("Media dos salários: " + mediaDeSalarios(arrayHabitantes));
console.log("Media dos filhos: " + mediaDeFilhos(arrayHabitantes));
console.log("Maior salário: " + maiorSalario(arrayHabitantes));
console.log("Porcentagem de pessoas com salário menor que R$350: " + porcentagemDeSalario(arrayHabitantes));