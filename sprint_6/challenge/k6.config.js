import http from "k6/http";

export const options = {
    stages: [
        { duration: '10s', target: 50 },  // Aumenta para 50 usuarios em 10 segundos
        { duration: '1m', target: 100 },  // Gera um pico de 100 usuários por 1 minuto
        { duration: '10s', target: 0 },    // Reduz para 0 usuários em 10 segundos
    ],

    thresholds: {
        http_req_duration: ['p(95)<900'],  // 95% das requisições devem ser menores que 500ms
        http_req_failed: ['rate<0.05'],    // Taxa de falhas deve ser menor que 5%
    },
};

export const BASE_URL = 'http://localhost:3000';