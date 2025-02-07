import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 10,         // virtual users (usuários simultaneos)
  duration: '30s', // duração
};

// Enviando uma requisição GET para o site
export default function () {
  http.get('http://test.k6.io');
  sleep(1);
}