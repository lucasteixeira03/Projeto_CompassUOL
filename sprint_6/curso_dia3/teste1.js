// STAGES: RAMPING UP/DOWN VUs
import http from 'k6/http';
import { check, sleep } from 'k6'; // check: checagem 

export const options = {
  stages: [
    { duration: '30s', target: 20 }, // durante 30 segundos ele vai ter q ir incrementando aos pouco de 0 até 20.
    { duration: '1m30s', target: 10 }, // após incrementar até 20, agora durante 1:30 os usuários diminuiram de 20 para 10.
    { duration: '20s', target: 0 }, // e nos ultimos 20 segundos, ele vai descarregar de 10 para 0.
  ],
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com/'); 
  check(res, { 'status was 200': (r) => r.status == 200 }); // checando o const res acima, a resposta desse http GET deve retornar 200!
  sleep(1);
}