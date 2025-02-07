/* 
Este script de exemplo especifica dois limites. 
Um limite avalia a taxa de erros HTTP ( http_req_failedmétrica). 
O outro avalia se 95 por cento das respostas acontecem dentro de uma certa duração 
(a http_req_durationmétrica).
*/

import http from 'k6/http';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.01'], // http errors should be less than 1%
    http_req_duration: ['p(95)<200'], // 95% of requests should be below 200ms
  },
};

export default function () {
  http.get('https://test-api.k6.io/public/crocodiles/1/');
}


// COMANDO PARA RODAR COM USUARIOS E TEMPO DETERMINADO "k6 run --vus 100 --duration 30s thresholds1.js"