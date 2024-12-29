## 📌 Dia 5/6 - Gerenciamento, Ciclos e Reports de testes.
### 📺 Risco & Impacto (Vídeo)!
**⛔ Análise de Riscos em Testes de Software com PRISMA:**
    
▶ **Por onde começar a testar?** Primeiro indentificar riscos.

▶ **O que é o Risco?** O risco é uma possibilidade de um problema vir a acontecer.

▶ Realizar testes baseado em riscos, sempre priorizar o risco mais importante.

▶ Essa técnica checa a probabilidade de ocorrência de falhas na aplicação, utilizando casos de teste previamente criados para prever o impacto do que foi desenvolvido nos negócios do cliente. Além disso, partes críticas da aplicação são priorizadas, onde a probabilidade de ocorrer falhas é maior e onde também deve ser investido esforço na correção de bugs críticos.

▶ **Probabilidade x Impacto:** 
- **Exemplo:**
- RISCO: **4** (probabilidade) x **3** (impacto) = **12**.

▶ **Matriz de risco: Identifica quais são os riscos que devem receber mais atenção.**

![matriz_de_risco](./imagens/Matriz_de_Riscos.png)

▶ A probabilidade e o Impacto deve ser medida em níveis, por exemplo: **muito baixo, baixo, moderado, alto e muito alto.** Essas probabilidades e impactos também podem ser convertidas em números (porcentagens) para facilitar o entendimento, sendo:
- Muito baixo = 1 a 10%;
- Baixo = 11% a 30%;
- Moderado = 31% a 50%;
- Alto = 51% a 70%;
- Muito alto = 71% a 90%.

![quando_usar](./imagens/quando_utilizar_matriz_riscos.png)

▶ Equipe QA pode colocar em pauta os **benefícios** de subir um programa mesmo com alguns bugs presentes, contanto que **não haja riscos críticos**. Sendo assim, os bugs em aberto serão corrigidos com o tempo.

▶ **GoodEnough:** indica que os consumidores usarão produtos que são **bons o suficiente** para suas necessidades, apesar da disponibilidade de tecnologia mais avançada.

▶ **PRIMA:** 
- Identificar riscos técnicos (probabilidade) e de negócios (impacto) com nível alto;
- Lista de Riscos;
- Identificamos os riscos e alinhamos entre Negócios, Tech e Testes;
- Processo: 1) Planejamento, 2) Kick off, 3) Preparação Individual, 4) Pontuação, 5) Estimativa em Consenso, 6) Escolha da Abordagem de Testes.

▶ Lembre-se: Não há zero defeitos, logo, é importante que eu teste o que é mais importante para encontrar problemas que poderiam afetar o negócio.

### 🔃 Ciclos de Testes
    ▶ Modelo descrição para issue/bug:
- **COMO** usuário do aplicativo
- **QUERO** logar com minha conta do facebook e do google
- **PARA QUE** possa ter um rápido acesso a plataforma
# 

### 🔃 Fases do ciclo de testes de software
    ▶ (1) Analise e Validação: requisitos claros, sejam testáveis e estratégia para teste.
    ▶ (2) Planejamento: Ordem de execução, entregas do desenvolvimento e dependência de testes.
    ▶ (3) Design/Modelagem de Testes/Detalhamento: Passos de execução, automatizar ou não e Ordem de execução.
    ▶ (4) Ambiente: Hardware, Software, Requisitos e Responsáveis.
    ▶ (5) Execução: Documentação, casos de testes e Preparação de ambiente.
    ▶ (6) Reporte: Enviar resultados, Problemas encontrados e o que não foi executado.

# 

### 🙃 CONSIDERAÇÕES FINAIS
   ▶ O grande objetivo do Teste é garantir qualidade ao sistema,
   o que não quer dizer que o mesmo vai ser entregue ao cliente sem nenhum problema. 
   Garantir qualidade significa minimizar os riscos e deixar o produto final com o menor número de erros possível. Risco é a probabilidade de insucesso, em função de algum acontecimento eventual,
   incerto, cuja ocorrência não depende exclusivamente da vontade dos interessados. Para evitar os defeitos, diminuir os riscos torna-se fundamental. Afinal, quanto menor o risco, menor a probabilidade de encontrar bugs.
   Essa afirmação deve ser aplicada tanto para o projeto de desenvolvimento de software, como para o de Teste.

![erro,defeito,falha](./imagens/erro_defeito_falha.png)



