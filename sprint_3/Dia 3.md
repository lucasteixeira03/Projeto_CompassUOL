## 📌 Dia 3 - DoR, Dod & Acceptance Criteria
    ▶ Atividade realizada da Sprint 3.

## 📘 Atividade: Fazer um DoR, DoD e Acceptance Criteria de algum app.
### 🎧 US 004: [API] Ouvir música em Grupo (JAM).
* **Como:** Usuário autenticado no Spotify.
* **Eu quero:** Poder criar uma lista de músicas, que permitam eu e outros usuários ouvirmos músicas simultaneamente (adicionando e excluindo músicas da fila).
* **Para:** Ouvirmos a mesma música, compartilhando nossos gostos enquanto executamos ações cotidianas.

### DoR
* Banco de dados e infraestrutura para desenvolvimento disponibilizados;
* API de autenticação de usuários implementada;
* API de criação da JAM e gerenciamento de músicas ja existentes;
* Documentação Inicial disponível para a nova funcionalidade;
* Ambiente de testes isolado para testar a funcionalidade sem afetar o ambiente de produção.
* Time ciente dos fluxos e dependências entre usuários e permissões.

### DoD
* Implementada funcionalidade de criação da JAM, adição e exclusão de músicas na fila e encerramento da JAM;
* Controle de permissões (quem pode adicionar/remover músicas) implementado;
* Endpoint de convite para usuários se conectarem na JAM;
* Testes manuais e automatizados cobrindo as operações CRUD;
* Documentação atualizada no Swagger com o passo a passo da funcionalidade;
* Evidências de testes realizados, incluindo os cenários (positivo/negativo);
* Matriz de rastreabilidade atualizada.

### Acceptance Criteria
* **1.** Apenas usuários autenticados ou que receberam o convite da JAM podem criar ou interagir com a mesma;
* **2.** O criador da JAM deve ter controle sobre quem está interagindo com ele e as músicas (adicionando/removendo);
* **3.** Usuários não colaboradores não podem adicionar ou remover músicas da playlist;
* **4.** Colaboradores não devem excluir a JAM, apenar o criador pode realizar essa ação;
* **5.** Colaboradores podem entrar na JAM somente através do link de acesso, e sair a qualquer momento após participação;
* **6.** Testes automatizados devem incluir fluxos de colaboração e permissões;
* **8.** Deve mostrar o perfil de quem entrou/saiu da JAM e adicionou/removeu músicas na mesma.

![spotify](./imagens/jam_spotify.webp)

#
#
#
#


## 📚 Conteúdo Artigos:
#### Quais as características de uma boa User Story?

    ▶ Bill Wake sugeriu o acrônimo INVEST para que pudéssemos lembrar facilmente as seis características de uma boa User Story:
    ▶ 1. Independente. A independência entre as User Stories facilita a priorização e a estimativa.
    ▶ 2. Negociável. Pode ser renegociada para responder as mudanças.
    ▶ 3. Valiosa. Deve trazer valor ao negócio do usuário.
    ▶ 4. Estimável: Deve ser possível determinar o tempo necessário para entregá-la.
    ▶ 5. Pequena: Deve caber em um sprint.
    ▶ 6. Testável: O sucesso no teste é que vai garantir que a User Story foi desenvolvida corretamente.

#### O que é um Épico?

    ▶ Um Épico é uma User Story muito grande que levaria mais de um sprint para ser desenvolvida. Um Épico deve ser quebrado em User Stories menores que possam ser desenvolvidas em um sprint.

#### O que são Critérios de Aceitação?

    ▶ É uma lista de critérios que precisam ser alcançados para que a User Story atenda os requisitos do usuário e seja aceita pelo Product Owner. Os critérios de aceitação contém informações adicionais que não foram inseridas nas users stories para não poluir o corpo principal do texto.

#### Os critérios de aceitação têm o objetivo de:

    ▶ Definir limites para as user stories
    ▶ Ajudar o P.O. a detalhar em alto nível o que é necessário para entregar valor ao cliente
    ▶ Ajudar o time a entender melhor o objetivo da user story
    ▶ Ajudar programadores e testadores a planejarem os testes
    ▶ Informar ao programador quando parar de adicionar funcionalidades à user story.

#### O que são bons critérios de aceitação?

    ▶ Bons critérios de aceitação:
    ▶ São escritos com menor nível de detalhamento.
    ▶ São independente de implementação.
    ▶ Definem o que fazer e não como fazer.

 # Autor

Lucas De Sousa Teixeira