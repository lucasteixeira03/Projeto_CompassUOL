// DIVISIVEL POR 3 => Fizz
// DIVISIVEL POR 5 => Buzz
// DIVISIVEL POR 3 E 5 => FizzBuzz
// NÃO DIVISIVEL POR 3 OU 5 => entrada
// NÃO É UM NUMERO => 'Não é um numero'

const resultado = fizzBuzz(15);
console.log(resultado);

function fizzBuzz(entrada){
    if (typeof entrada !== 'number')
        return 'Não é um número';
    if (entrada % 3 === 0)
        return 'Fizz';
    if (entrada % 5 === 0)
        return 'Buzz';
    if (entrada % 3 === 0 && entrada % 5 === 0)
        return 'FizzBuzz';
    return entrada;
}