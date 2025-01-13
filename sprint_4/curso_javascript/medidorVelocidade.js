// VELOCIDADE MÁXIMA DE ATE 70
// A CADA 5KM ACIMA DO LIMITE VOCE GANHA 1 PONTO NA CARTEIRA
// Math.Floor()
// Caso pontos maior que 12 => "Carteira suspendida"
verificarVelocidade(100);

function verificarVelocidade(velocidade){
    const velocidadeMaxima = 70;
    const kmPorPonto = 5
    if (velocidade <= velocidadeMaxima)
        console.log('OK');
    else {
        const pontos = Math.floor(((velocidade - velocidadeMaxima) / kmPorPonto));
        if (pontos >= 12)
            console.log('Carteira suspensa');
        else 
            console.log('Pontos', pontos);
    }
}