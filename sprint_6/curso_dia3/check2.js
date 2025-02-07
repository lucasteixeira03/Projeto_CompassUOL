// VERIFICA A QUANTIDADE DE BYTES E SE STATUS = 200
import { check } from 'k6';
import http from 'k6/http';

export default function () {
  const res = http.get('http://test.k6.io/');
  check(res, {
    'is status 200': (r) => r.status === 200,
    'body size is 11,105 bytes': (r) => r.body.length == 11105,
  });
  console.log(res.body.lengh);
}

// ESPERADO DAR ERRO EM 1.