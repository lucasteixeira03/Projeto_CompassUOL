import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { BASE_URL, options } from '../k6.config.js';

export const metrics = {
    taxasSucessoBuscarProduto: new Rate('taxa_sucesso_Buscar_Produto'),
    taxasErroBuscarProduto: new Rate('taxa_erro_Buscar_Produto'),
    tempo: new Trend('tempo_execucao_Buscar_Produto')
};

export function buscarTodosProdutos() {
    const response = http.get(`${BASE_URL}/produtos`);

    // Log do resultado
     console.log(`Status: ${response.status}`);
     console.log(`Body: ${response.body}`);

    metrics.tempo.add(response.timings.duration);
    metrics.taxasSucessoBuscarProduto.add(response.status === 200);
    metrics.taxasErroBuscarProduto.add(response.status !== 200);

    check(response, {
        'Buscar todos os produtos bem sucedido': (r) => r.status === 200
    });

    return response.json();
}

// importando os dados da VUs
export { options };

// Função principal para executar as buscas
export default function () {
    // Busca todos os produtos
    buscarTodosProdutos();

    sleep(1);
}
 