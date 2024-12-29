# 📍 DIA 10 - CHALLENGE!

## 📕 Planejamento de Teste API ServeRest - Rota de Usuários e Produtos.

### Resumo: 
    ▶ Objetivo voltado a validar a rota de usuários e produtos da API ServeRest.
    ▶ Cobrir validações de regras de negócio.
    ▶ Operações CRUD (Criar, Ler, Atualizar e Deletar).
    ▶ Cenários macro e testes a serem priorizados.
    ▶ Segurança e Autenticação.
    ▶ Bugs presentes em algumas validações da Rota de Usuários e Produtos.
    ▶ Testes automatizados e Mapas Mentais.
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

##

## 🔗 Local de Testes:
- **Ambiente de Testes:** https://compassuol.serverest.dev/
- **Ferramentas Utilizadas:** Postman e Gitlab.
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

## 📊 Relatório da challenge
- Organização detalhada no Gitlab.
- Prints dos **requests/responses** registrados no Postman.
- Bugs Encontrados e relatados no Jira.
- Melhorias a serem feitas presentes no jira.

##

## 🗺️ Mapa Planejamento de Testes.
https://miro.com/app/board/uXjVL1Ht_zQ=/
![mapa_mental_Planejamento](./imagens/Mapa_mental_planejamentoTestes.png)

## 

## 🗺️ Mapa Mental Cenários de Testes 
https://miro.com/app/board/uXjVL5cruy4=/
![mapa_mental_cenárioTestes](./imagens/mapa_mental_crud.png)

##

## 🌐 Kanban de Organização das Aulas
![kanban_gitlab](./imagens/kanban_gitlab.png)

##

## 🌐 Kanban Testes/Bugs/Melhorias no Jira
![kanban_jira](./imagens/painel_jira_tarefas.png)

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

### OBS: TODOS OS TIPOS DE TESTES ACIMA SÃO FUNCIONAIS.

##

## 📝 Testes Challenge
## ✏️ Testes Usuário:
### Usuários não cadastrados não deverão conseguir autenticar

![login_1](./imagens/usuario_não_cadastrado.png)

> Passou no Teste!
>

#

### Usuários com senha inválida não deverão conseguir autenticar

![login_2](./imagens/cadastro_sucess_senhaInvalida.png)

> Passou no Teste!
>

#

### Usuários existentes e com a senha correta deverão ser autenticados

![login_3](./imagens/login_senhaCorreta_Token.png)

> Passou no Teste!
>

#

## ✏️ TESTES DE PRODUTO: 
### Usuários não autenticados não devem conseguir realizar ações na rota de Produtos

![produto_1](./imagens/token_expirado_10min.png)

> Passou no Teste
>

#

## Não deve ser possível realizar o cadastro de produtos com nomes já utilizados

![produto_2](./imagens/existe_produto.png)

> Passou no Teste
>

#

### Não deve ser possível excluir produtos que estão dentro de carrinhos (dependência API Carrinhos)

![produto_3](./imagens/nãoDa_excluir_produto_noCarrinho.png)

> Passou no Teste
>

#

### Caso não exista produto com o o ID informado na hora do UPDATE, um novo produto deverá ser criado 

![produto_4](./imagens/nãoExiste_PUT_criaProduto.png)

> Passou no Teste
>

#

### Produtos criados através do PUT não poderão ter nomes previamente cadastrados

![produto_5](./imagens/jaExiste_produtoComNome.png)

> Passou no Teste
>

#

## 💻 Testes automatizados:

### PRODUTO - Verifica se o nome da TV é Samsung 60 polegadas e se o tempo de resposta é abaixo de 200ms.
![automacao_1](./imagens/teste_automatizado.png)

#

## 🪰 BUGS ENCONTRADOS: 
### É possível cadastrar um e-mail utlizando o gmail.
![bug_1](./imagens/bug1_falhou_gmail.png)

### É possível fazer cadastro com uma senha menor que 5 e com mais de 10 caracteres.

![bug_2](./imagens/bug2_senha_menor5.png)
![bug_2](./imagens/bug2_senha_mais10.png)

### É possível adicionar um link na imagem.

![bug_3](./imagens/bug3_linkNaImagem.png)

### Não é possível excluir um carrinho antigo, mesmo com produtos que são impossíveis de serem excluídos (pois estão no carrinho). Quando na verdade ele deveria emitir um alerta avisando que a ação é possível ao inserir o ID do carrinho a ser excluido.

#### Não foi possivel excluir o produto:
![bug_4](./imagens/bug4_naoDaPraExcluirProduto_taNoCarrinho.png)
#### Visualização de um carrinho antigo contendo o produto a ser excluido:
![bug_4](./imagens/bug4_carrinho_antigo.png)
#### Impossível excluir/acessar o carrinho antigo contendo o produto:
![bug_4](./imagens/bug4_carrinho_antigo_nãoDaPraAcessar.png)

##

## 🌱 ↪️ 🌳 Melhorias

### Na parte de Cadastro, o critério NOME deve possuir um limite de caracteres.Equipe backend deve criar uma condição que valide o limite de caracteres a ser usado.

![melhoria](./imagens/melhoria1_limitarNumCaracter.png)

## Gráficos e Bugs Reportados
### Gráfico da Sprint 3
![grafico](./imagens/grafico_sprint3.png)

##

### Gráfico de Aproveitamento de Testes:
![aproveitamento](./imagens/overview_testcycle.png)

##

### Exemplo de Bug reportado no Jira:
![bug_exemplo](./imagens/exemplo_bug_jira.png)

##

### Exemplo de Bug painel da Extensão QAlity
![exemplo_QAlity](./imagens/exemplo_bug_qaLity.png)

##

### AGRADECIMENTO ESPECIAL AO VINICIUS POLLI 
- **OBRIGADO PELA AJUDA!**




















