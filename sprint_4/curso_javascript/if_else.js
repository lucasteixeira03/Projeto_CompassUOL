// If... Else

// Se a hora estiver entre 06:00 até 12:00: Bom dia !
// Se estiver entre 12:00 ate 18:00: Boa tarde!
// Caso contrário: Boa Noite!

let hora = 10;

if (hora >= 5 && hora <= 12) {
    console.log("BOM DIA!");
}
else if (hora >= 13 && hora <= 18) {
    console.log("BOA TARDE!");
}
else if((hora >= 19 && hora <= 24) || (hora < 5)) {
    console.log("BOA NOITE!");
}
else {
    console.log("HORARIO FORA DO PADRAO!");
}