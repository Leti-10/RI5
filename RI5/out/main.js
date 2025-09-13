"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var descritorEmpresa_1 = __importDefault(require("./modelo/descritorEmpresa"));
var empresa_1 = __importDefault(require("./modelo/empresa"));
var endere_o_1 = __importDefault(require("./modelo/endere\u00E7o"));
var funcionario_1 = __importDefault(require("./modelo/funcionario"));
var telefone_1 = __importDefault(require("./modelo/telefone"));
var endereco = new endere_o_1.default(123, 'Av. Paulista', 'Jardim Paulista', 'São Paulo');
var telefone = new telefone_1.default('011', '9-9999-9999');
var funcionario = new funcionario_1.default('Tony Stark', '123456789', '999.999.999-99', endereco, telefone);
var funcionarios = [funcionario];
var empresa = new empresa_1.default(funcionarios, endereco, 'ABC LTDA', 'Mercado online', '999-999-999-999-99');
var descritor = new descritorEmpresa_1.default();
descritor.descrever(empresa);
