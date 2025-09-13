
import Empresa from "./empresa";

export default class Descritor {
    public descrever(empresa: Empresa): void {
        console.log(`Razão social: ${empresa.razaoSocial}`)
        console.log(`Nome fantasia: ${empresa.nomeFantasia}`)
        console.log(`CNPJ: ${empresa.cnpj}`)
        console.log('---------------------------')
        console.log(`Endereço `)
        console.log(`Rua: ${empresa.endereco.rua}, Bairro: ${empresa.endereco.bairro}, Cidade: ${empresa.endereco.cidade}, Número: ${empresa.endereco.numero}\n`)
        console.log(`funcionários:`)
        
        empresa.funcionarios.forEach(funcionario => {
            console.log(`Nome: ${funcionario.nome}`)
            console.log(`matricula: ${funcionario.matricula}`)
            console.log(`CPF: ${funcionario.cpf}`)
            console.log(`Rua: ${funcionario.endereco.rua} Bairro: ${funcionario.endereco.bairro} Cidade: ${funcionario.endereco.cidade} numero: ${funcionario.endereco.numero}`)
        })
    }
}