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
    ▶ Testes de Performance (jmeter e k6).
    ▶ Lembrando que o plano de teste ajuda também quem está fora da equipe de teste, faz com que os desenvolvedores consigam entender.

#

### 🙎‍♂️ Pessoas Envolvidas:
    ▶ QA: Lucas De Sousa Teixeira.

#

## ♟️Estratégia de testes.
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
- **Ferramentas Utilizadas:** Postman, NewMan, Gitlab, Jmeter, K6 e Jira.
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
- Erros ao baixar as ferramentas utilizadas.

## 📊 Relatório da challenge
- Organização detalhada no Gitlab.
- Prints dos **requests/responses** registrados no Postman.
- Bugs Encontrados e relatados no Jira.
- Melhorias a serem feitas presentes no jira.

##

## 🌐 Kanban de Organização das Aulas
![kanban_Gitlab](./imagens/KANBAN_GITLAB.png)

## 🌐 Kanban de Testes no Jira
![kanban_Jira](./imagens/KANBAN_JIRA.png)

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

#

##

#

## 📝 Testes de Performance Challenge - ROTAS LOGIN / USUARIOS / PRODUTOS / CARRINHO (Utilizando K6).

    📚 Testes de performance são um conjunto de práticas realizadas para avaliar como um sistema/API se comporta sob diferentes condições de carga. O objetivo principal é garantir que o sistema funcione de maneira eficiente.

#

## 📂 ROTA LOGIN - USUARIOS - PRODUTOS - CARRINHO (5 TESTES INDIVIDUAIS DE CADA ROTA)

### 🧑‍💻 LOGIN
#### 😶‍🌫️ Smoke test (Teste de Fumaça) - POST:

-   **Objetivo:** Verifique se o seu sistema não apresenta erros (relacionados ao desempenho ou ao sistema) quando sob carga mínima.
-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (vus): 2 usuários simultâneos.
    -   Duração: 10 segundos.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![smokeLogin](./imagens/login_PostSmoke_config.png)

![smokeLogin2](./imagens/login_PostSmoke_results.png)

#

#### 🚚 AVERAGE-LOAD TESTING (Teste de carga) - POST:

-   **Objetivo:** Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). 

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 150-280-0. 
    -   Duração: 1m-2m-1m ***(Total: 4 minutos)***

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![CargaLogin](./imagens/login_PostCarga_config.png)

![CargaLogin2](./imagens/login_PostPico_results.png)

#

### 😡 STRESS TESTING (Teste de Estresse) - POST:

-   **Objetivo:** Propósito de verificar a estabilidade do sistema em extremas condições.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 100-280-0. 
    -   Duração: 1m-2m-1m ***(Total: 4 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![estresseLogin](./imagens/login_PostEstresse_config.png)

![estresseLogin2](./imagens/login_PostEstresse_results.png)

#

### 💪 SOAK TESTING (Teste de Resistência) - POST:

-   **Objetivo:** A disponibilidade e estabilidade do sistema durante períodos prolongados.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-100-0. 
    -   Duração: 2m-13m-30s ***(Total: 15.30 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![soakLogin](./imagens/login_PostResistencia_config.png)

![soakLogin2](./imagens/login_PostResistencia_results.png)

#

### 🏔️ SPIKE TESTING (Teste de pico) - POST:

-   **Objetivo:** Um teste de pico verifica se o sistema sobrevive e funciona sob picos repentinos e massivos de utilização. São úteis quando o sistema pode experimentar eventos de tráfego repentino e massivo (black friday por exemplo).

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-200-0. 
    -   Duração: 20s-30s-20s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![picoLogin](./imagens/login_PostPico_config.png)

![picoLogin2](./imagens/login_PostPico_results.png)

#

### 💁‍♂️ USUÁRIO
#### 😶‍🌫️ Smoke test (Teste de Fumaça) - DELETE:

-   **Objetivo:** Verifique se o seu sistema não apresenta erros (relacionados ao desempenho ou ao sistema) quando sob carga mínima.
-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (vus): 2 usuários simultâneos.
    -   Duração: 10 segundos.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![smokeUsuario](./imagens/usuarios_DelSmoke_config.png)

![smokeUsuario2](./imagens/usuarios_DelSmoke_results.png)

#

#### 🚚 AVERAGE-LOAD TESTING (Teste de carga) - POST:

-   **Objetivo:** Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). 

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 30-50-80-30. 
    -   Duração: 30s-30s-30s-30s ***(Total: 2 minutos)***

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![CargaUsuario](./imagens/usuarios_PostCarga_config.png)

![CargaUsuario2](./imagens/usuarios_PostCarga_results.png)

#

### 😡 STRESS TESTING (Teste de Estresse) - POST:

-   **Objetivo:** Propósito de verificar a estabilidade do sistema em extremas condições.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-100-0. 
    -   Duração: 1m-1m-1m ***(Total: 3 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.❌
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![estresseUsuario](./imagens/usuarios_PostEstresse_config.png)

![estresseUsuario2](./imagens/usuarios_PostEstresse_results.png)

#

### 💪 SOAK TESTING (Teste de Resistência) - GET ID:

-   **Objetivo:** A disponibilidade e estabilidade do sistema durante períodos prolongados.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 30-50-0. 
    -   Duração: 20s-6m-40s ***(Total: 7 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![soakUsuario](./imagens/usuarios_GetIdResistencia_config.png)

![soakUsuario2](./imagens/usuarios_GetIdResistencia_results.png)

#

### 🏔️ SPIKE TESTING (Teste de pico) - PUT:

-   **Objetivo:** Um teste de pico verifica se o sistema sobrevive e funciona sob picos repentinos e massivos de utilização. São úteis quando o sistema pode experimentar eventos de tráfego repentino e massivo (black friday por exemplo).

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-200-0. 
    -   Duração: 20s-30s-20s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![picoUsuario](./imagens/usuarios_PutPico_config.png)

![picoUsuario2](./imagens/usuarios_PutPico_results.png)

#

### 📦 PRODUTO
#### 😶‍🌫️ Smoke test (Teste de Fumaça) - DELETE:

-   **Objetivo:** Verifique se o seu sistema não apresenta erros (relacionados ao desempenho ou ao sistema) quando sob carga mínima.
-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (vus): 2 usuários simultâneos.
    -   Duração: 10 segundos.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![smokeProduto](./imagens/produtos_DelSmoke_config.png)

![smokeProduto2](./imagens/produtos_DelSmoke_results.png)

#

#### 🚚 AVERAGE-LOAD TESTING (Teste de carga) - GET:

-   **Objetivo:** Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). 

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 30-50-80-30. 
    -   Duração: 30s-30s-30s-30s ***(Total: 2 minutos)***

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.❌
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.❌
    -   95% dos checks devem obter sucesso.❌

#

![CargaProduto](./imagens/produtos_GetCarga_config.png)

![CargaProduto2](./imagens/produtos_GetCarga_results.png)

#

#### 🚚 AVERAGE-LOAD TESTING (Teste de carga) - GET ID:

-   **Objetivo:** Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). 

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 30-50-80-30. 
    -   Duração: 30s-30s-30s-30s ***(Total: 2 minutos)***

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![CargaIDProduto](./imagens/produtos_GetIdCarga_config.png)

![CargaIDProduto2](./imagens/produtos_GetIdCarga_results.png)

#

### 😡 STRESS TESTING (Teste de Estresse) - POST:

-   **Objetivo:** Propósito de verificar a estabilidade do sistema em extremas condições.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 100-280-0. 
    -   Duração: 1m-2m-1m ***(Total: 4 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.❌
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![estresseProduto](./imagens/produtos_PostoEstresse_config.png)

![estresseProduto2](./imagens/produtos_PostEstresse_Results.png)

#

### 🏔️ SPIKE TESTING (Teste de pico) - PUT:

-   **Objetivo:** Um teste de pico verifica se o sistema sobrevive e funciona sob picos repentinos e massivos de utilização. São úteis quando o sistema pode experimentar eventos de tráfego repentino e massivo (black friday por exemplo).

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-200-0. 
    -   Duração: 20s-30s-20s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![picoProduto](./imagens/produtos_PutPico_config.png)

![picoProduto2](./imagens/produtos_PutPico_results.png)

#

#

### 🛒 CARRINHO
#### 😶‍🌫️ Smoke test (Teste de Fumaça) - DELETE:

-   **Objetivo:** Verifique se o seu sistema não apresenta erros (relacionados ao desempenho ou ao sistema) quando sob carga mínima.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 5-20-0. 
    -   Duração: 10s-20s-10s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 5%.✅
    -   99% dos checks devem obter sucesso.✅

#

![smokeCarrinho](./imagens/carrinho_DelSmoke_config.png)

![smokeCarrinho2](./imagens/carrinho_DelSmoke_results.png)

#

#### 🚚 AVERAGE-LOAD TESTING (Teste de carga) - GET:

-   **Objetivo:** Testes de carga média ajudam a entender se um sistema atende às metas de desempenho em um dia típico (carga comum). 

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 150-280-0. 
    -   Duração: 1m-2m-1m ***(Total: 4 minutos)***

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![CargaCarrinho](./imagens/carrinho_GetCarga_config.png)

![CargaCarrinho2](./imagens/carrinho_GetCarga_results.png)

#

### 😡 STRESS TESTING (Teste de Estresse) - POST:

-   **Objetivo:** Propósito de verificar a estabilidade do sistema em extremas condições.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-100-0. 
    -   Duração: 1m-1m-1m ***(Total: 3 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.❌
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.❌
    -   Taxa de falhas de requisições devem ser menor que 1%.❌
    -   95% dos checks devem obter sucesso.❌

#

![estresseCarrinho](./imagens/carrinho_postEstresse_config.png)

![estresseCarrinho2](./imagens/carrinho_postEstresse_results.png)

![estresseCarrinho3](./imagens/carrinho_postEstresse_results2.png)

#

### 💪 SOAK TESTING (Teste de Resistência) - GET ID:

-   **Objetivo:** A disponibilidade e estabilidade do sistema durante períodos prolongados.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 30-50-0. 
    -   Duração: 20s-6m-40s ***(Total: 7 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![soakCarrinho](./imagens/carrinho_GetIdResistencia_config.png)

![soakCarrinho](./imagens/carrinho_GetIdResistencia_results.png)

#

### 🏔️ SPIKE TESTING (Teste de pico) - POST:

-   **Objetivo:** Um teste de pico verifica se o sistema sobrevive e funciona sob picos repentinos e massivos de utilização. São úteis quando o sistema pode experimentar eventos de tráfego repentino e massivo (black friday por exemplo).

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-200-0. 
    -   Duração: 20s-30s-20s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

#

![picoCarrinho](./imagens/carrinho_postPico_config.png)

![picoCarrinho2](./imagens/carrinho_postPico_results.png)

#

## 🔃 TESTE DE FLUXO (LOGIN - USUÁRIOS - PRODUTOS - CARRINHOS)
### 😶‍🌫️ Smoke test (Teste de Fumaça):

-   **Objetivo:** Integrar todas as rotas dentro de um mesmo fluxo, utilizando o ***Smoke Test*** como escolhido para a challenge.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (vus): 2 usuários simultâneos.
    -   Duração: 10 segundos.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.✅

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.✅
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

![fluxo_code](./imagens/fluxo_smoke_config.png)

![fluxo_results](./imagens/fluxo_smoke_results.png)

#

### 🏔️ SPIKE TESTING (Teste de pico):

-   **Objetivo:** Integrar todas as rotas dentro de um mesmo fluxo, utilizando o ***Spike Test*** como um **teste extra** para a challenge.

-   **Configuração (OPTIONS):**
    -   Usuários Virtuais (target): 50-200-0. 
    -   Duração: 20s-30s-20s ***(Total: 1.10 minutos)***.

-   **Métricas Avaliadas:**
    -   Verificação de que o status code correto.✅
    -   Verificação de que a resposta não está vazia.✅
    -   Verificação do tamanho da resposta.✅
    -   Verificação do tempo de resposta.❌

-   **THRESHOLDS:**  
 
    -   95% das requisições devem ter tempo de resposta menores que 1000ms.❌
    -   Taxa de falhas de requisições devem ser menor que 1%.✅
    -   95% dos checks devem obter sucesso.✅

![picoFluxo](./imagens/fluxo_pico_config.png)

![picoFluxo2](./imagens/fluxo_pico_results.png)

#

### 👏 AGRECIMENTOS A TODA EQUIPE QA, EM ESPECIAL AO:
- MARJORY ANE TOAZZA;
- VINICIUS PEREIRA POLLI;
- GABRIELE GOMES DE ALBURQUERQUE


