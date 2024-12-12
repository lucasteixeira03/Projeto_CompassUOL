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
  


## AGRADECIMENTOS AO VINICIUS POLLI!

# Autor

Lucas De Sousa Teixeira
