## 📌 - Ciclo de vida dos testes com Setup e Teardown

### Ciclo de vida dos testes

 - No momento dos testes, é importante seguir um ciclo de vida que garanta a qualidade e a eficiência do processo. O ciclo de vida dos testes é composto por diferentes fases, que vão desde o planejamento até a execução e o encerramento dos testes. Cada fase tem seus próprios objetivos, atividades e entregáveis, que devem ser alinhados com as necessidades e expectativas de quem vai usar ou se beneficiar do produto. Vamos entender o funcionamento do ciclo de vida de testes com k6.

 - Vamos entender sobre o ciclo de vida dos testes e o funcionamento  das funções **Setup() & Teardown().**

 #### SETUP/TEARDOWM.

```
 // 1. init code  

export function setup() {
    // 2. setup code - Configurar recursos do teste ex: (get, response, etc). - executa apenas 1 vez!
  }
  
  export default function (data) {
    // 3. VU code - definir os passos que os Vus executarão ex: (post, delete em alguma rota determinada). - encerra de fato nossas pré condições geradas! (executa de acordo com oque definimos).
  }
  
  export function teardown(data) {
    // 4. teardown code - executa 1 vez após as execuções dos testes acima!
  }
  ```

![foto](../imagens/dia2_setup-teardown.png)