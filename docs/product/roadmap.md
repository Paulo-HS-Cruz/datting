# Roadmap

A ordem em que o Datting é construído. Cada etapa tem escopo próprio, termina com validação e relatório, e a seguinte só começa com autorização.

## Estratégia

**Mudança aprovada em 12/12/2026.** Antes, o plano era completar o aplicativo com dados simulados e só depois criar o backend. Agora, depois dos contratos, vem a fundação do backend, e cada funcionalidade é entregue inteira, da tela ao banco.

O que esperamos ganhar _(dedução nossa)_:

- Dados simulados escondem problemas de rede, de concorrência e de permissão, que são o centro de um produto usado por duas pessoas ao mesmo tempo.
- Cada funcionalidade pode ser testada de ponta a ponta assim que fica pronta.

Os repositórios continuam separados: `datting`, com o aplicativo e o contrato, e `datting-api`, que ainda não existe.

## Fase I — Fundação de Engenharia

Concluída.

| Etapa | Entrega                                |
| ----- | -------------------------------------- |
| 01    | Repositório e Yarn Workspaces          |
| 02    | Expo e React Native                    |
| 03    | Validação das dependências             |
| 04    | Organização inicial dos diretórios     |
| 05    | TypeScript strict e aliases            |
| 06    | ESLint                                 |
| 07    | Prettier e padronização de arquivos    |
| 08    | Infraestrutura de testes automatizados |

## Fase II — Arquitetura Mobile

| Etapa | Entrega                        | Situação                                                                  |
| ----- | ------------------------------ | ------------------------------------------------------------------------- |
| 09    | Arquitetura de software mobile | Concluída                                                                 |
| 10    | Design System e navegação      | Concluída                                                                 |
| 11    | Git Hooks e CI/CD inicial      | Concluída. O CI rodou no GitHub pela primeira vez em 14/12/2026 e passou. |
| 12    | Modelagem do domínio           | Concluída                                                                 |
| 13    | Contratos da API               | Concluída                                                                 |

## Fase III — Fundação do Backend

A stack está aprovada e descrita na [seção 11 da especificação global](../PROJECT_MASTER.md#11-stack-backend-aprovada).

| Etapa | Entrega                                      | Escopo                                                                                                           |
| ----- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| 14    | Definição da stack backend e ADR tecnológico | Verificação de versões, compatibilidade, distribuição do JDK, ambiente local, estratégia de build e documentação |
| 15    | Inicialização do repositório Java            | Spring Boot, Maven Wrapper, configuração inicial, primeira execução e estrutura básica                           |
| 16    | Arquitetura modular do backend               | Fronteiras, módulos, dependências, convenções e organização                                                      |
| 17    | PostgreSQL, PostGIS e migrations             | Docker Compose, configuração local, Flyway, persistência inicial e estratégia de schema                          |
| 18    | Infraestrutura de testes automatizados       | JUnit, Mockito, Testcontainers, estratégia de testes e cobertura inicial                                         |
| 19    | Git Hooks e CI/CD inicial do backend         | Qualidade, build, testes e integração contínua                                                                   |

## Fase IV — Desenvolvimento integrado

A coluna da direita lista o que precisa estar decidido antes de começar. As perguntas estão em [business-rules.md](./business-rules.md#decisões-pendentes).

| Etapa | Entrega                             | Decisões necessárias                                                                 |
| ----- | ----------------------------------- | ------------------------------------------------------------------------------------ |
| 20    | Cliente HTTP mobile                 |                                                                                      |
| 21    | Autenticação e autorização          | DP-011, DP-036 e as [técnicas](../contracts/security.md#decisões-técnicas-pendentes) |
| 22    | Perfil de usuário                   | DP-017, DP-028                                                                       |
| 23    | Interesses e preferências           | DP-027, DP-029, DP-032                                                               |
| 24    | Sessões de encontros                | DP-033                                                                               |
| 25    | Convites e deep links               | DP-034                                                                               |
| 26    | Motor de matching                   | DP-030                                                                               |
| 27    | Integração com provedores de locais |                                                                                      |
| 28    | Motor de recomendações              | DP-031                                                                               |
| 29    | Escolha colaborativa                | DP-035                                                                               |
| 30    | Histórico de encontros              |                                                                                      |

### Onde cada capacidade entra

**Sugestão, ainda não aprovada.** Liga as capacidades da [seção 7 da especificação global](../PROJECT_MASTER.md#7-capacidades-funcionais) às etapas, para que nenhuma fique sem lugar.

| Capacidade                                                                                                 | Etapa                           |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------- |
| Identidade e autenticação                                                                                  | 21                              |
| Perfil: informações pessoais e configurações de privacidade                                                | 22                              |
| Perfil: interesses e preferências persistentes                                                             | 23                              |
| Sessões de encontros: criação, consulta, participação, preferências, confirmação, cancelamento e conclusão | 24                              |
| Convites                                                                                                   | 25                              |
| Matching                                                                                                   | 26                              |
| Recomendações                                                                                              | 27 e 28                         |
| Localização: área de busca, distância e consultas geoespaciais                                             | 27 e 28                         |
| Localização: localização do dispositivo e mapas                                                            | Backlog                         |
| Escolha colaborativa                                                                                       | 29                              |
| Histórico                                                                                                  | 30. O feedback fica no backlog. |
| Notificações                                                                                               | Backlog                         |

## Backlog

As funcionalidades do plano anterior que não aparecem nas fases acima continuam previstas. A mudança de estratégia não eliminou nenhum requisito, e a numeração destas etapas será definida no futuro.

- Localização e mapas
- Detalhes dos estabelecimentos
- Consultas geoespaciais avançadas
- Processamento de orçamento
- Restrições
- Explicabilidade
- Feedback
- Avaliações
- Gerenciamento de estado remoto
- Estados de interface
- Notificações
- Resiliência
- Conectividade
- Segurança
- Privacidade e LGPD
- Testes de integração
- Testes de contrato
- Testes end-to-end
- Performance
- Acessibilidade
- Observabilidade
- Containerização
- Ambientes de execução
- CI/CD de produção
- Builds mobile
- Beta testing
- Publicação
- Métricas de produto
- Evolução contínua

Pendências técnicas das etapas concluídas:

| Pendência                                                                                      | Origem   |
| ---------------------------------------------------------------------------------------------- | -------- |
| Terminar a [configuração do GitHub](../engineering/ci.md#ao-criar-o-repositório): passos 3 a 5 | Etapa 11 |
| Testar no iOS e com leitores de tela                                                           | Etapa 10 |
| Atualizar o Node.js antes do fim do suporte à versão 22, em 30/04/2027                         | Etapa 07 |
| Acompanhar os dois alertas do `minimatch`                                                      | Etapa 11 |
