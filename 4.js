const prompt = require('prompt-sync')();

const opcao = prompt('Digite uma das opções: aluno, professor, administrador.')

switch(opcao){
    case 'aluno':
        console.log('Bem vindo, aluno.')
        break
    case 'professor':
        console.log('Bem vindo, professor.')
        break
    case 'administrador':
        console.log('Bem vindo, administrador.')
        break
    default:
        console.log('Opção inválida!')        
}
