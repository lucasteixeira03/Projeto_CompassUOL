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

# Autor

Lucas De Sousa Teixeira
