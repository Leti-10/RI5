import Funcionario from "./funcionario"
import Endereço from "./endereço"

export default class Empresa{
    public razaoSocial: string
    public nomeFantasia: string
    public cnpj: string
    public endereco: Endereço
    public funcionarios: Funcionario[]
    constructor(funcionarios: Funcionario[], endereco: Endereço, razaoSocial: string, nomeFantasia: string, cnpj: string){
        this.razaoSocial = razaoSocial
        this.nomeFantasia = nomeFantasia
        this.cnpj = cnpj
        this.endereco = endereco
        this.funcionarios = funcionarios

    }
    public get getFuncionarios(): Funcionario[]{
        return this.funcionarios
    }
    public get getRazaoSocial(): string{
        return this.razaoSocial
    }
    public get getNomeFantasia(): string{
        return this.nomeFantasia
    }
    public getCnpj(): string{
        return this.cnpj
    }
    public getEndereco(): Endereço{
        return this.endereco
    }
}