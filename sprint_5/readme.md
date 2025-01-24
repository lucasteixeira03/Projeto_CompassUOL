# 📍 DIA 10 - CHALLENGE!

## 📕 Planejamento de Teste API ServeRest - Rota de Usuários, Produtos e Carrinho.

### Resumo: 
    ▶ Objetivo voltado a validar a rota de usuários, produtos e carrinho da API ServeRest.
    ▶ Cobrir validações de regras de negócio.
    ▶ Operações CRUD (Criar, Ler, Atualizar e Deletar).
    ▶ Cenários macro e testes a serem priorizados.
    ▶ Segurança e Autenticação.
    ▶ Bugs presentes em algumas validações da Rota de Usuários, Produtos e Carrinhos.
    ▶ Testes automatizados e Mapas Mentais.
    ▶ Testes de Performance.
    ▶ Lembrando que o plano de teste ajuda também quem está fora da equipe de teste, faz com que os desenvolvedores consigam entender.

#

### 🙎‍♂️ Pessoas Envolvidas:
    ▶ QA: Lucas De Sousa Teixeira

#

## ♟️Estratégia de testes
## #️⃣ Testes Usuário:
**📌 (POST) - Cadastro de Usuários:**
    
    1️⃣ Validação de campos obrigatórios (NOME, E-MAIL, PASSWORD, ADMINISTRADOR).
    2️⃣ Validação de email (padrão válido, não usar gmail ou hotmail).
    3️⃣ Validação de senha (5 a 10 caracteres).
    4️⃣ Resposta ao tentar cadastrar um email que ja existe.

**📌 (GET) - Listagem de Usuários:**

    1️⃣ Lista completa.
    2️⃣ Validação de permissão de acesso.

 **📌 (PUT) - Atualização de Usuários:**
    
    1️⃣ Criação de um novo usuário caso não exista o ID informado.
    2️⃣ Rejeição de cadastro ao usar email já existente.

**📌 (DELETE) - Exclusão de Usuários:**

    1️⃣ Erro ao tentar excluir usuários inexistentes.
    2️⃣ Sucesso ao excluir ID válido.

**📌 (POST) - Autenticação de Usuários:**
    
    1️⃣ Autenticação com geração de token Bearer.
    2️⃣ Autenticação com sucesso para usuários válidos (gera token com 10 minutos de validade).
    3️⃣ Erro ao tentar autenticar usuário não cadastrado ou com senha inválida (status 401).
    4️⃣ Cobertura de testes baseada no Swagger e cenários.

##

## #️⃣ Testes Produto:
**📌 (POST) - Cadastro de Produtos:**
    
    1️⃣ Cadastro de Produtos por usuários autenticados.
    2️⃣ Campos obrigatórios (Nome, Descrição, Preço e Quantidade).
    3️⃣ Validação de nome de produto duplicado não é permitido.
    4️⃣ Testar cadastro e validar permissões.

**📌 (GET) - Listagem de Produtos:**

    1️⃣ Lista completa de produtos cadastrados (Sem necessidade de autenticação).
    2️⃣ Validação de acesso aos produtos ja cadastrados.
    3️⃣ Sucesso ao testar listagem e permissões.

 **📌 (PUT) - Atualização de Produtos:**
    
    1️⃣ Atualizar produtos existentes ou criar um novo caso o produto não exista.
    2️⃣ Sucesso na atualização do produto.
    3️⃣ Erro ao tentar atualizar um produto com nome ja existente.

**📌 (DELETE) - Exclusão de Produtos:**

    1️⃣ Excluir produtos existentes.
    2️⃣ Erro ao tentar excluir produto que não existe.
    3️⃣ Excluir produto com ID válido (Sucesso).

## #️⃣ Testes Carrinho:
**📌 (POST) - Cadastro de Carrinho:**
    
    1️⃣ Validação de campos obrigatórios (ID do usuário, Produtos, Quantidade).
    2️⃣ Validação de produto inexistente (não permitir).
    3️⃣ Comportamento ao tentar cadastrar carrinhos sem autenticação (esperado 404).
    4️⃣ Sucesso ao cadastrar com produtos válidos e autenticação correta.

 **📌 (GET) - Listagem de Carrinhos:**

    1️⃣ Listagem completa de carrinhos com autenticação válida.
    2️⃣ Rejeitar tentativa de listar carrinhos sem autenticação (esperado 401).
    3️⃣ Consulta de carrinho com ID válido.
    4️⃣ Validação de erro ao buscar carrinho com ID inexistente (esperado 404).

 **📌 (DELETE) - Conclusão e Exclusão de Carrinhos:**
    
    1️⃣  Exclusão de carrinho existente ao concluir compra (estoque disponível).
    2️⃣ Validação de estoque ao concluir compra: rejeitar quando insuficiente (esperado 400).
    3️⃣ Validação de erro ao tentar excluir carrinho inexistente (esperado 401).
    4️⃣ Exclusão de carrinho existente ao cancelar compra. 
    5️⃣ Rejeitar tentativa de exclusão/conclusão sem autenticação (esperado 401).
  
##

## 🔗 Local de Testes:
- **Ambiente de Testes:** https://compassuol.serverest.dev/
- **Ferramentas Utilizadas:** Postman, NewMan, Gitlab, Jmeter e Jira.
- **Documentação:** Swagger Presente no link acima.

## 🔧 Critérios Usados
### Inicio dos testes:
- Disponibilidade no uso do ambiente de teste e toda sua documentação.
- Acesso e permissões necessárias.

### Término dos testes:
- Cobertura de todos os testes pedidos na Acceptance Criteria (Critérios de aceitação).
- Relatório de bugs e melhorias.

## ☢️ Riscos
- Documentação incompleta.
- Erros na API ou problemas no servidor.
- Problemas na performance da aplicação.

## 📊 Relatório da challenge
- Organização detalhada no Gitlab.
- Prints dos **requests/responses** registrados no Postman.
- Bugs Encontrados e relatados no Jira.
- Melhorias a serem feitas presentes no jira.

##

## 🗺️ Mapa Planejamento de Testes.
https://miro.com/app/board/uXjVL1Ht_zQ=/
![mapa_planejamentoTestes](./imgns/mapa_planejamento.jpg)

## 

## 🗺️ Mapa Mental Cenários de Testes 
https://miro.com/app/board/uXjVL5cruy4=/
![mapa_cenariosTestes](./imgns/mapa_cenarioMacro.jpg)

##

## 🌐 Kanban de Organização das Aulas
![kanban_Gitlab](./imgns/gitlab_sprint5.png)

##

## 🖼️ Cenários Prioritários para Validação
### 🕹️ USUÁRIO:
### Cadastro de Usuários:

- **Cenário 2:** Cadastrar Usuário com todos os campos válidos.  
  **Resultado Esperado:** Sucesso

- **Cenário 2:** Tentar cadastrar usuário com email já existente.  
  **Resultado Esperado:** Erro.

- **Cenário 3:** Cadastrar usuário com email inválido ou de provedores proibidos.  
  **Resultado Esperado:** Erro.

- **Cenário 4:** Cadastrar usuário com senha fora do intervalo permitido.  
 **Resultado Esperado:** Erro.

#

### Atualização de Usuários:
- **Cenário 5:** Atualizar usuário com ID inexistente.  
      **Resultado Esperado:** Criação de novo usuário.

- **Cenário 6:** Atualizar usuário utilizando email já existente.  
      **Resultado Esperado:** Erro.

#

### Listagem de Usuários:
- **Cenário 7:** Listar todos os usuários com paginação.   
      **Resultado Esperado:** Sucesso.

#

### Exclusão de Usuários:
- **Cenário 8:** Tentar excluir usuário inexistente.    
      **Resultado Esperado:** Erro.

- **Cenário 9:** Excluir usuário existente com ID válido.  
      **Resultado Esperado:** Sucesso.

#

### Autenticação de Usuários:
- **Cenário 10:** Tentar autenticar com usuário não cadastrado.  
      **Resultado Esperado:** Status 401.

- **Cenário 11:** Tentar autenticar com senha inválida.  
      **Resultado Esperado:** Status 401.

- **Cenário 12:** Autenticar com credenciais válidas.  
      **Resultado Esperado:** Token Bearer gerado com validade de 10 minutos.

##

### 🕹️ PRODUTO:
### Gerenciamento de Produtos:
  
- **Cenário 13:** Usuários não autenticados tentam realizar ações na rota de Produtos.  
      **Resultado Esperado:** Acesso negado.

- **Cenário 14:** Cadastrar produto com nome já utilizado.  
      **Resultado Esperado:** Erro.

- **Cenário 15:** Tentar excluir produto que está dentro de carrinhos (dependência API Carrinhos).  
      **Resultado Esperado:** Erro.

- **Cenário 16:** Atualizar produto inexistente com PUT.  
      **Resultado Esperado:** Criação de novo produto.

- **Cenário 17:** Produtos criados através do PUT não podem ter nomes previamente cadastrados.    
      **Resultado Esperado:** Erro.

### Exclusão de Produto:
- **Cenário 18:** Excluir produto existente com ID válido.  
      **Resultado Esperado:** Sucesso.

##

### 🛒 CARRINHO:
### Cadastro de Carrinho:
- **Cenário 19:** Cadastrar carrinho com produtos válidos e autenticação correta.  
      **Resultado Esperado:** Carrinho cadastrado com sucesso, retornando o ID do carrinho.

- **Cenário 20:** Não deve ser possível cadastrar mais de 1 carrinho, enquanto outro estiver em uso.  
      **Resultado Esperado:** Não é permitido ter mais de 1 carrinho.

- **Cenário 21:** Cadastrar carrinho sem autenticação.    
     **Tipode de teste:** Segurança.  
      **Resultado Esperado:** Não é permitido ter mais de 1 carrinho.

#

### Buscar Todos os Carrinhos:
- **Cenário 22:** Listar todos os carrinhos com autenticação válida.  
      **Resultado Esperado:** Lista Completa de Carrinhos retornada com sucesso.

- **Cenário 23:**  Buscar carrinho com ID válido.   
      **Resultado Esperado:** Detalhes do carrinho retornados com sucesso.

- **Cenário 24:**  Buscar carrinho sem autenticação.   
     **Tipode de teste:** Segurança.    
      **Resultado Esperado:** Acesso negado (status 401).

#

### Concluir/Excluir Carrinho:
- **Cenário 25:**  Concluir compra com carrinho existente e produtos disponíveis.   
      **Resultado Esperado:** Carrinho excluído com sucesso, estoque atualizado.

- **Cenário 26:**  Cancelar compra com carrinho existente.    
      **Resultado Esperado:** Carrinho excluído com sucesso, sem alteração de estoque.

- **Cenário 27:** Concluir/Cancelar compra sem autenticação.  
     **Tipode de teste:** Segurança.    
      **Resultado Esperado:** Acesso negado (status 401).

### OBS: TODOS OS TIPOS DE TESTES ACIMA SÃO FUNCIONAIS, EXCETO OS MENCIONADOS COM OUTRO TIPO.

##

## 📝 Testes de Performance Challenge - ROTA PRODUTOS (Utilizando Jmeter).

    📚 Testes de performance são um conjunto de práticas realizadas para avaliar como um sistema/API se comporta sob diferentes condições de carga. O objetivo principal é garantir que o sistema funcione de maneira eficiente.

### 1️⃣ Teste de Pico (Uso Normal):
-   **Objetivo:** Simular o volume esperado de usuários simultâneos em um dia comum.
-   **Configuração:**
    -   Threads: 40 usuários simultâneos.
    -   Ramp-up: 60 segundos.
    -   Duração: 120 segundos.

-   **Métricas Avaliadas:**
    -   Tempo de Resposta Médio durante o pico.
    -   Taxa de erro (%).

-   **Critério de Aceitação:**  A taxa de sucesso deve ser maior que 95%.

### 🖥️ Gráfico Teste Pico (Dia Normal).

![teste_picNormal](./imgns/40user_120seg_PicoNormal.png)
![grafico_picNormal](./imgns/teste_pico_normal.png)

#

### 2️⃣ Teste de Pico (Épocas Sazionais).
-   **Objetivo:** Simular o volume esperado de usuários simultâneos em uma black friday.
-   **Configuração:**
    -   Threads: 150 usuários simultâneos.
    -   Ramp-up: 40 segundos.
    -   Duração: 40 segundos (Jmerter travava acima de 40 segundos).

-   **Métricas Avaliadas:**
    - Taxa de erros de Listagem de Produtos (%).
    - Tempo de Resposta Médio durante o pico.

-   **Critério de Aceitação:** Listagem de Todos os produtos com até 5% de erro

### 🖥️ Gráfico Teste Pico (Black Friday).

![teste_picBlackFriday](./imgns/150user_40seg.png)
![grafico_picBlackFriday](./imgns/150user_40seg_sazional.png)

#

### 3️⃣ Teste de Estresse.
-   **Objetivo:** Encontrar o limite máximo da API.
-   **Configuração:**
    -   Threads: 60 usuários simultâneos.
    -   Ramp-up: 120 segundos.
    -   Duração: 240 segundos.

-   **Métricas Avaliadas:**
    -   Tempo médio de resposta.
    -   Taxa de erro (%).
    -   Taxa de transferência (requests).

-   **Critério de Aceitação:** Tempo de resposta inferior a 2 segundos para 90% das requisições.

### 🖥️ Gráfico Teste Estresse.

![teste_estresse](./imgns/60user_240segs.png)
![grafico_estresse](./imgns/relatório_60user_240seg.png)

#

### 4️⃣ Teste de Carga:
-   **Objetivo:** Verificar o desempenho da API sob a carga esperada.
-   **Configuração:**
    -   Threads: 50 requisições simultâneas.
    -   Ramp-up: 300 segundos.
    -   Duração: 40 segundos.   

-   **Métricas Avaliadas:**
    -   Tempo de Resposta Médio e Percentil 90.

-   **Critério de Aceitação:** A taxa de sucesso deve ser maior que 90%.

### 🖥️ Gráfico Teste de Carga.

![teste_carga](./imgns/50_40testeCarga.png)
![grafico_carga](./imgns/50_40TestePicoGrafico.png)

#

### 5️⃣ Teste de Resistência:
-   **Objetivo:** Testar a estabilidade da API sob carga durante um longo período de tempo.
-   **Configuração:**
    -   Threads: 10 usuários simultâneos.   
    -   Ramp-up: 50 segundos.              
    -   Duração: 240 segundos.                

-   **Métricas Avaliadas:**
    -   Estabilidade do Throughput (variações mínimas).
    -   Utilização de Recursos (CPU, memória, etc.).

-   **Critério de Aceitação:** A API não deve apresentar degradação no throughput.

### 🖥️ Gráfico Teste de Resistencia.

![teste_resistencia](./imgns/testeResistencia_10_240.png)
![grafico_resistencia](./imgns/testeResistencia_grafico.png)

#

### 👏 AGRECIMENTOS A TODA EQUIPE QA, EM ESPECIAL AO:
- LUIS HENRIQUE RETORE RODRIGUES;
- VINICIUS PEREIRA POLLI;
- ROBERTO JACOBS ALERICO.


