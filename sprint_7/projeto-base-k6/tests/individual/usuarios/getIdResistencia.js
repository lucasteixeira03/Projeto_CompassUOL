import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';


// URL base para as req, obtida da configuração de teste
// cria uma instancia de BaseRest para facilitar as chamadas REST
//Cria uma instância de BaseChecks para realizar verificações nas respostas
const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri); 
const baseChecks = new BaseChecks();

// Definindo as options para os testes
export const options = testConfig.options.resistencia;

//HTML
export function handleSummary(data) {
    return {
        "summaryGetId.html": htmlReport(data),
    };
}

export function setup() {
    // função que gera usuarios
    const payload = fakerUserData();

    //faz uma req Post para criar o usuario na API
    const res = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload);
    baseChecks.checkStatusCode(res, 201);


    // extrai o ID do usuario da resposta JSON e armazena na variavel
    const userId =  res.json()._id;
    console.log(res.json()._id)

    return { userId }; //retorna um objeto com o ID do usuario criado
}

export default (data) => {

    // faz uma req get para obter o usuario pelo seu ID
    const urlRes = baseRest.get(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`); 

    // checks
    baseChecks.checkStatusCode(urlRes, 200);
    baseChecks.checkResponseNotEmpty(urlRes);
    baseChecks.checkResponseSize(urlRes, 5000); 
    baseChecks.checkResponseTime(urlRes, 1000);

};

// Função para remover o usuario criado durante o setup
export function teardown(data) {

    // faz uma req delete usando o ID do user
    const res = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`); 
    baseChecks.checkStatusCode(res, 200);
    console.log(`Teardown deleting user with ID ${data.userId}`);
}
 
