## 📌 - Primeiros passos com K6.
### 🎥 Realizar o curso da Udemy  - Performance Test - Primeiros passos com o K6

#

## 📖 TIPOS DE TESTE DE PERFORMANCE (SEÇÃO 1 E 2).
### INTRODUÇÃO:
#### Testes diferentes para objetivos diferentes
    ▶ Comece com testes de fumaça e depois progrida para cargas maiores e durações mais longas.

    ▶ Os principais tipos são os seguintes. Cada tipo tem seu próprio artigo descrevendo seus conceitos essenciais.

1. **Os testes de fumaça** validam se seu script funciona e se o sistema tem desempenho adequado sob carga mínima.
2. **O teste de carga média** avalia o desempenho do seu sistema em condições normais esperadas.
3. **Os testes de estresse** avaliam o desempenho de um sistema em seus limites quando a carga excede a média esperada.
4. **Os testes de imersão** avaliam a confiabilidade e o desempenho do seu sistema durante longos períodos.
5. **Os testes de pico** validam o comportamento e a sobrevivência do seu sistema em casos de aumentos repentinos, curtos e massivos de atividade.
6. **Os testes de ponto de interrupção** aumentam gradualmente a carga para identificar os limites de capacidade do sistema.

#

### 1️⃣ SMOKE TEST

- ***Condição básica com 1 ou 2 usuários.***
- Testes de fumaça têm uma carga mínima. Execute-os para verificar se o sistema funciona bem sob carga mínima e para coletar valores de desempenho de linha de base.

#### 😶‍🌫️ QUANDO EXECUTAR UM TESTE DE FUMAÇA?
- As equipes devem executar testes de fumaça sempre que um script de teste for criado ou atualizado. O teste de fumaça também deve ser feito sempre que o código do aplicativo relevante for atualizado.

***É uma boa prática executar um teste de fumaça como primeiro passo, com os seguintes objetivos:***

- Verifique se seu script de teste não contém erros.

- Verifique se o seu sistema não apresenta erros (relacionados ao desempenho ou ao sistema) quando sob carga mínima.

- Reúna métricas de desempenho de base da resposta do seu sistema sob carga mínima.

- Com lógica simples, servir como um teste sintético para monitorar o desempenho e a disponibilidade dos ambientes de produção.

#

### 2️⃣ AVERAGE-LOAD TESTING

- ***Simulando condições normais, porém ja simulando a realidade do sistema que pode acontecer (simulando picos normais durante a semana por exemplo).***
- Um teste de carga média avalia como o sistema funciona sob **carga típica** ***(Black Friday).*** A carga típica pode ser um dia regular em produção ou um momento médio.

- Testes de carga média simulam o número de usuários simultâneos e solicitações por segundo que refletem comportamentos médios no ambiente de produção. Esse tipo de teste normalmente aumenta o throughput ou VUs gradualmente e mantém essa carga média por algum tempo. Dependendo das características do sistema, o teste pode parar repentinamente ou ter um curto período de desaceleração.

- Como “teste de carga” pode se referir a todos os tipos de testes que simulam tráfego, este guia usa o nome teste de carga média para evitar confusão. Em algumas conversas sobre testes, este teste também pode ser chamado de teste do dia a dia ou teste de volume.

#### 🌟 QUANDO EXECUTAR UM TESTE DE CARGA MÉDIA?

- Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). Dia típico aqui significa quando um número médio de usuários acessa o aplicativo ao mesmo tempo, fazendo trabalho normal e médio.

***Você deve executar um teste de carga média para:***

- Avalie o desempenho do seu sistema sob uma carga típica.

- Identifique os primeiros sinais de degradação durante os períodos de aceleração ou carga total.

- Garanta que o sistema ainda atenda aos padrões de desempenho após alterações no sistema (código e infraestrutura).

#

### 3️⃣ STRESS TESTING

- ***Propósito de verificar a estabilidade do sistema em extremas condições.***
- O teste de estresse avalia o desempenho do sistema quando as cargas são mais pesadas do que o normal.

- O padrão de carga de um teste de estresse se assemelha ao de um teste de carga média. A principal diferença é a carga mais alta. Para compensar a carga mais alta, o período de ramp-up demora mais em proporção ao aumento da carga. Da mesma forma, depois que o teste atinge a carga desejada, ele pode durar um pouco mais do que duraria no teste de carga média.

- Em algumas conversas sobre testes, os testes de estresse também podem ser chamados de testes de hora do rush, de surto ou de escala.

#### 😡 QUANDO REALIZAR UM TESTE DE ESTRESSE?

- Testes de estresse verificam a estabilidade e a confiabilidade do sistema sob condições de uso pesado. Os sistemas podem receber cargas de trabalho maiores do que o normal em momentos incomuns, como prazos de processos, dias de pagamento, horas de pico, fins de semana de trabalho e muitos outros comportamentos que podem causar tráfego frequente acima da média

#

### 4️⃣ SOAK TESTING

- ***Testar a resistência do sistema (grande quantidade de tempo que o sistema é submetido com uma determinada quantia de usuários.***

      ▶ O teste de imersão é outra variação do teste de carga média. Ele se concentra em períodos estendidos, analisando o seguinte:

- A degradação do desempenho e do consumo de recursos do sistema ao longo de períodos prolongados.

- A disponibilidade e estabilidade do sistema durante períodos prolongados.

      ▶ O teste de imersão difere de um teste de carga média na duração do teste. Em um teste de imersão, a duração do pico de carga (geralmente uma quantidade média) se estende por várias horas e até dias. Embora a duração seja consideravelmente maior, os períodos de rampa ascendente e descendente de um teste de imersão são os mesmos de um teste de carga média.

- Em algumas conversas sobre testes, um teste de imersão pode ser chamado de teste de resistência, carga alta constante ou teste de resistência.

#### ⚡ QUANDO REALIZAR UM TESTE DE IMERSÃO?

- A maioria dos sistemas deve permanecer ligada e continuar funcionando por dias, semanas e meses sem intervenção. Este teste verifica a estabilidade e a confiabilidade do sistema durante longos períodos de uso.

- Este tipo de teste verifica defeitos comuns de desempenho que aparecem somente após uso prolongado. Esses problemas incluem degradação do tempo de resposta, vazamentos de memória ou outros recursos, saturação de dados e esgotamento do armazenamento.

#

### 5️⃣ SPIKE TESTING

- ***Quando os usuários surgem de uma forma repentina!***

      ▶ Um teste de pico verifica se o sistema sobrevive e funciona sob picos repentinos e massivos de utilização.

      ▶ Os testes de pico são úteis quando o sistema pode experimentar eventos de tráfego repentino e massivo. Exemplos de tais eventos incluem vendas de ingressos (Taylor Swift), lançamentos de produtos (PS5), anúncios de transmissão (Super Bowl), prazos de processo (declaração de imposto) e vendas sazonais (Black Friday). Além disso, picos de tráfego podem ser causados ​​por eventos mais frequentes, como horários de pico, uma tarefa específica ou um caso de uso.

      ▶ O teste de pico aumenta para cargas extremamente altas em um tempo de ramp-up muito curto ou inexistente. Normalmente, ele não tem período de platô ou é muito breve, pois usuários reais geralmente não ficam por perto fazendo etapas extras nessas situações. Da mesma forma, a ramp-down é muito rápida ou inexistente, permitindo que o processo itere apenas uma vez.

      ▶ Este teste pode incluir processos diferentes dos tipos de teste anteriores, pois picos geralmente não fazem parte de um dia comum na produção. Também pode exigir adicionar, remover ou modificar processos no script que não estavam nos testes de carga média.

      ▶ Ocasionalmente, as equipes devem reformular o sistema para permitir ou priorizar recursos para processos de alta demanda durante o evento.

#### 🏔️ QUANDO REALIZAR UM TESTE DE PICO?

    ▶ Este teste deve ser executado quando o sistema espera receber um aumento repentino de atividade.

    ▶ Quando o sistema espera esse tipo de comportamento, o teste de pico ajuda a identificar como o sistema se comportará e se sobreviverá ao aumento repentino de carga. A carga está consideravelmente acima da média e pode se concentrar em um conjunto diferente de processos do que os outros tipos de teste.

#

### 6️⃣ BREAKPOINT TESTING

    ▶ O teste de ponto de interrupção tem como objetivo encontrar limites do sistema. Os motivos pelos quais você pode querer saber os limites incluem:

- Ajustar ou cuidar dos pontos fracos do sistema para realocar esses limites mais altos em níveis mais altos.

- Para ajudar a planejar etapas de correção nesses casos e se preparar para quando o sistema se aproximar desses limites.    

      ▶ Em outras palavras, saber onde e como um sistema começa a falhar ajuda a se preparar para tais limites.     

      ▶ Um ponto de interrupção aumenta para números irrealisticamente altos. Esse   teste geralmente precisa ser interrompido manualmente ou automaticamente quando os limites começam a falhar. Quando esses problemas aparecem, o sistema atingiu seus limites.

- O teste de ponto de interrupção é outro tipo de teste sem consenso claro de nomenclatura. Em algumas conversas de teste, ele também é conhecido como teste de capacidade, carga de ponto e teste de limite.

#### ⚠️ QUANDO EXECUTAR UM TESTE DE PONTO DE INTERRUPÇÃO?

      ▶ As equipes executam um teste de ponto de interrupção sempre que precisam conhecer os diversos limites do sistema. Algumas condições que podem justificar um teste de ponto de interrupção incluem o seguinte:

- A necessidade de saber se a carga do sistema espera crescer continuamente
- Se o consumo atual de recursos for considerado alto
- Após mudanças significativas na base de código ou infraestrutura.

      ▶ A frequência de execução desse tipo de teste depende do risco de atingir os limites do sistema e do número de alterações nos componentes da infraestrutura de provisionamento.

      ▶ Depois que o breakpoint for executado e os limites do sistema forem identificados, você pode repetir o teste após o exercício de ajuste para validar como ele impactou os limites. Repita o ciclo de teste-ajuste até que a equipe esteja satisfeita.

#

## 📖 PRÁTICAS DE MÉTRICAS SEÇÃO 3!

![metricas](./imagensss/praticas_metricas.png)

#

## 📖 THRESHOLDS (Limiares)

    ▶ Os limites são os critérios de aprovação/reprovação que você define para suas métricas de teste. Se o desempenho do sistema em teste (SUT) não atender às condições do seu limite, o teste termina com um status de reprovação.

    ▶ Frequentemente, os testadores usam limites para codificar seus SLOs. Por exemplo, você pode criar limites para qualquer combinação das seguintes expectativas:

- Menos de 1% das solicitações retornam um erro.
- 95% das solicitações têm um tempo de resposta inferior a 200 ms.
- 99% das solicitações têm um tempo de resposta inferior a 400 ms.
- Um ponto de extremidade específico sempre responde dentro de 300 ms.
- Quaisquer condições para uma métrica personalizada .

***Os limites também são essenciais para a automação de testes de carga :***

    ▶ Dê um limite ao seu teste.
    
    ▶ Automatize sua execução

    ▶ Configure alertas para falhas de teste.

#### Depois disso, você só precisa se preocupar com o teste quando o seu SUT não atender às expectativas de desempenho.

#

## 📖 Métodos de agregação por tipo (thresholds).

![metodoAgreg](./imagensss/k6_thresholds_metodoAgreg.png)

### Exemplo

![exemplo](./imagensss/k6_thresholds_AgregExample.png)

#

### 📖 MÉTRICAS PADRÃO INTEGRADAS

![metricas1](./imagensss/ingle_metricas.png)

#### TRADUZIDO

![metricas2](./imagensss/portugues_metricas.png)

#

### 📖 Métricas internas específicas de HTTP

![metricas3](./imagensss/metricasHTTP_ingles.png)

#### TRADUZINDO

![metricas4](./imagensss/metricasHTTP_portugues.png)

#

## 📖 OPTIONS

![option](./imagensss/options1.png)

![option2](./imagensss/options2.png)

![option3](./imagensss/options3.png)