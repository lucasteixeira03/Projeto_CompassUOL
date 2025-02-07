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
    taxasSucessoDelete: new Rate('taxa_sucesso_delete'),
    taxasErroDelete: new Rate('taxa_erro_delete'),
    tempoDelete: new Trend('tempo_execucao_delete'),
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
        'Login bem sucedido - Produtos/Delete': (r) => r.status === 200,
    });

    if (loginResponse.status === 200) {
        const token = loginResponse.json('authorization');

        // Cria um produto para depois excluí-lo
        const produto = gerarProdutoAleatorio();
        const produtoResponse = http.post(`${BASE_URL}/produtos`, JSON.stringify(produto), {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            }
        });

        // Log da resposta da criação do produto
         console.log('Resposta da criação do produto:', JSON.stringify(produtoResponse.body));

        if (produtoResponse.status === 201) {
            // Extrai o ID do produto da resposta (usando '_id')
            const produtoId = produtoResponse.json('_id'); // Ajustado para '_id'
             console.log(`Produto criado: ${produto.nome} (ID: ${produtoId})`);

            // Exclui o produto criado
            const deleteResponse = http.del(`${BASE_URL}/produtos/${produtoId}`, null, {
                headers: {
                    'Authorization': token
                }
            });

            // Log da exclusão do produto
             console.log(`Produto excluído: ${produto.nome} (ID: ${produtoId})`);

            metrics.tempoDelete.add(deleteResponse.timings.duration);
            metrics.taxasSucessoDelete.add(deleteResponse.status === 200 || deleteResponse.status === 204);
            metrics.taxasErroDelete.add(deleteResponse.status !== 200 && deleteResponse.status !== 204);

            check(deleteResponse, {
                'Exclusão de produto bem sucedida': (r) => r.status === 200 || r.status === 204,
            });
        } else {
             console.log(`Erro ao criar produto: ${produtoResponse.status}`);
        }
    } else {
         console.log(`Erro no login: ${loginResponse.status}`);
    }

    sleep(1);
}