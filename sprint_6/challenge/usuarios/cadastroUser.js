import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BASE_URL, options } from '../k6.config.js';

// metricas
export const metrics = {
    taxasSucesso: new Rate('taxa_sucesso'),
    taxasErro: new Rate('taxa_erro'),
    tempo: new Trend('tempo_execucao')
};


// Função para gerar dados aleatórios
function gerarUsuarioAleatorio() {
    const random = randomString(8);
    return {
        nome: `Usuario Teste ${random}`,
        email: `usuario.${random}@teste.com`,
        password: 'teste123',
        administrador: 'true'
    };
}

export { options };

// Função principal do teste
export default function () {
    const usuario = gerarUsuarioAleatorio();

    const response = http.post(`${BASE_URL}/usuarios`, JSON.stringify(usuario), {
        headers: { 'Content-Type': 'application/json' }
    });

    metrics.tempo.add(response.timings.duration);
    metrics.taxasSucesso.add(response.status === 201);
    metrics.taxasErro.add(response.status !== 201);

    // Validação
    check(response, {
        'cadastro bem sucedido': (r) => r.status === 201,
    });

    // Log do resultado
     console.log(`Status: ${response.status}`);
     console.log(`Body: ${response.body}`);

    sleep(1);
}
 