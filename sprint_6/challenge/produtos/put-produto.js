import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { SharedArray } from 'k6/data';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { BASE_URL, options } from '../k6.config.js';

// Usuários predefinidos
const usuarios = new SharedArray('usuarios', function () {
    const data = JSON.parse(open('../Utils/usuarios.json'));
    return data.usuarios;
});

// Métricas personalizadas
export const metrics = {
    taxasSucessoLogin: new Rate('taxa_sucesso_login'),
    taxasErroLogin: new Rate('taxa_erro_login'),
    tempoLogin: new Trend('tempo_login'),
    taxasSucessoProduto: new Rate('taxa_sucesso_produto'),
    taxasErroProduto: new Rate('taxa_erro_produto'),
    tempoProduto: new Trend('tempo_execucao_produto'),
};

// Função para gerar um produto aleatório
function gerarProdutoAleatorio() {
    const random = randomString(8);
    return {
        nome: `Produto Teste ${random}`,
        preco: Math.floor(Math.random() * 1000),
        descricao: `Descrição do produto ${random}`,
        quantidade: Math.floor(Math.random() * 100)
    };
}

// importando os dados da VUs
export { options };

// Função principal do teste
export default function () {
    const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];

    // Realiza o login
    const loginResponse = http.post(`${BASE_URL}/login`, JSON.stringify({
        email: usuario.email,
        password: usuario.password
    }), {
        headers: { 'Content-Type': 'application/json' }
    });

    metrics.tempoLogin.add(loginResponse.timings.duration);
    metrics.taxasSucessoLogin.add(loginResponse.status === 200);
    metrics.taxasErroLogin.add(loginResponse.status !== 200);

    check(loginResponse, {
        'Login bem sucedido - Put': (r) => r.status === 200,
    });

    if (loginResponse.status === 200) {
        const token = loginResponse.json('authorization');
        const produto = gerarProdutoAleatorio();

        // Cadastra o produto
        const produtoResponse = http.post(`${BASE_URL}/produtos`, JSON.stringify(produto), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });

        // Exibe o produto criado no console
        console.log(`Produto Criado: ${produtoResponse.body}`);

        metrics.tempoProduto.add(produtoResponse.timings.duration);
        metrics.taxasSucessoProduto.add(produtoResponse.status === 201);
        metrics.taxasErroProduto.add(produtoResponse.status !== 201);

        check(produtoResponse, {
            'Cadastro de produto bem sucedido - put': (r) => r.status === 201,
        });

        // Atualiza o produto (apenas o nome)
        if (produtoResponse.status === 201) {
            const produtoId = produtoResponse.json('_id');
            const novoNome = `Produto Atualizado ${randomString(8)}`;

            // Payload de atualização com todos os campos obrigatórios
            const payloadAtualizacao = {
                nome: novoNome, // Altera apenas o nome
                preco: produto.preco, // Mantém o preço original
                descricao: produto.descricao, // Mantém a descrição original
                quantidade: produto.quantidade // Mantém a quantidade original
            };

            // Requisição PUT para atualizar o produto
            const responseAtualizacao = http.put(`${BASE_URL}/produtos/${produtoId}`, JSON.stringify(payloadAtualizacao), {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': token
                }
            });

            // Adiciona métricas para a atualização
            metrics.tempoProduto.add(responseAtualizacao.timings.duration);
            metrics.taxasSucessoProduto.add(responseAtualizacao.status === 200);
            metrics.taxasErroProduto.add(responseAtualizacao.status !== 200);

            // Validação da atualização
            check(responseAtualizacao, {
                'Atualização de produto bem sucedida - put': (r) => r.status === 200,
            });

            // Requisição GET para buscar o produto atualizado
            const responseGet = http.get(`${BASE_URL}/produtos/${produtoId}`, {
                headers: {
                    'Authorization': token
                }
            });

            // Adiciona métricas para a requisição GET
            metrics.tempoProduto.add(responseGet.timings.duration);
            metrics.taxasSucessoProduto.add(responseGet.status === 200);
            metrics.taxasErroProduto.add(responseGet.status !== 200);

            // Validação do nome atualizado
            check(responseGet, {
                'Nome do produto atualizado corretamente - put': (r) => r.json('nome') === novoNome,
            });

            // Logs para depuração
            console.log(`Payload Atualização: ${JSON.stringify(payloadAtualizacao)}`);
            console.log(`Resposta Atualização: ${responseAtualizacao.body}`);
            console.log(`Resposta GET: ${responseGet.body}`);
        }
    }

    sleep(1);
}