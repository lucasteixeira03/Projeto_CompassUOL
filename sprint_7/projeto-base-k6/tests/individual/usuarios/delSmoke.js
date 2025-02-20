import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.smokeThresholds;

export function handleSummary(data) {
    return {
        "summaryDel.html": htmlReport(data),
    };
}

export function setup() {
    const users = [];
    // Criar usuários equivalentes ao número de iterações esperadas
    for (let i = 0; i < 40; i++) { // Criando 40 usuários
        const payload = fakerUserData();
        const res = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload);
        baseChecks.checkStatusCode(res, 201);
        users.push(res.json()._id);
    }
    return { users };
}

export default (data) => {
    const iteration = exec.scenario.iterationInTest;
    
    // Garante acesso cíclico aos IDs caso haja mais iterações que usuários
    const userId = data.users[iteration % data.users.length];
    
    const urlRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${userId}`);
    
    // Mantendo todos os checks originais
    baseChecks.checkStatusCode(urlRes, 200);
    baseChecks.checkResponseNotEmpty(urlRes);
    baseChecks.checkResponseSize(urlRes, 5000);
    baseChecks.checkResponseTime(urlRes, 1000);

    sleep(0.5); // Pausa ajustada para Smoke Test
};


