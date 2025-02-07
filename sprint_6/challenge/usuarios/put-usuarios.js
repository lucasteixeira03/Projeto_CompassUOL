import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BASE_URL, options } from '../k6.config.js';

export const metrics = {
    taxasSucesso: new Rate('taxa_sucesso'),
    taxasErro: new Rate('taxa_erro'),
    tempo: new Trend('tempo_execucao')
};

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

    // Cadastro do usuário
    const responseCadastro = http.post(`${BASE_URL}/usuarios`, JSON.stringify(usuario), {
        headers: { 'Content-Type': 'application/json' }
    });

    // Adiciona métricas para o cadastro
    metrics.tempo.add(responseCadastro.timings.duration);
    metrics.taxasSucesso.add(responseCadastro.status === 201);
    metrics.taxasErro.add(responseCadastro.status !== 201);

    // Validação do cadastro
    check(responseCadastro, {
        'PUT - Cadastro bem sucedido': (r) => r.status === 201,
        'resposta contém ID': (r) => r.json('_id') !== undefined,
    });

    // Log do resultado do cadastro
    // console.log(`Status Cadastro: ${responseCadastro.status}`);
    // console.log(`Body Cadastro: ${responseCadastro.body}`);

    // Atualização do nome do usuário
    if (responseCadastro.status === 201) {
        const userId = responseCadastro.json('_id');
        const novoNome = `Usuario Atualizado ${randomString(8)}`;

        // Payload de atualização com todos os campos obrigatórios
        const payloadAtualizacao = {
            nome: novoNome, // Altera apenas o nome
            email: usuario.email, // Mantém o email original
            password: usuario.password, // Mantém a senha original
            administrador: usuario.administrador // Mantém o status de administrador
        };

        // Log do payload de atualização
        // console.log(`Payload Atualização: ${JSON.stringify(payloadAtualizacao)}`);

        // Requisição PUT para atualizar o usuário
        const responseAtualizacao = http.put(`${BASE_URL}/usuarios/${userId}`, JSON.stringify(payloadAtualizacao), {
            headers: { 'Content-Type': 'application/json' }
        });

        // Adiciona métricas para a atualização
        metrics.tempo.add(responseAtualizacao.timings.duration);
        metrics.taxasSucesso.add(responseAtualizacao.status === 200);
        metrics.taxasErro.add(responseAtualizacao.status !== 200);

        // Log da resposta da atualização
        // console.log(`Resposta Atualização: ${responseAtualizacao.body}`);

        // Validação da atualização
        check(responseAtualizacao, {
            'PUT - Atualização bem sucedida': (r) => r.status === 200,
        });

        // Requisição GET para buscar o usuário atualizado
        const responseGet = http.get(`${BASE_URL}/usuarios/${userId}`);

        // Adiciona métricas para a requisição GET
        metrics.tempo.add(responseGet.timings.duration);
        metrics.taxasSucesso.add(responseGet.status === 200);
        metrics.taxasErro.add(responseGet.status !== 200);

        // Log da resposta da requisição GET
        // console.log(`Resposta GET: ${responseGet.body}`);

        // Validação do nome atualizado
        check(responseGet, {
            'PUT- Nome atualizado corretamente': (r) => r.json('nome') === novoNome,
        });

        // Log do resultado da atualização
        // console.log(`Status Atualização: ${responseAtualizacao.status}`);
        // console.log(`Body Atualização: ${responseAtualizacao.body}`);
    }

    sleep(1);
}