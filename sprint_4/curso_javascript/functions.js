// Verbo + Substantivo
let corSite = "azul";

function resetaCor(cor,tonalidade){
    corSite = cor + ' ' + tonalidade;
};

console.log(corSite);
resetaCor("verde","claro");
console.log(corSite);



/* EXEMPLO 1
let corSite = "azul";

function resetaCor(){
    corSite = "";
};

console.log(corSite);
resetaCor();          //chamou a função e ficou vazio
console.log(corSite); */



/* EXEMPLO 2
let corSite = "azul";

function resetaCor(cor){
    corSite = cor;
};

console.log(corSite);
resetaCor("vermelho");
console.log(corSite); */



