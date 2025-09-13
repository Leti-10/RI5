import Descritor from "./modelo/descritorEmpresa";
import Empresa from "./modelo/empresa";
import Endereco from "./modelo/endereço";
import Funcionario from "./modelo/funcionario";
import Telefone from "./modelo/telefone";

let endereco = new Endereco(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo')
let telefone = new Telefone('011', '9-9999-9999')
let funcionario = new Funcionario('Tony Stark', '123456789', '999.999.999-99', endereco, telefone)
let funcionarios = [funcionario]


let empresa = new Empresa(funcionarios, endereco, 'ABC LTDA', 'Mercado online', '999-999-999-999-99')
let descritor = new Descritor()
descritor.descrever(empresa)