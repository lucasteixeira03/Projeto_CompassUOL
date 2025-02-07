import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { BASE_URL, options } from '../k6.config.js';

// metricas
export const metrics = {
    taxasSucesso: new Rate('taxa_sucesso'),
    taxasErro: new Rate('taxa_erro'),
    tempo: new Trend('tempo_execucao')
};

// importando os dados da VUs
export { options };

// Função para buscar todos os usuários
export function buscarTodosUsuarios() {
    const response = http.get(`${BASE_URL}/usuarios`);

    // Log do resultado 
    // console.log(`Status: ${response.status}`);
    // console.log(`Body: ${response.body}`);

    metrics.tempo.add(response.timings.duration);
    metrics.taxasSucesso.add(response.status === 200);
    metrics.taxasErro.add(response.status !== 200);

    check(response, {
        'Buscar todos os usuários bem sucedido': (r) => r.status === 200
    });

    return response.json();
}

// Função principal para executar as buscas
export default function () {

    buscarTodosUsuarios();

    sleep(1);
}
 