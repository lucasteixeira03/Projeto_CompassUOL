# 📍 CHALLENGE
## 📕 API ServeRest - Rota de Usuários.

## Os testes propostos foram utilizados de acordo com API REST gratuita que simula uma loja virtual: <https://serverest.dev/> 

### Resumo da estratégia de planejamento de testes (challenge): 
    ▶ Objetivo voltado a validar a rota de usuários da API ServeRest.
    ▶ Cobrir validações de regras de negócio.
    ▶ Operações CRUD 
    ▶ Cenário de validação dos dados e utilização do token de autenticação(segurança).
    ▶ Erros presentes em algumas validações da Rota de Usuários.
    ▶ Testes de automação.
    ▶ Lembrando que o plano de teste ajuda também quem está fora da equipe de teste, faz com que os desenvolvedores consigam entender.

### 📃 Cenário de Teste (Prioridades envolvidas) 
    ▶ Cadastro de Usuários: 
    ↪️ Deverão possuir os campos NOME, E-MAIL, PASSWORD e ADMINISTRADOR. 
    ↪️ Cadastrar usuário com email que ja existe (Não permitido).
    ↪️ Cadastrar usuário com gmail ou hotmail (Não permitido).
    ↪️ Cadastrar usuário com a senha diferente do que foi proposto (minimo 5 caracter - máximo 10 caracter).

    ▶ Atualização de Usuário:
    ↪️ Atualizar usuário com um email que ja existe (Não permitido).
    ↪️ Caso não seja encontrado usuário com o ID informado no PUT, um novo usuário deverá ser criado.

    ▶  Lista de Usuários:
    ↪️ Mostrar todos os usuários.

    ▶ Exclusão Usuários:
    ↪️ Excluir Usuário inexistente (Não permitido).
    ↪️ Excluir Usuário existente (Permitido).

### 🌐 Mapas Mentais - MIRO    

#### 🗺️ Mapa Cenário/Planejamento de Testes e Testes Macro:

![scrum](/sprints/sprint_2/assets_2/Cenário_Planejamento_miro.jpg)

#### 🗺️ Mapa de Plano de Teste - API ServeRest:

![scrum](/sprints/sprint_2/assets_2/mapa_miro.png)

### 📝 Issues de Planejamento das aulas:

![scrum](/sprints/sprint_2/assets_2/issue_board.png)

### 🗽 Testes Propostos pela Challenge:
    ▶ Os vendedores (usuários) deverão possuir os campos NOME, E-MAIL, PASSWORD e ADMINISTRADOR:

![srum](/sprints/sprint_2/assets_2/cadastrar_usuario_8.png)

    ▶ Não deverá ser possível fazer ações e chamadas para usuários inexistentes:

![scrum](/sprints/sprint_2/assets_2/usuario_nao_encontrado_challenge.png) 

    ▶ Não deve ser possível criar um usuário com e-mail já utilizado:

![scrum](/sprints/sprint_2/assets_2/erro_email_igual_8.png)

    ▶ Caso não seja encontrado usuário com o ID informado no PUT, um novo usuário deverá ser criado:

![scrum](/sprints/sprint_2/assets_2/cadastro_comID_inexistente.png)

    ▶ Não deve ser possível cadastrar usuário com e-mail já utilizado utilizando PUT:

![scrum](/sprints/sprint_2/assets_2/email_igual_put.png)

    ▶ Não deverá ser possível cadastrar usuários com e-mails de provedor gmail e hotmail: (gmail falhou).

![scrum](/sprints/sprint_2/assets_2/falhou_gmail.png)

    ▶ Teste com Hotmail: (falhou também).

![scrum](/sprints/sprint_2/assets_2/falhou_hotmail.png)

    ▶ Os e-mails devem seguir um padrão válido de e-mail para o cadastro (email abaixo está inválido):

![scrum](/sprints/sprint_2/assets_2/email_invalido.png)

    ▶ As senhas devem possuír no mínimo 5 caracteres e no máximo 10 caracteres (senha falhou):

![scrum](/sprints/sprint_2/assets_2/senha_5_10_caracts.png)

#### 💣 BUGS ENCONTRADOS:
    ▶ Foi possível criar conta usando @gmail e @hotmail;
    ▶ Foi possível criar senha com menos de 5 caracteres e mais de 10 caracteres também.

#### Abaixo está a Issue Board relacionado aos bugs encontrados:

![scrum](/sprints/sprint_2/assets_2/issue_bugs_encontrados.png)

## AGRADECIMENTOS AO VINICIUS POLLI !




