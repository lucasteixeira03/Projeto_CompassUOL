## 📌 - DIA 4 - Centralizando as validações com BaseChecks

### Validações com Checks

#### Os Checks do K6 são ótimos para verifica asserções relacionadas às requisições e respostas HTTP, como status code,  tempo de resposta, tamanho do corpo da requisição etc.

##### Vamos aprender a centralizar esses checks no nosso projeto.

#

### Atividade. 

#### Agora que você já sabe como usar os checks do K6 para validar as requisições e respostas HTTP, busque implementar mais checks para aprimorar o seu projeto.

#### Nesta atividade, você deve implementar ao menos quatro checks diferentes, usando a função check() do K6 e passando um objeto com as condições booleanas que você quer verificar. Alguns exemeplos de checks que você pode fazer:

- Verificar se o tamanho da resposta é igual ou menor que um valor esperado
- Verificar se o tempo de resposta é igual ou menor que um limite definido

#### Para manter a consistência e legibilidade do código, é muito importante que você siga o padrão de escrita do projeto. Você pode nomear os métodos de acordo com o que eles fazem, usando nomes claros e descritivos, como por exemplo:

- checkResponseSize
- checkResponseTime

#

### RESOLUÇÃO:

![dia_4_1](../imagens/dia4_atividade2.png)

#

![dia_4_2](../imagens/dia4_atividade.png)

#

![dia_4_3](../imagens/dia4_atividade3.png)

#

![dia_4_4](../imagens/dia4_atividade4.png)

#

## 📌 - DIA 5 - Constants e Environment

### Exercício de fixação​​​​​​​

#### Com base nos conhecimentos adquiridos até aqui, crie novas thresholds, stages etc.. no seu arquivo environment.js, utilize de sua criatividade para criar essas validações de métricas e stages, visando atender os diferentes tipos de script como load, stress, smoke, etc...

#

### RESOLUÇÃO:

![dia_5_1](../imagens/dia5_atividade.png)

#

![dia_5_2](../imagens/dia5_atividade2.png)

#

![dia_5_3](../imagens/dia5_atividade3.png)