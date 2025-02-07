## Dia 3
- conteudo no sharepoint
 
# **K6: Testes de Carga Simples e Eficientes** 🚀
 
## **O que é o K6?** 🤔
 
O **K6** é uma ferramenta de teste de carga de código aberto, projetada para ser **simples**, **eficiente** e **fácil de usar**. Ele é usado para testar o desempenho de APIs, sistemas e aplicações, simulando tráfego de usuários e medindo como o sistema se comporta sob carga.
 
Diferente de outras ferramentas de teste de carga, o K6 é focado em **desenvolvedores**, permitindo que os testes sejam escritos em **JavaScript**, o que facilita a integração com pipelines de CI/CD (Integração Contínua e Entrega Contínua).
 
---
 
## **Como o K6 funciona?** ⚙️
 
1. **Scripts de Teste** 📜
   - Os testes no K6 são escritos em **JavaScript**.
   - Você define cenários de teste, como quantos usuários virtuais serão simulados, quais endpoints da API serão testados e como o tráfego será gerado.
 
   **Exemplo de um script básico:**
   ```javascript
   import http from 'k6/http';
   import { check, sleep } from 'k6';
 
   export default function () {
       let response = http.get('https://api.exemplo.com/endpoint');
       check(response, {
           'Status é 200': (r) => r.status === 200,
       });
       sleep(1); // Espera 1 segundo entre as requisições
   }
 
# K6: Testes de Carga e Desempenho
 
- O K6 é uma ferramenta de código aberto para realizar testes de carga e desempenho em aplicações web. Ele simula usuários virtuais (VUs) executando scripts de teste, permitindo avaliar o comportamento da aplicação sob diferentes condições de carga.
 
## 🚀 Execução dos Testes
 
- Você pode configurar:
    - Quantidade de usuários virtuais (VUs).
    - Duração do teste.
    - Comportamento do tráfego (picos graduais, constantes, etc.).
 
- Exemplo de Comando
 
-  k6 run --vus 10 --duration 30s script.js
- --vus 10: Simula 10 usuários virtuais.
- --duration 30s: O teste dura 30 segundos.
 
 
## 📊 Métricas e Resultados
    - O K6 coleta métricas em tempo real, como:
 
**Tempo de resposta:** Tempo que a aplicação leva para responder às requisições.
**Taxa de requisições por segundo (RPS):** Quantidade de requisições processadas por segundo.
Taxa de erros: Proporção de requisições que resultam em erro.
**Uso de CPU e memória:** Monitoramento do consumo de recursos.
 
## Exportação e Integração 📦
- Os resultados podem ser:
 
**Exibidos no terminal.**
**Exportados para formatos como JSON ou CSV.**
**Integrados a ferramentas como Grafana, Datadog ou InfluxDB para análise detalhada.**
 
## 🔄 Integração com CI/CD
- O K6 pode ser integrado a pipelines de CI/CD (ex.: GitHub Actions, GitLab CI, Jenkins). Isso permite:
 
- Executar testes automaticamente em cada deploy.
- Garantir que novas versões não degradem o desempenho da aplicação.
 
## 🌟 Vantagens do K6
 
- **Fácil de usar:** Scripts escritos em JavaScript, acessíveis para desenvolvedores. 🛠️
- **Eficiente:** Consome menos recursos comparado a outras ferramentas. ⚡
- **Extensível:** Suporta plugins e integrações com diversas ferramentas. 🔌
- **Open Source:+** Gratuito e com uma comunidade ativa. 💡
 
## 🛠️ Como Usar no Seu Projeto?
 
- 1. Instale o K6
    No Windows (via Chocolatey):
    choco install k6
 
- 2. Escreva Scripts de Teste
Crie cenários que simulem o comportamento dos usuários na sua aplicação.
 
- 3. Execute os Testes
Use o comando:
    k6 run script.js
 
- 4. Analise os Resultados
Identifique gargalos de desempenho e otimize sua aplicação.
 
- 5. Integre ao CI/CD
Adicione o K6 ao pipeline para garantir que novas versões não degradem o desempenho.
 
## 💼 Exemplo Prático no Trabalho
Se você está trabalhando em uma API, pode usar o K6 para:
Testar como a API se comporta com diferentes volumes de usuários simultâneos (ex.: 100, 1000 ou mais). 👥
Verificar se o tempo de resposta está dentro dos limites aceitáveis. ⏱️
Identificar problemas como vazamentos de memória ou alto uso de CPU sob carga. 🚨
O K6 é uma ferramenta poderosa para garantir que sua aplicação seja escalável e ofereça uma experiência consistente aos usuários finais.
