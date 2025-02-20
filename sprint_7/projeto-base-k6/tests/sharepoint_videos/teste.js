// A REDUÇÃO DOS IMPORTS SE DA DEVIDO A POSSUIR OS OUTROS IMPORTS/EXPORTS DENTRO DOS ARQUIVOS MENCIONADOS.
import { sleep } from 'k6';
import { SharedArray } from 'k6/data';

import { BaseChecks, BaseRest, ENDPOINTS, testConfig } from '../../support/base/baseTest.js';

export const options = testConfig.options.smokeThresholds; // options centralizadas de acordo com o documento do environment.

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

const data = new SharedArray('Users', function () {  
  const jsonData = JSON.parse(open('../../data/static/user.json'));
  return jsonData.users; // massa de dados 
});

const payload = {
  "nome": "Lucass Teixeira",
  "email": "lucassteixeira@compass.com",
  "password": "12345678",
  "administrador": "true"
}

export function setup() {
  const res = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload) // baseRest = localhost:3000, + metodo POST, + endoint = /usuarios, + criação do payload(cadastro)

  baseChecks.checkStatusCode(res, 201) // baseCheck = check selecionado na base + res do cadastro + número do status = 201.

 // console.log('SETUP CRIANDO USER')

  return {responseData : res.json() }

}

export default () => {
   let userIndex = __ITER % data.length; // variavel para contar as interações do looping
   let user = data[userIndex];    

   const urlRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, user); // baseRest = localhost:3000, + metodo POST, + endpoint = /usuarios, + login do cadastro criado contendo ID

   baseChecks.checkStatusCode(urlRes, 200) // baseCheck = check selecionado na base + urlRes do login + número do status = 200.

  // console.log('REALIZANDO LOGIN')

   sleep(1);
 
};

export function teardown(responseData) {  // deletando pelo ID o usuario criado
  const userId = responseData.responseData._id
  const res = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${userId}`)

  baseChecks.checkStatusCode(res, 200)

   console.log(`Teardown deletando o usuário com ID ${userId}`)

}