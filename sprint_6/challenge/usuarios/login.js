import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';
import { SharedArray } from 'k6/data';
import { BASE_URL, options } from '../k6.config.js';

// Arquivo de usuários predefinidos
const usuarios = new SharedArray('usuarios', function () {
    const data = JSON.parse(open('../Utils/usuarios.json'));
    return data.usuarios; // Retorna o array de usuários
});

// Metricas
export const metrics = {
    taxasSucessoLogin: new Rate('taxa_sucesso_login'),
    taxasErroLogin: new Rate('taxa_erro_login'),
    tempoLogin: new Trend('tempo_login'),
};

// importando os dados da VUs
export { options };

export default function () {
    // Seleciona um usuário aleatório do array
    const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];

    // console.log(`Tentando login com usuário: ${usuario.email}`);

    // Realiza o login
    const loginResponse = http.post(`${BASE_URL}/login`, JSON.stringify({
        email: usuario.email,
        password: usuario.password
    }), {
        headers: { 'Content-Type': 'application/json' }
    });

    metrics.tempoLogin.add(loginResponse.timings.duration);
    metrics.taxasSucessoLogin.add(loginResponse.status === 200);
    metrics.taxasErroLogin.add(loginResponse.status !== 200);

    check(loginResponse, {
        'Login bem sucedido': (r) => r.status === 200,
    });

    // Tratamento de erro para login
    if (loginResponse.status !== 200) {
        console.error(`Erro no login para ${usuario.email}: ${loginResponse.status} - ${loginResponse.body}`);
    } else {
        console.log(`Login bem-sucedido para ${usuario.email}`);
    }

    sleep(1);
}
 