// Operadores Aritiméticos(matematicos)
// let salario = 100;

// + , - , * , / , **

// console.log(salario + salario);
// console.log(salario - salario);
// console.log(salario * salario);
// console.log(salario / salario);
// console.log(5 ** 5);

// ++ --

// let idade = 18;
// console.log(idade++); ou // ++idade
// console.log(idade);



//   Operadores atribuição
// let valorTecladoGamer = 100;
// valorTecladoGamer = valorTecladoGamer + ValorTecladoGamer;
// valorTecladoGamer += valorTecladoGamer
// console.log(valorTecladoGamer);



//   Operadores de Igualdade
//   Igualdade Restrita
// console.log ( 1 === 1);
// console.log ( '1' === 1);


//   Igualdade Solta
// console.log ( 1 == 1);
// console.log ( '1' == 1);




//   Operador Ternário
//   Tem um cliente, mais de 100 pontos = premium, menos de 100 pontos = comum
// let pontos = 100
// let tipo = pontos > 100 ? 'premium' : 'comum';
// console.log(tipo);




//     Operadores Lógicos
//    Operador Lógico e (&&)
//    Retorna TRUE se os 2 operandos forem true

// console.log(false && true);

// EXEMPLO 2
//  let maiorDeIdade = true;
//  let possuiCarteiraTrabalho = true;
//  let podeAplicar = maiorDeIdade && possuiCarteiraTrabalho;
// console.log(podeAplicar);

//    Operador Lógico ou (||)
//    Retorna true se um dos operandos forem true
  let maiorDeIdade = false;
  let possuiCarteiraTrabalho = false;
  let podeAplicar = maiorDeIdade || possuiCarteiraTrabalho;
 console.log('pode aplicar: ',podeAplicar);

//    Operador NOT (!)
let candidatoRecusado = !podeAplicar;

console.log('Candidato Recusado',candidatoRecusado);

