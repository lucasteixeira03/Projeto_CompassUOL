## 📌 DIA 2 - Testes Estáticos (Swagger)
    ▶ Swagger: Documentação da API. Um framework para descrição, consumo e visualização de serviços. Ele guarda a questão relacionada a interface.
    ↪️ Um passo-a-passo especificamente.
    ▶ Conceitos básicos de APIs Rest, estrutura e exemplos de requisições.

   ![scrum](/sprints/sprint_2/assets_2/swagger.png) 

## ⌛ Quem produz o Swagger?

    ▶ A mesma pessoa que produziu qual era as operações que deveria existir (engenheiro/arquiteto de software).
    ▶ O swagger também "da" para nós as possíveis respostas(responses) para quando você envia os parametros para a API rest.

## 🖥️ Diferentes Status Code de API REST:

   ### ⏩1XX Informational (Informações).
   #### Esses códigos indicam que a requisição foi recebida e o servidor está processando, mas não há resposta ainda.
     ▶ 100 continue: o cliente deve continuar a requisição.
     ▶ 101 Protocolo de comitação: o servidor aceitou o pedido para alterar o protocolo.

   ### ✅2XX Success (Sucesso). 
   #### Indicativos de que a requisição foi processada com sucesso.
    ▶ 200 OK: Resposta padrão, indica que foi bem sucedidos, Exemplo:dados retornados em um get.
    ▶ 201 CREATED: Recurso criado com sucesso. Exemplo: Após um POST.
    ▶ 204 No content: Requisição bem sucedida, mas sem conteúdo retornado. Exemplo: DELETE bem-sucedido.

   ### ⏸️3XX Redirection (Redirecionamento). 
   #### Indica que o cliente deve tomar uma ação adicional para completar a requisição.
    ▶ 301 Moved Permanently: O recurso foi movido para uma nova URL permanentemente.
    ▶ 302 Found: O recurso está temporariamente em outra URL.
    ▶ 304 Not modified: O recurso não foi alternado desde a última solicitação, evitando recarregar o conteúdo.

   ### ❌4XX: Client Error (Erro do cliente).
   #### Rsposta de erro ao cliente, indicando que o servidor falhou ao concluir a solicitação.
    ▶ 400 Bad request: O servidor não conseguiu entender a solicitação devido à sintaxe incorreta.
    ▶ 401 Unauthorized: Indica que a solicitação requer informações de auteticação do usuário.
    ▶ 403 Forbidden: Solicitação não autorizada. O cliente não tem direitos de acesso ao conteúdo. A identidade do cliente é conhecida pelo servidor.
    ▶ 404: Não encontrado.
    ▶ 405: Método não permitido
    ...

   ### ❌5XX Server Error (Erro do servidor).
   #### Respostas de erro do servidor, indicando que o servidor falhou ao concluir a solicitação.
    ▶ 500 Internal Server Error: O servidor encontrou uma condição inesperada que o impediu de atender a solicitação.
    ▶ 501 Not Implemented: O método HTTP não é suportado pelo servidor e não pode ser manipulado
    ▶ 502 Bad Gateway: O servidor recebeu uma resposta inválida ao trabalhar como um gateway para obter a resposta necessária para manipular a solicitação.
    ▶ 503 Service Unavaible: O servidor não está pronto para lidar com a solicitação.
    ▶ 504 Gateway timeout: O servidor está agindo como um gateway e não consegue obter uma resposta a tempo para uma solicitação.

   ![scrum](/sprints/sprint_2/assets_2/status_code.png) 

# Autor

Lucas De Sousa Teixeira