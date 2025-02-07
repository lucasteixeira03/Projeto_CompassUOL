import { BASE_URL } from '../k6.config.js'; // Importa apenas o BASE_URL
import { sleep, group } from 'k6';
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";

// Importações para o fluxo de usuários e produtos
import autenticacao from '../usuarios/login.js';
import buscarUsuario from '../usuarios/buscarUser.js';
import cadastroUsuario from '../usuarios/cadastroUser.js';
import atualizaUsuario from '../usuarios/put-usuarios.js';
import cadastroProduto from '../produtos/cadastroProduto.js';
import atualizarProduto from '../produtos/put-produto.js';
import buscarProduto from '../produtos/buscarProdutos.js';
import deleteProduto from '../produtos/deletarProduto.js';

// Sobrescreve as options para teste de carga
export const options = {
    stages: [
        { duration: '30s', target: 50 },  // Aumenta de 0 para 50 usuários em 30
        { duration: '2m', target: 80 },   // Aumenta de 50 para 80 usuarios em 2 minutos
        { duration: '2m', target: 120 },  // Aumenta de 80 para 120 usuarios em 2 minutos
        { duration: '3m', target: 0 },    // Reduz para 0 usuários em 3 minutos
    ],

    thresholds: {
        http_req_duration: ['p(95)<900'], // 95% das requisições devem ser menores que 500ms
        http_req_failed: ['rate<0.01'],   // Taxa de falhas deve ser menor que 1%
    },
};

// Combina as métricas de todos os scripts
export const metrics = {
    ...autenticacao.metrics,
    ...buscarUsuario.metrics,
    ...cadastroUsuario.metrics,
    ...atualizaUsuario.metrics,
    ...cadastroProduto.metrics,
    ...atualizarProduto.metrics,
    ...buscarProduto.metrics,
    ...deleteProduto.metrics,
};

// HTML
export function handleSummary(data) {
    return {
      "Teste-Carga.html": htmlReport(data),
    };
}

// Função principal que executa o fluxo completo
export default function() {
    // Fluxo de usuários
    group('Endpoint Usuarios - Login', () => {
        autenticacao(); // login
        sleep(1);
    });

    group('Endpoint Usuarios - Cadastro', () => {
        cadastroUsuario();
        buscarUsuario();
        atualizaUsuario();
        sleep(1);
    });

    group('Endpoint Produtos', () => {
        cadastroProduto();
        buscarProduto();
        atualizarProduto();
        deleteProduto();
        sleep(1);
    });
}
