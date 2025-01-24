## 📌 DIA 1 - Conceitos de Perfomance

### 🎥 Video aula que discute os seguintes tópicos:

- Requisitos não funcionais;
- O que é Performance e sua importância;
- Testes de Performance, tipos de testes, métricas mais utilizadas, e falhas mais comuns;
- Skills necessárias;
- Processos do teste de performance.

#### 📖 REQUISITOS NÃO FUNCIONAIS: 

- Requisitos que não irão intervir diretamente no desenvolvimento do sistema, mas pode impactar diretamente e indiretamente em atender o propósito da aplicação.
#
- **São requisitos relacionados ao uso da aplicação:** Desempenho, Disponibilidade, Usabilidade, Confiabilidade, Segurança e Interoperabilidade.
#
- **Importante lembrar:**      
***Requisito Funcional:*** Regras de negócio, o que o sistema deve fazer.     
***Requisito Não Funcional:*** Como? / Comportamento da aplicação.
#
- Prevenção de Problemas: Definir riscos e problemas e pensar como resolve-los
- Direcionamento para desenvolvimento (guiar arquitetura para atender necessidades dos clientes).
- Visibilidade do Impacto no negócio.
- Evitar: Retrabalhos (custo, horas, financeiro), stress com clientes/usuários, restruturação na arquitetura da aplicação, problemas de responsabilidade legal (civil, criminal).
#

#### 📖 PERFORMANCE E TESTES DE PERFORMANCE

- **O que é Performance?** Desempenho desejável/aceitável para a aplicação estar rodando. 
#
- **O que é o teste de perfomance?** 
#        
***Testes de performance são um conjunto de práticas realizadas para avaliar como um sistema, como uma API, se comporta
sob diferentes condições de carga. O objetivo principal é garantir que o sistema funcione de maneira eficiente
e responsiva, mesmo quando submetido a uma quantidade significativa de usuários ou transações.***
#

▶ É um teste não funcional;                                  
▶ ***Base:*** Clareza de tempo de processamento como um todo (Quantidade Usuários, tempo de resposta etc).                               
▶ ***O objetivo*** é entender o limite da aplicação, oque foi pedido foi atendido? (Devemos ter recursos capazes de melhorar a disponibilidade, escalabilidade e confiabilidade).         
▶ ***Sub características:*** Comportamento do tempo, consumo de memório, CPU e espaço de Disco.    
▶ ***Experimentações:*** Eliminar obstáculos de desempenho, entender melhores configurações e necessidades de hardware para atender os requisitos de performance.       
# 
- **Princípios:** Alinhar as expectativas de todos envolvidos. Sendo assim, entender o objetivos, contexto, riscos, escopo, não escopo e critérios de aceite (definição das métricas).        
▶ ***Reprodutiveis/Massa de dados:*** Qual será minha estratégia para essa geração de carga? Considerar duplicidade, configurações, inconsistência com negócio, valores válidos e pré-cadastrada.              
▶ Ambientes similares de produção: ajudam na criação e comparação de aplicações novas de acordo com as antigas (se houve melhoria, quais os impactos e etc.)
#

#### 📖 QUAIS SÃO OS TIPOS DE TESTES DE PERFORMANCE? 
##### OBS: Cada tipo de teste tem um objetivo diferente.

- **Carga ou Volume:** Avaliar a aplicação quando é submetido a uma carga maior (Niveis crescentes de cargas, usuários simultâneos - **THREADS** e quantidade de registros).
- **Capacidade:** Avaliar e descobrir o limite da aplicação (aumento de carga por um determinado um período de tempo).
- **Escalabilidade:** Avaliar a capacidade do sistema se expandir (entender os picos de uso de uma aplicação). **Exemplo: Grande aumento no uso do IFOOD durante as 12:00.**
- **Stress:** Avaliar comportamento da aplicação com cargas próximas/superiores ao limite. Entender como a aplicação se comporta acima do limite dela, quais são os impactos gerado pelo teste de stress.
- **Pico:** Avaliar comportamento da aplicação após rajadas repentinas **(grande quantidade de Usuários simultâneos - ***THREADS*** em determinado tempo).**
- **Resistência:** Avaliar comportamneto da aplicação com maior volume em períodos mais longos. Entender a degradação da performance, observar o quanto pode influenciar nas metricas ao longo do uso de maior volume, **as falhas e interrupções**.
- **Concorrência:** Avaliar impactos na aplicação em execuções simultaneas. Analisar se possui uma dificuldade de reprodução.
- **Ramp-up:** Pensar em passos de como vamos fazer a subida gradativa de carga, subir de "degrau em degrau" até atingir a carga máxima (Facilita encontrar momento de ruptura).
#

#### 📖 QUAIS MÉTRICAS PODEMOS UTILIZAR?

- **Tempo de Resposta:** Unidade de tempo (minutos, segundos e milesegundos), média do tempo de resposta, Percentis (99%, 95%, 90%), minimo e maximo.
- **Throughput:** Quantidade de registros em uma Unidade de tempo. TPS - Transações Por Segundo.
- **Latência:** Atraso(o tempo) que uma solicitação leva para ser transferida de um ponto para outro.
#

#### 📖 FALHAS COMUNS:

- Reposta lenta sob todos os niveis de carga (implementação, modelagem e latência).
- Resposta lenta sob niveis de carga moderada a pesada.
- Resposta degradada ao longo do tempo (vazamentos de memória, fragmentação de disco, aumento da carga de rede ao longo do tempo e gravação em disco).
- Tratamento inadequado de erros sob carga pesada ou acima do limite (divergências de configurações, timeout e funcional).
#

#### 📖 SKILLS: HARD SKILLS E SOFT SKILLS
##### HARD SKILLS

- Conceitos de Banco de Dados;
- Conceitos de Performance e Teste de Performance;
- Aprofundar na arquitetura da aplicação;
- Analisar métricas para construção de relatório;
- Conhecer alguma linguagem para aplicar no script;
- Monitoramento.

##### SOFT SKILLS
- Comunicação;
- Flexibilidade;
- Resiliência;
- Cooperação.
#

#### 📖 PROCESSOS TESTE DE PERFORMANCE
##### Maior Desafio/Dúvidas: 

- Como encontrar as métricas? Mapear Padrões de acordo com perfil da aplicação.                           
- Entender com análise de dados, Métricas coletadas em PRD.

#

##### **Sugestões de Implementação:** 
- **Pré-Requisitos:**       
▶ Priorizar: Selecionar principais funcionalidades.        
▶ Definir métricas: Classificar números entre X e Y ou até Z tempos.                     
▶ Ambiente: Definição -> Hardware -> Infraestrutura (Server APP, Server BD e Server que vai disparar a carga).
▶ Ferramentas:      
**EXECUÇÃO -** Jmeter, K6, Locust, Load Runner e Gatling.     
**MONITORAMENTO -** New Relic, Dynatrace, Prometheus, Java Fligth Recorder, Oracle etc.

#

- **Estrutura:**        
▶ Shift Left Testing de Performance - Pensar em performance desde o incio do desenvolvimento (começar a ter um tópico com requisitos não funcionais nos documentos de requisitos).      
▶ Entedimento da Demanda;         
▶ Criação de Scripts;         
▶ Execução do Teste;                     
▶ Análise dos insumos coletados no teste.  

#

### Obs finais: O QUE SÃO REQUISITOSS NÃO FUNCIONAIS:

📌 DEFINEM **COMO** O SISTEMA FARÁ.

#

![performance](./imgns/teste_performance_importancia.png)

#