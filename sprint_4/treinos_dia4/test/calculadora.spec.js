import * as assert from 'assert'
import { expect } from 'chai' // Importação correta para ES Modules
import Calculadora from '../src/Calculadora.js'

describe('Testes de soma', () => {
    it('Deve somar 4 e 5 resultando em 9', () => {
        let resultado = Calculadora.soma(4, 5)
        expect(resultado).to.be.equal(9)
    })

    it('Deve somar -4 e 5 resultando em 1', () => {
        let resultado = Calculadora.soma(-4, 5)
        expect(resultado).to.be.equal(1)
    })
})

describe('Testes de subtração', () => {
    it('Deve subtrair 4 e 5 resultando em -1', () => {
        let resultado = Calculadora.sub(4, 5)
        expect(resultado).to.be.equal(-1)
    })
})

describe('Testes de Multiplicação', () => {
    it('Deve multiplicar 5 e 3 resultando em 15', () => {
        let resultado = Calculadora.mult(5, 3)
        expect(resultado).to.be.equal(15)
    })
})

describe('Testes de Divisão', () => {
    it('Deve dividir 15 e 5 resultando em 3', () => {
        let resultado = Calculadora.div(15, 5)
        expect(resultado).to.be.equal(3)
    })
})

describe("Teste Número Impar", () => {
    it("Deve verificar se 7 é ímpar", () => {
        expect(Calculadora.eImpar(7)).to.equal(true)
    })

    it("Deve verificar se 4 é ímpar", () => {
        expect(Calculadora.eImpar(4)).to.equal(false)
    })
})

describe("Teste Fatorial", () => {
    it("Deve calcular o fatorial de 4 resultando em 24", () => {
        let resultado = Calculadora.fatorial(4)
        expect(resultado).to.equal(24)
    })

    it("Deve verificar se tem erro ao calcular o fatorial de um número negativo", () => {
        expect(() => Calculadora.fatorial(-3)).to.throw("Fatorial não é permitido para números negativos");
    });

})


// VIDEO DAS AULAS ANTES DA CALCULADORA (para funcionar, tirar somente os /*  */)
/* describe('Meu primeiro teste', () => {
    it('Verificar a variavel "aux"', () => {
        let aux = 2
        // assert.strictEqual(aux, 2)
        expect(aux).to.be.equals(2).and.to.be.a('number')
        // expect(aux).to.be.a('number')
    });
    it.only('Verificar outra igualdade', () => {
        let aux = 'carro'
        // assert.strictEqual(aux, 'carro')
        expect(aux).to.be.equals('carro').and.not.equals('charrete')
    });
});

describe('Meu segundo teste', () => {
    it('Verificar uma desigualdade', () => {
        let aux = 2
        // assert.notStrictEqual(aux, '2')
        expect(aux).to.not.equal('2')
    });
    it('Verificar outra desigualdade', () => {
        let aux = 'carro'
        expect(aux).to.not.equal('charrete')
    });
}); */

