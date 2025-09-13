"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Empresa = /** @class */ (function () {
    function Empresa(funcionarios, endereco, razaoSocial, nomeFantasia, cnpj) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.cnpj = cnpj;
        this.endereco = endereco;
        this.funcionarios = funcionarios;
    }
    Object.defineProperty(Empresa.prototype, "getFuncionarios", {
        get: function () {
            return this.funcionarios;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Empresa.prototype, "getRazaoSocial", {
        get: function () {
            return this.razaoSocial;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(Empresa.prototype, "getNomeFantasia", {
        get: function () {
            return this.nomeFantasia;
        },
        enumerable: false,
        configurable: true
    });
    Empresa.prototype.getCnpj = function () {
        return this.cnpj;
    };
    Empresa.prototype.getEndereco = function () {
        return this.endereco;
    };
    return Empresa;
}());
exports.default = Empresa;
