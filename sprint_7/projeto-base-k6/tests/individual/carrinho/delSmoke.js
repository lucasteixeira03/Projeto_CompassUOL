import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProductData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';


// URL base para as req, obtida da configuração de teste
// cria uma instancia de BaseRest para facilitar as chamadas REST
//Cria uma instância de BaseChecks para realizar verificações nas respostas
const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();


// Definindo as options para os testes
export const options = testConfig.options.smokeThresholds;


// html
export function handleSummary(data) {
    return {
        "summaryDel.html": htmlReport(data),
    };
}

export function setup() {

    // Array par armazenar usuarios
    // Array par armazenar tokens
    let users = [];
    let tokens = [];

    // numero de usuarios q vão ser criados
    for (let i = 0; i < 5000; i++) {
        const userPayload = fakerUserData();

        // Faz uma requisição POST para o endpoint de criação de usuários, enviando os dados gerados
        const userRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
        baseChecks.checkStatusCode(userRes, 201);

        users.push(userRes.json()._id); // adiciona o ID do usuario criado no array

        // Faz uma requisição POST para o endpoint de login, usando o email e a senha do usuário criado
        const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: userPayload.email, password: userPayload.password });
        baseChecks.checkStatusCode(loginRes, 200);
        const token = loginRes.json().authorization; // extrai o token e armazena na variavel token


        tokens.push(loginRes.json().authorization); 
    }


    // Após criar os produtos e coletar os IDs, gera um objeto para um produto
    const productPayload = fakerProductData();
    const productRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, productPayload, { 'Authorization': `${tokens[0]}` });
    baseChecks.checkStatusCode(productRes, 201);
    const productId = productRes.json()._id ;


    return { users, productId , tokens};
}

export default (data) => {

    // obtem o numero da interação atual do cenário
    let iteration = exec.scenario.iterationInTest;


    // faz uma req de delete para concluir a compra do carrinho da iteração atual
    const res = baseRest.del(ENDPOINTS.CARTS_ENDPOINT + '/concluir-compra', { 'Authorization': `${data.tokens[iteration]}` });

    // checks
    baseChecks.checkStatusCode(res, 200);
    baseChecks.checkResponseNotEmpty(res);
    baseChecks.checkResponseSize(res, 5000); 
    baseChecks.checkResponseTime(res, 1000);

};

// Função para remover o produto criado durante o setup
export function teardown(data) {

    // Faz uma requisição DELETE para remover um produto específico usando seu ID, passando o token de autorização
    const urlRes = baseRest.del(`${ENDPOINTS.PRODUCTS_ENDPOINT}/${data.productId}`, { 'Authorization': ` ${data.tokens[0]}` });
    baseChecks.checkStatusCode(urlRes, 200);
    //console.log(`Teardown deleting product with ID ${data.tokens[0]}`);

    // Inicia um loop para iterar sobre todos os IDs dos usuários que foram criados
    for (let i = 0; i < data.users.length; i++)  {
        const res = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.users[i]}`);
        baseChecks.checkStatusCode(res, 200);
        console.log(`Teardown deleting user with ID ${data.users[i]}`);
    }
}