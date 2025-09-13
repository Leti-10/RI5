import Endereco from "./endereço"
import Telefone from "./telefone"

export default class Funcionario {
    public nome: string
    public matricula: string
    public cpf: string
    public endereco: Endereco
    public telefones: Telefone
    constructor(nome: string, matricula: string, cpf: string, endereco: Endereco, telefone: Telefone) {
        this.nome = nome
        this.matricula = matricula
        this.cpf = cpf
        this.endereco = endereco
        this.telefones = telefone
    }
    public get getNome(): string {
        return this.nome
    }
    public get getMatricula(): string {
       return this.matricula
    }
    public get getCpf(): string {
        return this.cpf
    }
    public get getEndereco(): Endereco {
        return this.endereco
    }
    public get getTelefone(): Telefone {
        return this.telefones
    }
}