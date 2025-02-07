import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

export let GetCustomerDuration = new Trend('get_customer_duration');       // representa o tempo em milisegundos da requisição;
export let GetCustomerFailRate = new Rate('get_customer_fail_rate');       // representa metricas de porcentagem de falha da requisição do teste;
export let GetCustomerSuccessRate = new Rate('get_customer_success_rate'); // representa a metrica de porcentagem de sucesso da requisição do teste;
export let GetCustomerReqs = new Rate('get_customer_reqs');                // representa a metrica de porcentagem de requisição!

export default function () {
    let response = http.get('https://localhost:5001/api/Customer/GetCustomer?id=1'); // vai dar erro pois no curso ele roda na maquina local dele mesmo.

    // METRICAS PERSONALIZADAS
    GetCustomerDuration.add(response.timings.duration); // tempo de duração da requisição (res = response).
    GetCustomerReqs.add(1);
    GetCustomerFailRate.add(response.status == 0 || res.status > 399);
    GetCustomerSuccessRate.add(response.status < 399);

    let msgCheckFail = 'Falha a verificar o status code do endpoint';

    if (!check(response, {
        'is statuscode 200': (r) => r.status === 200,
    })) {
        fail(msgCheckFail);
    }

    sleep(1);
}
