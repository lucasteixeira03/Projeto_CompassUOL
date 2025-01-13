
export default class Calculadora {

    static soma(a, b) {
        return a + b
    }

    static sub(a, b) {
        return a - b
    }

    static mult(a, b) {
        return a * b
    }

    static div(a, b) {
        return a / b
    }

    static eImpar(a) {
        return a % 2 !== 0
    }

    static fatorial(n) {
        if (n < 0) {
            throw new Error("Fatorial não é permitido para números negativos");
        }
        let resultado = 1;
        for (let i = 1; i <= n; i++) {
            resultado *= i;
        }
        return resultado;
    }


}