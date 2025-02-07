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
        'Login bem sucedido - Produtos/cadastro': (r) => r.status === 200,
    });

    if (loginResponse.status === 200) {
        const token = loginResponse.json('authorization');
        const produto = gerarProdutoAleatorio();

        const produtoResponse = http.post(`${BASE_URL}/produtos`, JSON.stringify(produto), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });

        metrics.tempoProduto.add(produtoResponse.timings.duration);
        metrics.taxasSucessoProduto.add(produtoResponse.status === 201);
        metrics.taxasErroProduto.add(produtoResponse.status !== 201);

        check(produtoResponse, {
            'Cadastro de produto bem sucedido': (r) => r.status === 201,
        });
    }

    sleep(1);
}

 