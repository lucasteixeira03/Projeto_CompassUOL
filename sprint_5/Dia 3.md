## 📌 - Princípios, Tipos de testes, Geração de Carga, falhas comuns dos testes de performance.
#

# Resumo do Dia 03.

## Princípios de Testes de Performance
Os testes de performance são fundamentais para garantir que um sistema funcione de maneira eficiente sob diferentes condições de carga. Os principais princípios incluem:

- **Escalabilidade**: Avaliar como o sistema se comporta com o aumento da carga.
- **Estabilidade**: Verificar se o sistema mantém seu desempenho ao longo do tempo.
- **Capacidade**: Determinar o limite máximo de usuários ou transações que o sistema pode suportar.

#

# Testes de Performance
## 1.2 Tipos de Teste de Performance
Os diferentes tipos de testes de performance são adequados para diferentes projetos, dependendo dos objetivos do teste:

- **Teste de Performance**: Este é um termo genérico que se refere a qualquer tipo de teste focado na performance do sistema ou componente sob variados volumes de carga.

- **Teste de Carga**: Este teste foca na habilidade do sistema de lidar com níveis crescentes de carga, geralmente oriundos de um número aumentado de usuários ou processos.

- **Teste de Estresse**: Este tipo de teste avalia a capacidade do sistema de lidar com picos de carga que ultrapassam os limites previstos de carga de trabalho. Ele também testa a resistência do sistema a uma diminuição de recursos disponíveis.

- **Teste de Escalabilidade**: Este teste mede a capacidade de um sistema de atender a requisitos futuros de eficiência, incluindo expansão para mais usuários ou grandes quantidades de dados.

- **Teste de Pico**: Avalia a capacidade do sistema de lidar com rajadas súbitas de cargas de pico e retornar a um estado estável.

- **Teste de Resistência**: Este tipo de teste foca na estabilidade do sistema ao longo de um período específico, verificando se não há problemas que possam degradar a performance ou causar falhas ao longo do tempo.

- **Teste de Concorrência**: Este teste verifica o impacto de ações específicas que ocorrem simultaneamente, como quando muitos usuários fazem login ao mesmo tempo.

- **Teste de Capacidade**: Este teste determina o número de usuários e/ou transações que um sistema pode suportar, mantendo uma performance aceitável.

Esses testes são essenciais para garantir que um sistema possa lidar com diferentes cargas e situações, mantendo uma performance consistente e estável.

## 1.3 Testando os tipos do Teste de Performance

Os testes de performance são cruciais para garantir a eficácia e eficiência de um sistema. Eles podem ser classificados em testes estáticos e testes dinâmicos.

- **Testes Estáticos**: Envolvem a análise da performance do sistema sem executar o programa. Eles são especialmente úteis para detectar problemas de performance que podem ocorrer durante a modelagem e arquitetura do sistema. Os testes estáticos incluem revisões de requisitos, análise do banco de dados e esquemas de redes, e revisões do código do sistema.

- **Testes Dinâmicos**: Estes são conduzidos enquanto o sistema está em execução. Podem ser realizados em vários estágios do ciclo de vida do desenvolvimento do software, incluindo o teste de unidade, teste de integração de componentes, teste de sistema e teste de integração do sistema. É importante para os testes de performance serem incorporados ao ciclo de vida iterativo do desenvolvimento do software desde o início. O teste de performance dinâmico também pode ser realizado usando simuladores, embora seja ideal testar o hardware real o mais cedo possível.

### Geração de Carga

Para a realização de vários tipos de testes de performance, é necessário modelar, gerar e submeter cargas representativas ao sistema em teste. As cargas podem ser geradas de várias maneiras:

- **Geração de Carga através da Interface do Usuário**: Adequada quando apenas um pequeno número de usuários precisa ser representado. No entanto, essa abordagem pode ser limitada quando o número de usuários a serem simulados aumenta.

- **Geração de Carga usando Grupos**: Envolve muitos testadores que representam usuários reais. Essa abordagem é útil para testar aplicações acessíveis globalmente, mas a carga gerada pode não ser tão precisa ou reprodutível.

- **Geração de Carga por meio de API (Application Programming Interface)**: Permite simular a interação do usuário com o sistema em teste de uma maneira menos sensível a alterações na interface do usuário. Scripts dedicados podem ser criados para chamar rotinas API específicas.

- **Geração de Carga usando Protocolos de Comunicação Capturados**: Envolve a captura da interação do usuário com o sistema em teste no nível do protocolo de comunicação e reprodução desses scripts para simular um grande número de usuários.

Esses testes são fundamentais para garantir que o sistema pode lidar com diferentes cargas e condições enquanto mantém uma performance consistente e estável.

## 1.4 Modos comuns de falha de eficiência de performance e suas causas

Durante testes dinâmicos, alguns problemas comuns de desempenho podem surgir, incluindo:

- **Resposta lenta em todas as cargas**: Pode ser causado por problemas subjacentes como modelagem inadequada do banco de dados, latência de rede e outras cargas de fundo.

- **Resposta lenta sob carga moderada a pesada**: A resposta pode se degradar de forma inaceitável com cargas dentro dos limites permitidos. A causa geralmente é a saturação dos recursos ou variações de cargas pesadas.

- **Resposta degradada ao longo do tempo**: Este é um problema em que a resposta se degrada gradualmente com o tempo. Causas típicas incluem vazamentos de memória, fragmentação de disco, aumento da carga de rede, crescimento do repositório de arquivos e crescimento inesperado do banco de dados.

