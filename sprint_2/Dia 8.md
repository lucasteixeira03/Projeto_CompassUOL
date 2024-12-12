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

# Autor

Lucas De Sousa Teixeira
