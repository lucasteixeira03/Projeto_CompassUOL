/* 
- Vários limites em uma única métrica
Você também pode aplicar múltiplos limites para uma métrica. Esse limite tem diferentes requisitos de duração para diferentes percentis de solicitação.
*/

import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  thresholds: {
    // 90% of requests must finish within 400ms, 95% within 800, and 99.9% within 2s.
    http_req_duration: ['p(90) < 400', 'p(95) < 800', 'p(99.9) < 1500'],
  },
};

export default function () {
  const res1 = http.get('https://test-api.k6.io/public/crocodiles/1/');
  sleep(1);
}