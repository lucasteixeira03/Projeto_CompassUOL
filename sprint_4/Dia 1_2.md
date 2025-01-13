## 📌 DIA 1 e 2 - Testes Exploratórios
# 
### Realização do curso "Testes Exploratórios" conforme disponibilização na trilha da Udemy, apenas os módulos e conteúdos selecionados.

#
## 
#

## 🏷️ Principais Tópicos:
### 📖 Sessão 1
### 📚 Introdução:

- **Automatizado x Manual:** Os testes manuais são lentos de se executar e com o decorrer do tempo fica cansativo, pois cada vez que houver melhorias, você perderá tempo refazendo o mesmo.
![automatXmanual](./imagenss/teste_autXmanual.png)

# 

- **Exploratório X Roteiro:** Os testes baseados em roteiros tem passos a passos bem definidos, pode ser automatizado, previne erros e gera como resultado final "Sucesso" ou "Falha".

#

 - Os testes exploratórios são apenas um direcionamento inicial, tem um propósito definido, encontra erros, ainda não pode ser automatizado e como resultado final espera-se "Sucesso", "Falha", duvidas e observações e mais entendimentos para outras execuções. Após um teste exploratório, se faz a analise de qual trecho do teste estaria candidato a automação, onde iria automatizar para que nunca mais desse problemas naquela parte.

#

- **Gerenciamento de massa de dados:** Um resultado é obtido através de uma entrada e uma saída que estão dentro de um ambiente.
Ambiente é uma palavra com significado muito amplos, porém o exemplo mais usado é com base em banco de dados.
Resumidamente: Devemos tentar garantir que uma vez que executamos uma determinada ação, com uma determinada entrada, devemos garantir também que o ambiente que vamos executar essa ação esteja de acordo com o que estavamos esperando.

#

### Quando parar?: 
- Deadlines (quando chega o fim do prazo, a entrega será feita de acordo com o que deu pra fazer até o tempo estipulado).
- Fim dos recursos
- Cobertura de testes atingir a meta
- Taxa de erros diminuir até um determinado patamar
- Alpha / Beta / RC

Obs: O planejamento de teste é essencial, planeje antecipadamente.
Nos testes exploratórios devemos estar sempre ligados ao mesmo tempo que estamos testando.

### Planejamento de Teste (método exploratório).
#### Modelo de exemplo:
- **EXPLORAR** uma funcionalidade/componente/módulos
- **COM** alguma estratégia/recurso/condição
- **PARA DESCOBRIR** alguma determinada informação.

#### Modelo em situação real:
- **EXPLORAR** a regra de datas no cadastro de empregos
- **COM** classes de equivalência e valores limites
- **PARA DESCOBRIR** como o sistema se comportará em caso de concomitâncias de empregos

#
##
#

### 📖 Sessão 2
### 📚 Estratégias iniciais:
- **Freestyle:** é uma técnica que a gente não segue regras, nem padrãos. Parecido com um monkey test.
- **Baseado em cenários:** Adicionar passos, remover, alterar, repetir, substituir e executar igual, mas diferentenciando o ambiente. Ajuda a Criar novos cenários.
- **Baseado em FeedBack:** Ajuda a focar em pontos da aplicação que será trabalhado. (Densidade de erros reportados, priorização do especialista, criticidade de cenários e cobertura).
- **Baseado em técnicas:** A gente consegue reduzir um escopo infinito em algo mais resumido.
- **Classe de Equivalência:** Reduzir um conjunto infinito de elementos em 1 unico subconjunto menor. Exemplo: definir 10 regiões em 4 padronizadas e resumidas (sul, leste, oeste, norte).
- **Valor Limite:** Pegando os elementos que estão entre a fronteira entre cada categoria (entre os limites). Exemplo: *0 a 3999 e 4000 a 5000* **ou** *0 a 4000 e 4001 a 5000*. Criar um intervalo válido (intervalo inferior + intervalo superior + representante de cada um).
- **Transição de Estado:** Ela deve ter um número finito de estado e devemos saber que ação leva para cada estado. Exemplo: 1 botão, ligado ou desligado.
- **Tabela de decisão:** Elas servem para representar e mapear cenarios, regras, condições e ações que são mt grandes e extensas.
- **Array Ortogonal:** Estratégia que também reduz um conjunto muito grande em um menor.

#
##
#

### 📖 Sessão 3
### 📚 Personas
- **Peronas:** É uma ferramenta que ajuda a adicionar o cenário de outras pessoas.
#### **Modelo de persona:** 
    ▶ Dar um nome de fácil relação com o perfil
    ▶ Criar um breve backgroud (historico)
    ▶ Levantar um conjunto de características
    ▶ Anexar uma fotografia ajuda a fixar melhor
    ▶ Mapear os hábitos e necessidades dessa persona e como ela poderia interagir com o sistema.

#### **Resumo de personas:**
- Personas em testes exploratórios são representações fictícias de usuários-alvo criadas com base em pesquisas e dados reais. Elas ajudam a guiar o testador a pensar como os usuários reais do sistema, levando em conta suas necessidades, objetivos, e possíveis dificuldades.

No contexto de testes exploratórios, personas podem ser usadas para:

- Definir Cenários de Uso: Ajuda o testador a imaginar situações reais que os usuários enfrentariam.
- Identificar Padrões de Comportamento: Como diferentes tipos de usuários interagiriam com o sistema?
- Explorar Perspectivas Diversas: Testar o sistema com o "olhar" de usuários com diferentes níveis de habilidade, acessibilidade, ou contexto de uso.
- Priorizar Casos Críticos: Algumas personas podem destacar situações específicas (exemplo: usuários com restrições de acessibilidade).

#### **Exemplo de Personas em Testes**
- **João, o Entusiasta de Tecnologia:** Gosta de explorar todas as funcionalidades e testar limites. O teste com essa persona foca em funcionalidades avançadas.

#
##
#

### 📖 Sessão 4
### 📚 Soap Opera Scenarios
#### **Soap Opera Testing:**
- Assim como novelas, esses testes são exagerados em termos de atividades, e condensados em termos de tempo. 
- Usado bastante para agrupar cenários diferentes (engraçados e criativos) e testar depois vendo como a aplicação se comportaria durante várias atualizações sobre os mesmos testes.

#
##
#

### 📖 Sessão 5 
### 📚 Turismo:
- **Tours:** Faz um roteiro/preparação e tem um especialista que vai te ajudando para te dar feedback, para poder fazer essa rota exploratória.

#### Divisão das 5 regiões:
- **Business Disctrict:**  pode se referir ao conceito de se concentrar em áreas de um aplicativo ou sistema que estão diretamente ligadas à atividade principal ou aos processos de negócios essenciais de uma organização. Durante os testes exploratórios, um testador pode focar em testar as funcionalidades que impactam diretamente os resultados comerciais, como fluxos de pagamento, relatórios financeiros, transações de usuários, e outros processos críticos para o negócio. 
- **Historic District:** Se refere a áreas ou funcionalidades do sistema que possuem um histórico significativo de uso, modificações ou problemas conhecidos ao longo do tempo. Essas áreas podem incluir: **Funcionalidades antigas ou legadas** e **Funcionalidades críticas com histórico de problemas.** Ou seja, elas podem ter uma história de falhas ou desafios para funcionar corretamente e módulos que já apresentaram falhas no passado.
- **Entertainment District:** Áreas do sistema ou aplicativo que envolvem interações dinâmicas, divertidas ou altamente interativas. Essas áreas geralmente estão relacionadas à experiência do usuário e a funcionalidades que buscam entreter ou engajar os usuários. Módulos que incluem vídeos, jogos, animações ou recursos de mídia.
- **Tourism District:** O foco seria em testar a usabilidade e a acessibilidade dessas funcionalidades, além de procurar por problemas que podem afetar a experiência do usuário durante a navegação, como links quebrados, falhas em filtros de pesquisa, ou dificuldades em encontrar informações relevantes.
- **Hotel District:** O objetivo ao aplicar testes exploratórios em um "Hotel District" seria identificar problemas de usabilidade, falhas nos fluxos de reserva ou pagamentos, erros em informações apresentadas ou em funcionalidades que afetam diretamente a experiência de reservar um hotel. Isso inclui garantir que os usuários possam realizar suas reservas de maneira fácil, sem frustrações, e que o sistema forneça as informações corretas e no momento certo.

#
##
#

### 📖 Sessão 6
### 📚 Outras Estratégias: 
- **Shoe Test:** Estratégia para **"pegar um sapato e bater no teclado",** pode usar um livro também (bem incomum de se usar).
- **Null, Zero, Vazio:** Estratégia colocando null, zero ou vazio dentro de strings e campos obrigatórios.
- **Get one, Take one:** Técnica **"Leve 2 pague 1",** testar abrindo 2 instâncias, excluindo/adicionando algo em uma e vendo como a outra reage.
- **Bookmark:** Estratégia em salvar a URL das suas ações em um bloco de notas e depois tentar abrir para ver como reage abrindo diretamente. 
- **Sabotage:** Estratégia de **Sabotagem de recursos**, entender como a aplicação reage ao retirar dependências. 
- **Ferramentas de Desenvolvedor:** Possui na maioria dos browsers (chrome, mozilla, opera etc.). Ferramentas que ajudam a entender as aplicações e inclusive mostra erros que podemos acompanhar.
- **Requisições:** Avaliação das requisições que a aplicação está fazendo. (dentro das ferramentas de desenvolvedor).
- **Segurança:** Testar a segurança burlando a aplicação como se eu fosse outra pessoa querendo acessar/usar.








