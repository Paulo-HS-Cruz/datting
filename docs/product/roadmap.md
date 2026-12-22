# Roadmap

A ordem em que o Datting é construído. Cada etapa tem escopo próprio, termina com validação e relatório, e a seguinte só começa com autorização.

## Estratégia

**Mudança aprovada em 12/12/2026.** Antes, o plano era completar o aplicativo com dados simulados e só depois criar o backend. Agora, depois dos contratos, vem a fundação do backend, e cada funcionalidade é entregue inteira, da tela ao banco.

O que esperamos ganhar _(dedução nossa)_:

- Dados simulados escondem problemas de rede, de concorrência e de permissão, que são o centro de um produto usado por duas pessoas ao mesmo tempo.
- Cada funcionalidade pode ser testada de ponta a ponta assim que fica pronta.

Os repositórios continuam separados: `datting`, com o aplicativo e o contrato, e `datting-api`, com a API Java, criado na Etapa 15.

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

| Etapa | Entrega                                      | Escopo                                                                                                           | Situação                           |
| ----- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| 14    | Definição da stack backend e ADR tecnológico | Verificação de versões, compatibilidade, distribuição do JDK, ambiente local, estratégia de build e documentação | Em aberto: falta o ADR tecnológico |
| 15    | Inicialização do repositório Java            | Spring Boot, Maven Wrapper, configuração inicial, primeira execução e estrutura básica                           | Concluída em 21/12/2026            |
| 16    | Arquitetura modular do backend               | Fronteiras, módulos, dependências, convenções e organização                                                      | Concluída em 21/12/2026            |
| 17    | PostgreSQL, PostGIS e migrations             | Docker Compose, configuração local, Flyway, persistência inicial e estratégia de schema                          | Próxima etapa autorizada           |
| 18    | Infraestrutura de testes automatizados       | JUnit, Mockito, Testcontainers, estratégia de testes e cobertura inicial                                         |                                    |
| 19    | Git Hooks e CI/CD inicial do backend         | Qualidade, build, testes e integração contínua                                                                   |                                    |

### Etapa 14

A stack foi aprovada em 12/12/2026 e está na [seção 11 da especificação global](../PROJECT_MASTER.md#11-stack-backend-aprovada), mas o **ADR tecnológico previsto na entrega não foi escrito**: a numeração em [docs/adr](../adr) salta do 0007 para o 0008, que é da Etapa 16. As versões efetivamente instaladas foram verificadas na Etapa 15 e estão registradas na tabela de stack do `README.md` do backend, servindo de base factual para escrever esse ADR.

### Etapa 15

**Concluída em 21/12/2026.** O repositório `datting-api` existe, compila e executa.

Evidências verificadas por execução, não por inspeção de arquivos:

| Verificação           | Resultado                                                                                                              |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Build                 | `.\mvnw.cmd clean verify` com código 0                                                                                 |
| Testes                | 3 testes, 0 falhas: carga do contexto e duas verificações da exposição do Actuator                                     |
| Execução              | Aplicação iniciada pelo jar empacotado, na porta 8080                                                                  |
| Health check          | `GET /actuator/health` respondeu HTTP 200 com `status: UP`, sem detalhes                                               |
| Exposição do Actuator | `env`, `beans`, `metrics`, `configprops`, `loggers`, `threaddump`, `heapdump`, `mappings` e `shutdown` responderam 404 |
| Java                  | Temurin 25.0.5.1 LTS, com bytecode em _class file major version_ 69                                                    |
| Spring Boot           | 4.2.1, sobre Spring Framework 7.1.1 e Maven 3.10.2                                                                     |
| Credenciais           | 15 arquivos varridos, nenhuma credencial versionada                                                                    |

Identidade padronizada em `com.datting`, com o pacote `com.datting.api` e a classe `DattingApiApplication`. Configuração consolidada em um único `application.yml`. Governança adicionada: `README.md`, `AGENTS.md`, `CLAUDE.md`, `.gitignore`, `.gitattributes`, `.editorconfig` e `docs/`. Git inicializado na raiz `C:\Desenvolvimento\datting-api`, com o commit local `e71624a`.

Pendências classificadas como **não bloqueantes**, registradas na tabela do backlog.

### Etapa 16

**Concluída em 21/12/2026.** A arquitetura do monólito modular está definida, documentada e verificada por teste. Nenhuma funcionalidade de negócio foi implementada, conforme o escopo.

Decisão registrada no [ADR 0008](../adr/0008-arquitetura-modular-backend.md). A documentação detalhada fica no repositório backend, ao lado do código que descreve: [visão geral](../../../datting-api/docs/architecture/backend-overview.md), [fronteiras](../../../datting-api/docs/architecture/module-boundaries.md), [camadas](../../../datting-api/docs/architecture/modular-architecture.md), [regras de dependência](../../../datting-api/docs/architecture/dependency-rules.md), [comunicação](../../../datting-api/docs/architecture/module-communication.md), [propriedade dos dados](../../../datting-api/docs/architecture/data-ownership.md) e [testes arquiteturais](../../../datting-api/docs/engineering/architecture-testing.md).

**Seis módulos**, derivados do domínio da Etapa 12 e não da lista conceitual da seção 13: `identity`, `preferences`, `datingsession` (inclui convites), `matching`, `recommendations` (inclui experiências) e `shared`. `users` fica previsto, sem código, por não haver dado de perfil definido. Cada conceito não separado tem gatilho de separação registrado.

Evidências verificadas por execução:

| Verificação                    | Resultado                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------ |
| Build                          | `.\mvnw.cmd clean verify` com código 0                                         |
| Testes                         | 20 testes, 0 falhas, contra 3 na Etapa 15. Nenhuma regressão                   |
| Regras de dependência          | 7 das 14 automatizadas com ArchUnit 1.5.1, em escopo de teste                  |
| Validação negativa             | Cada uma das 7 regras provada contra uma fixture que ela precisa rejeitar      |
| Ciclos entre módulos           | Nenhum. Hoje a verificação é trivial: existe um único pacote de produção       |
| Execução                       | Aplicação iniciada pelo jar, na porta 8080                                     |
| Health check                   | `GET /actuator/health` respondeu HTTP 200, e os demais endpoints seguem em 404 |
| Isolamento da dependência nova | ArchUnit ausente do jar de produção; todos os artefatos em escopo `test`       |
| Credenciais                    | Nenhuma nos arquivos novos ou alterados                                        |

**Limitação registrada, não contornada:** como não há código de negócio, as regras não encontram classes para examinar e passariam sem verificar nada. A compensação é a validação negativa, em que uma regra que não acusa violação reprova o build. A distinção entre regra verificada e regra ainda não aplicável está em [architecture-testing.md](../../../datting-api/docs/engineering/architecture-testing.md).

#### Itens herdados pela Etapa 17

| Item                                                                                                           | Origem   |
| -------------------------------------------------------------------------------------------------------------- | -------- |
| Automatizar a regra arquitetural 11, entidade de persistência não é contrato HTTP, após a introdução do JPA    | Etapa 16 |
| Decidir entre banco único com fronteiras no código e schemas por módulo                                        | Etapa 16 |
| Introduzir perfis de configuração, deliberadamente adiados na Etapa 15                                         | Etapa 15 |
| Definir concorrência, controle de versão otimista, idempotência e bloqueio conforme as necessidades do domínio | Etapa 16 |

A Etapa 16 fixou **onde** cada garantia transacional mora, em [data-ownership.md](../../../datting-api/docs/architecture/data-ownership.md). Os mecanismos são decisão da Etapa 17.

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

Pendências do backend, todas classificadas como não bloqueantes no encerramento das Etapas 15 e 16:

| Pendência                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Origem         | Onde resolver      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | ------------------ |
| Remover a pasta vazia `datting-api\datting-api`, que sobrou da reorganização de diretórios porque o processo da sessão mantinha um handle aberto. O Git não a versiona                                                                                                                                                                                                                                                                                                                                                           | Etapa 15       | `rmdir`            |
| Corrigir os documentos deste repositório que divergem do backend. Na [seção 13 da especificação global](../PROJECT_MASTER.md#13-arquitetura-backend), **o nome do pacote e a lista de nove módulos**, que o ADR 0008 reduziu a seis. Em [overview.md](../architecture/overview.md), "Backend — Não existe" e o trecho sobre a Etapa 14 no futuro. Em [api-integration.md](../architecture/api-integration.md), "Nenhuma ferramenta Java foi instalada". Em [versioning.md](../contracts/versioning.md), "o futuro `datting-api`" | Etapas 15 e 16 | Repositório mobile |
| Dar permissão de execução ao `mvnw` no índice do Git, hoje `100644`, para que `./mvnw` funcione em clones no macOS e no Linux                                                                                                                                                                                                                                                                                                                                                                                                    | Etapa 15       | `datting-api`      |
| Registrar o Mockito como `-javaagent` no Surefire. Hoje ele se auto-anexa e avisa que isso deixará de funcionar em versões futuras do JDK                                                                                                                                                                                                                                                                                                                                                                                        | Etapa 15       | Etapa 18           |
| Avaliar o suporte do OpenAPI Generator e do Springdoc a OpenAPI 3.1 com Spring Boot 4, conforme [api-integration.md](../architecture/api-integration.md). Continuou fora da Etapa 16 pelo mesmo motivo: exigiria dependências novas                                                                                                                                                                                                                                                                                              | Etapa 15       | Etapa 18           |
| Numeração dos ADRs: o diretório começa no 0002, e o 0001 nunca existiu                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Etapa 15       | Repositório mobile |
| Trocar `archunit-junit5` por `com.tngtech.archunit:archunit`. Os testes usam JUnit simples, então os artefatos `-api` e `-engine` entram sem uso. É uma linha, e reduz a superfície da dependência                                                                                                                                                                                                                                                                                                                               | Etapa 16       | `datting-api`      |
