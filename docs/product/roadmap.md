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

| Etapa   | Entrega                                                                                 |
| ------- | --------------------------------------------------------------------------------------- |
| 01 a 05 | Fundação do repositório e do aplicativo. Os nomes originais não estão registrados aqui. |
| 06      | ESLint                                                                                  |
| 07      | Prettier e padronização do ambiente                                                     |
| 08      | Infraestrutura de testes automatizados                                                  |

## Fase II — Arquitetura Mobile

| Etapa | Entrega                        | Situação                                                           |
| ----- | ------------------------------ | ------------------------------------------------------------------ |
| 09    | Arquitetura de software mobile | Concluída                                                          |
| 10    | Design System e navegação      | Concluída                                                          |
| 11    | Git Hooks e CI/CD inicial      | Concluída. O workflow nunca rodou no GitHub, porque não há remoto. |
| 12    | Modelagem do domínio           | Concluída                                                          |
| 13    | Contratos da API               | Concluída                                                          |

## Fase III — Fundação do Backend

A stack está aprovada e resumida em [overview.md](../../apps/mobile/docs/architecture/overview.md#stack-do-backend).

| Etapa | Entrega                                      |
| ----- | -------------------------------------------- |
| 14    | Definição da stack backend e ADR tecnológico |
| 15    | Repositório Java e Spring Boot               |
| 16    | Arquitetura modular do backend               |
| 17    | PostgreSQL, PostGIS e migrations             |
| 18    | Infraestrutura de testes automatizados       |
| 19    | Git Hooks e CI/CD inicial do backend         |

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

## Backlog

As funcionalidades do plano anterior que não aparecem nas fases acima continuam previstas. **A lista delas não está neste repositório** e precisa ser trazida para cá. A mudança de estratégia não eliminou nenhum requisito.

Pendências técnicas das etapas concluídas:

| Pendência                                                              | Origem   |
| ---------------------------------------------------------------------- | -------- |
| Criar o repositório no GitHub, rodar o CI e proteger a `main`          | Etapa 11 |
| Testar no iOS e com leitores de tela                                   | Etapa 10 |
| Atualizar o Node.js antes do fim do suporte à versão 22, em 30/04/2027 | Etapa 07 |
| Acompanhar os dois alertas do `minimatch`                              | Etapa 11 |
