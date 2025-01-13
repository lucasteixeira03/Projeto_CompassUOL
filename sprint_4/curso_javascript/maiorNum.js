// ESCREVA UMA FUNÇÃO QUE USA 2 NUMEROS E RETORNA O MAIOR ENTER ELES

let valorMaior = max(10,10);
console.log(valorMaior);

function max(numero1,numero2) {
//    if(numero1 > numero2)
//        return numero1;
//    else return numero2;  // não precisa ser usado esse else
    
return numero1 > numero2 ? numero1: numero2; // simplificado com numero ternario
}