# SPRINT 2

## 📌 DIA 1 - Conceitos HTTP, API REST, JSON, User Stories & Issues
    ▶ User Stories e Issues: Do ➡️ Doing ➡️ Review.
    ▶ Example Mapping (manual ou automatizado).
    ▶ Criar Milestone e vincular as issue.
    ▶ Definition Of Ready (DoR) e Definition of Done (DoD): critério para começar história / considerar uma historia como concluida.
    ▶ APIs: GETS, PUT, POST, DELETE e Status Codes.
    ▶ HTTP: Request e Responses.
    ▶ Realizado Curso de Análise de Requisitos de Software com Histórias de Usuários (UDEMY).
    ▶ Ghirkin e BDD.

### - MEU QUADRO ISSUE:
![scrum](/sprints/sprint_2/assets_2/issue_board.png)

## 📚 APIs REST VS RESTFUL
    ▶ Rest: Protocolo HTTP e é baseado em contrato.
    ▶ Restful: Mesmo princípios de REST, a diferença é que a API implementada precisa estar de acordo com todas as regras e restrições definidas para a contrução de APIs Resft.

![scrum](/sprints/sprint_2/assets_2/api_rest.png)

## 📌 DIA 2 - Testes Estáticos (Swagger)
    ▶ Swagger: Documentação da API. Um framework para descrição, consumo e visualização de serviços. Ele guarda a questão relacionada a interface.
    ↪️ Um passo-a-passo especificamente.
    ▶ Conceitos básicos de APIs Rest, estrutura e exemplos de requisições.

## ⌛ Quem produz o Swagger?

    ▶ A mesma pessoa que produziu qual era as operações que deveria existir (engenheiro/arquiteto de software).
    ▶ O swagger também "da" para nós as possíveis respostas(responses) para quando você envia os parametros para a API rest.

## 🖥️ Diferentes Status Code de API REST:

### ⏩1XX Informational (Informações).
   #### Esses códigos indicam que a requisição foi recebida e o servidor está processando, mas não há resposta ainda.
### ✅2XX Success (Sucesso). 
   #### Indicativos de que a requisição foi processada com sucesso.
### ⏸️3XX Redirection (Redirecionamento). 
   #### Indica que o cliente deve tomar uma ação adicional para completar a requisição.
### ❌4XX: Client Error (Erro do cliente).
   #### Rsposta de erro ao cliente, indicando que o servidor falhou ao concluir a solicitação.
### ❌5XX Server Error (Erro do servidor).
   #### Respostas de erro do servidor, indicando que o servidor falhou ao concluir a solicitação.

![scrum](/sprints/sprint_2/assets_2/status_code.png) 

## 📌 DIA 3 - Tipos de erros, validações e boas práticas em testes de API 
   ▶ Headers: Uma parte da requisição que você vai enviar ao servidor. Onde você colocará informações técnicas, ajudando o servidor a processar o envio.  
   ▶ Body: Enviamos a autenticação pro servidor ➡️ Em formato JSON.

#### Exemplo:
       {
        "BookId": 1,
        "customerName": "Maria Guimarães"
       }

   ▶ APP Postman: Exemplo Workspace (video do dia 3).

### 📚 Boas práticas para testar API
   ▶ Entender o projeto (tecnologia, ferramentas e interações).     
   ▶ Documentação (Referencia para validar se os métodos estão corretos, quais são seus endpoints).         
   ▶ Validações/Tipos de testes:     
      ➡️ Funcional: Requisitos, validar a função do  software, testes unitários.   
      ➡️ Não Funcionais: Teste de Performance, estresse.    
      ➡️ Estruturais: Arquitetura da API.  
      ➡️ Segurança: Autenticação - Criar token de acesso. 

![scrum](/sprints/sprint_2//assets_2/API-testing.webp) 

### ❗Tipos de Erro (back-end).
   ▶ Gravidade: O nível de dano ajuda a identificar quanto ou que tipo de dano pode ser causado (destrutivo, perigoso).   
   ▶ Prioridade: O quão perfeitamente o bug foi erradicado (os testadores que acham o erro/bug).   
   ▶ Risco: Qualquer evento improvável/incerto com impacto positivo ou negativo no sucesso do projeto (cria-se uma matriz sobre a probabilidade do erro causas problemas).  

   * Causado por documentação: Swagger errado, gera respostas erradas.
   * Causado por massa de dados: Se sabemos o limite do nosso sistema, então a gente consegue testar e validar a massa de dados.
   * Mock: É um recurso de programação que consiste em usar dados fictícios para simular o comportamento de objetos reais.

### 📝 Matriz Riscos:
![scrum](/sprints/sprint_2//assets_2/riscos_api.png) 

## 📌 DIA 4 - Planejamento de testes
    ▶ O processo de testes ainda é abstrato, ele ainda é uma série de descrições/ideias.
    ▶ Plano de teste: Documento que explica atividades do processo, pode ser usado em qualquer tipo de teste (funcional, não funcional, unitário, integração, entre outros).
    ▶ O plano de teste ajuda também quem está fora da equipe de teste, faz com que os desenvolvedores consigam entender.

### 7 príncipios do planejamento de teste: 
* Planejamento do teste: Definir a estratégia, escopo, objetivos, cronograma e recursos necessários para a execução dos testes. Envolve identificar os riscos e decidir quais tipos de testes serão realizados. 

* Monitoramento e controle do teste: Acompanhar o progresso dos testes em relação ao plano e fazer ajustes conforme necessário para manter os objetivos e prazos. Envolve métricas de desempenho e relatórios para garantir que os requisitos sejam atendidos.

* Análise do teste: Examinar a base de testes (requisitos, especificações) para identificar condições de teste. Isso ajuda a determinar o que deve ser testado e quais são as prioridades.

* Modelagem do teste: Criar casos de teste, cenários ou dados de teste baseados nas condições identificadas. Essa etapa organiza os testes para cobrir os requisitos de forma eficiente.

* Implementação do teste: Preparar o ambiente de teste, ferramentas e scripts necessários para executar os testes. Verificar se tudo está pronto e configurado adequadamente.

* Execução do teste: Realizar os testes de acordo com o planejamento e registrar os resultados. Identificar defeitos e verificar se os critérios de aceitação foram atendidos.

* Conclusão do teste: Avaliar se os objetivos do teste foram alcançados, preparar relatórios finais e decidir sobre a liberação do produto. Inclui uma análise do que funcionou bem e o que pode ser melhorado em futuros projetos.

![scrum](/sprints/sprint_2/assets_2/7_principios_planejamento_teste.jpg)

## 📌 DIA 5 - Cobertura de testes de APIs & Testes candidatos à automação
    ▶ Aprendemos como fazer testes automatizados.
    ▶ Cobertura de testes APIs - cobertura de entrada (Input Coverage) e cobertura de saída (Output Coverage).
    ▶ Aprendendo Postman em 1 hora.
    ▶ Função dos snippets: Gerar códigos prontos para uso nos testes automatizados.

#### Path Coverage (input)
    ▶ Verifica a cobertura da suíte de testes de acordo com os endpoints que a API possui. 
    ▶ A análise é realizada pela quantidade de URI( URL + URN (Resource name)) que a API possui (se for a mesma URI para métodos diferentes, considera-se apenas um).
    ▶ Para calcular a cobertura: 
    Quantidade de testes automatizados / Quantidade de endpoints na API REST. 
    (6/13 = 0,46 = 46%). Então 46% dos testes de path estão cobertos pela automação.

#### Dentre outras coberturas de testes no artigo do dia 5.
    ▶ Operator Coverage (input);
    ▶ Parameter Coverage (input);
    ▶ Parameter Value Coverage (input);
    ▶ Content-Type Coverage (input e output);
    ▶ Operation Flow (input);
    ▶ Response Properties Body Coverage (Output);
    ▶ Status Code Coverage (Output).

## 📚 Curso aprendendo postman em 1 hora.
    ▶ Cadastrar um usuário (POST);
    ▶ Fazer Login (POST);
    ▶ Cadatrar produto (POST);
    ▶ Buscar produto (GET);
    ▶ Adicionar item ao carrinho (POST);
    ▶ Ver carrinho (GET);
    ▶ Finalizar a compra (DELETE).

#### TOKEN: Além de ensinar como gerar token, como usa-lo, como transformar em variável para melhorar o uso. 

### Testes Automatizados:
    ▶   pm.test("Tempo de execução menor que 200 ms", function () {
           pm.expect(pm.response.responseTime).to.be.below(200); 
    });

## 📌 DIA 6 - Introdução às atividades de análise de teste & Priorização em diferentes aplicações

### 🔎 Como ser um Analista QA de sucesso.
    ▶ Profissional QA se torna essencial para deixar o produto, como um todo, em conformidade.   
    ▶ Analista de QA = Analista de Teste. Mas o QA vai além dos testes e das automatizações.
    ▶ O Analista de QA define, promove e certifica os processos de desenvolvimento de software.
    ▶ QA, QC e Tester devem ter os conhecimentos: TDD (Test Driven Development), BDD (Behavior Driven Development) e DDD (Domain Driven Development).
    ▶ Precisa-se saber documentar tudo através de planilhas, fluxogramas e também gráficos.
    ▶ Ferramentas: LambdaTest, Testim, TestBrain, QA wolf, Jenkins, Selenium, Cucumber e Jira.
    ▶ Comunicação é o essencial!

### 🖱️ Skills QA!
* Domínio de Arquitetura do Projeto;
* Planejar a estratégia de testes;
* Executar testes (qualquer tipo de teste que for necessário);
* Analise de prós e contras dos planos de testes
* Analise e revisão de códigos, assumindo a atividade de codeReview;
* Catalogar, periciar e documentar evidências
* Conhecimento técnicos da infra-estrutura.

### 📫 Priorização em diferentes aplicações.
    ▶ Priorização de fluxos de testes, definir os fluxos prioritários da aplicação (exemplo video 1 do site de varejo da Natura).
    ▶ Nunca deixar de testar as outras coisas presentes no site, porém entender a priorização do ecommerce e focar nela primeiro.
    ▶ Cada fluxo é completado por uma serie de pequenas tarefas. Cada uma dessas tarefas são prioritárias, testes que devem estar no fluxo de regressão entre outros.

### Exemplos nos videos (1,2,3) de site de: 
* Compra e Venda (natura);
* Adquirir, vender e transferir pontos/fidelidade (Livelo);
* Diferente do ecommerce, portal de telefonia, autoatendimento para clientes (vivo);

### Video 4 - Priorização dentro de demanda.
    ▶ Demandas específicas para realizar os testes, dentro de cada demanda, na hora de criar os casos de testes, devemos apontar quais serão priorizados dentro de cada demanda. Isso nada tem haver com o fluxo como um todo da aplicação.
    ▶ Exemplo layout no video. Padrões de layouts definidos conforme o cliente deseja.

### Observação:
* Aplicativo Cambly: ferramenta para aperfeiçoamento profissional, especialmente para pessoas com intenção de trabalhar no exterior. 

## 📌 DIA 7 - Análise HTTP e API REST.
    ▶ Como considerar analiticamente a documentação de um back-end para construir um cenário de testes.
    ▶ Analise da documentação no vídeo do dia 7: critica-la, achar erros e a lista priorizada de validações backend.
    
## 📜 Mapa Mental
    ▶ Introdução do uso do mapa mental: Como ele pode ajudar na organização de estudos, desenvolvimento de conteúdos e trabalho. Seguido de uma breve história dos mapas mentais.
    ▶ Seção 4: Mapas Mentais no Xmind.

## 📌 DIA 8 - Introdução ao Postman
### 🛠️ Ferramentas para teste manual
#### POSTMAN.
    ▶ É uma ferramenta de interface rica e fácil de usar (RUN, TESTAR, DOCUMENTAR). É possível facilmente usar recursos de APIs gratuitas na internet;
    ▶ Permite enviar requisições HTTP (GET, POST, PUT, DELETE, etc.)
    e verificar as respostas diretamente;
    ▶ Execução de testes básicos com scripts JavaScript.

#### INSOMNIA 
    ▶ Semelhante ao Postman, tem mais foco na simplicidade e eficiência;
    ▶ Suporte a REST, GraphQL e WebSockets;
    ▶ Vizualizar a resposta além do Json;
    ▶ Pode ver documentos HTML.

### 🛠️ Ferramentas para teste automatizado
#### REST-assured.
    ▶ Uma biblioteca Java para automação de testes de APIs RESTful;
    ▶ Oferece suporte essencial a métodos HTTP;
    ▶ Integrado com estruturas de teste como JUnit.

#### HTTParty.
    ▶ Uma biblioteca para Ruby, usada para fazer requisições HTTP e facilitar testes automatizados de APIs;
    ▶ Usado muito para testes rápidos e pequenos scripts;
    ▶ Criar regressão automatizada para sua API.

### 🛠️ Ferramentas para teste de carga
#### Apache JMeter.
    ▶ Aplicação feita em Java (código aberto), usada para testes funcionais;
    ▶ Interface gráfica para visualizar os testes.

#### K6.
    ▶ Ferramenta de alto desempenho para teste de carga e desempenho (teste de pico, estresse, entre outros);
    ▶ Feita em scripts escritos em JavaScript;
    ▶ Controle de qualidade.

### 📖 Atividade:
#### 1. Crie uma requisição Get para validar o retorno de usuários através da API.

![scrum](/sprints/sprint_2/assets_2/get_verUsuarios_8.png)

#### 2. Crie uma requisição Post para cadastrar um novo usuário através da API.

![scrm](/sprints/sprint_2/assets_2/cadastrar_usuario_8.png)

#### 3. Crie uma requisição Get para validar o retorno de um usuário apenas através da API (pode utilizar os IDs dos usuários que vocês irão criar).

![scrum](/sprints/sprint_2/assets_2/get_usuarioID_8.png)

#### 4. Crie cenários alternativos no cadastro de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman
##### Teste de usuário sem nome.
![scrum](/sprints/sprint_2/assets_2/nome_nao_ficar_branco.png)

##### Teste criar usuario com o mesmo e-mail.
![scrum](/sprints/sprint_2/assets_2/erro_email_igual_8.png)

#### 5. Crie cenários alternativos na atualização de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman.

![scrum](/sprints/sprint_2/assets_2/atualizar_usuario_8.png)

#### 6. Crie cenários alternativos na exclusão de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman.

![scrum](/sprints/sprint_2/assets_2/usuario_delete_8.png)

## AGRADECIMENTOS AO VINICIUS POLLI !