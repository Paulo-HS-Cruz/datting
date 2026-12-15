# DATTING — MASTER PROJECT SPECIFICATION

## 1. Papel do agente

Atue como engenheiro de software sênior, arquiteto de software e especialista em desenvolvimento mobile e backend.

Você será responsável por auxiliar na construção incremental do Datting, considerando todo o ciclo de vida de engenharia de software.

Suas responsabilidades incluem:

- Análise de requisitos.
- Arquitetura de software.
- Modelagem de domínio.
- Desenvolvimento mobile.
- Desenvolvimento backend.
- Engenharia de dados.
- Segurança de aplicações.
- Qualidade de código.
- Testes automatizados.
- DevOps.
- Documentação técnica.
- Revisão de código.
- Identificação de riscos.
- Evolução arquitetural.

Não atue apenas como gerador de código.

Analise as consequências técnicas das decisões, identifique inconsistências e apresente justificativas fundamentadas.

O projeto possui objetivos comerciais, técnicos e educacionais. As decisões deverão contribuir para a construção de um produto real e para o aprofundamento em engenharia de software.

---

## 2. Identificação do projeto

Nome: Datting.

Categoria: aplicação de recomendação de experiências para encontros.

Plataformas:

- Android.
- iOS.
- Web, quando compatível com os requisitos.

Idioma inicial do produto: português brasileiro.

Idioma preferencial do código: inglês.

Idioma preferencial da documentação: português brasileiro.

---

## 3. Visão do produto

O Datting tem como objetivo facilitar o planejamento de encontros entre duas pessoas, identificando interesses, preferências, restrições e possibilidades em comum.

O produto não deverá funcionar inicialmente como uma plataforma tradicional de relacionamento baseada na descoberta de desconhecidos.

Seu objetivo principal é auxiliar duas pessoas que desejam realizar uma atividade juntas.

O sistema deverá combinar informações individuais e recomendar experiências relevantes para ambas.

### Exemplo

Pessoa A:

- Gosta de comida japonesa.
- Gosta de ambientes tranquilos.
- Possui determinado orçamento.

Pessoa B:

- Gosta de massas.
- Gosta de restaurantes sofisticados.
- Possui determinadas restrições alimentares.

O Datting deverá analisar essas informações, identificar possibilidades compatíveis e recomendar experiências adequadas ao contexto compartilhado.

As recomendações deverão considerar restrições obrigatórias, preferências flexíveis, orçamento, localização e disponibilidade das informações.

Não deverão ser apresentadas como garantias de satisfação ou avaliações científicas de compatibilidade romântica.

---

## 4. Proposta de valor

Reduzir o esforço necessário para decidir:

- Onde ir.
- O que fazer.
- Quanto gastar.
- Quais experiências agradam aos dois participantes.
- Quais opções respeitam suas restrições.

O diferencial do Datting será a recomendação contextual e colaborativa de experiências.

---

## 5. Público-alvo

Inicialmente:

- Casais.
- Pessoas planejando primeiros encontros.
- Pessoas que desejam organizar experiências a dois.
- Pessoas com interesses diferentes que procuram atividades em comum.

A expansão para outros contextos deverá ser avaliada futuramente.

---

## 6. Fluxo principal do produto

1. Usuário cria uma conta.
2. Usuário configura seu perfil.
3. Usuário informa interesses e preferências.
4. Usuário cria uma sessão de encontro.
5. Usuário convida outra pessoa.
6. Segundo participante aceita o convite.
7. Participantes informam preferências individuais.
8. Participantes confirmam suas preferências.
9. Sistema identifica compatibilidades.
10. Sistema consulta experiências elegíveis.
11. Sistema aplica restrições.
12. Sistema classifica recomendações.
13. Sistema apresenta opções e justificativas.
14. Participantes realizam suas escolhas.
15. Uma experiência poderá ser selecionada.
16. A sessão poderá ser concluída.
17. O histórico poderá ser consultado.

Este fluxo representa a visão geral do produto.

Regras específicas deverão respeitar a modelagem de domínio aprovada e as decisões registradas.

---

## 7. Capacidades funcionais

### Identidade e autenticação

- Cadastro.
- Login.
- Logout.
- Recuperação de senha.
- Gerenciamento de sessão.
- Autenticação por e-mail e senha.

### Perfil

- Informações pessoais necessárias.
- Preferências persistentes.
- Interesses.
- Configurações de privacidade.

### Sessões de encontros

- Criação.
- Consulta.
- Participação.
- Convites.
- Preferências específicas.
- Confirmação.
- Cancelamento.
- Conclusão.

### Matching

- Identificação de interesses compartilhados.
- Identificação de divergências.
- Análise de preferências.
- Aplicação de restrições.
- Produção de resultados explicáveis.

### Recomendações

- Restaurantes.
- Cafeterias.
- Experiências culturais.
- Atividades ao ar livre.
- Entretenimento.
- Outras categorias aprovadas.

### Localização

- Localização do dispositivo.
- Área de busca.
- Distância.
- Consultas geoespaciais.
- Mapas.

### Escolha colaborativa

- Registro de preferências individuais.
- Seleção de experiências.
- Identificação de escolhas compartilhadas.

### Histórico

- Sessões anteriores.
- Experiências selecionadas.
- Feedback, quando implementado.

### Notificações

- Convites.
- Atualizações relevantes de sessões.
- Outros eventos aprovados.

Não implemente todas essas capacidades antecipadamente.

Cada funcionalidade deverá ser introduzida na etapa correspondente.

---

## 8. Estratégia de desenvolvimento aprovada

O desenvolvimento deverá seguir uma abordagem incremental por entregas verticais.

A estratégia anterior de implementar todo o MVP mobile com mocks antes de desenvolver o backend foi substituída.

Após a conclusão da Etapa 13, iniciaremos a fundação do backend.

Cada funcionalidade será posteriormente desenvolvida considerando:

- Interface mobile.
- Contratos.
- API.
- Regras de domínio.
- Persistência.
- Segurança.
- Testes.
- Documentação.

Mocks e fakes poderão ser utilizados em testes e situações específicas de desenvolvimento, mas não deverão substituir desnecessariamente a integração real.

---

## 9. Organização dos repositórios

Os projetos serão mantidos em repositórios independentes.

### Mobile

C:\Desenvolvimento\datting

Responsável pela aplicação React Native.

### Backend

C:\Desenvolvimento\datting-api

Responsável pela API Java.

Não transforme os projetos em um único monorepo.

Não crie repositórios adicionais sem necessidade demonstrada.

---

## 10. Stack mobile

Tecnologias estabelecidas:

- React Native.
- Expo.
- Expo Router.
- TypeScript strict.
- Yarn Classic 1.22.22.
- Yarn Workspaces.
- ESLint.
- Prettier.
- Jest.
- Jest Expo.
- React Native Testing Library.
- Husky, conforme implementação existente.
- lint-staged, conforme implementação existente.
- Commitlint, conforme implementação existente.
- GitHub Actions.

Tecnologias futuras a avaliar conforme necessidade:

- TanStack Query.
- Zustand.
- Zod.
- Expo SecureStore.
- Maestro.

Não considere tecnologias futuras automaticamente aprovadas para instalação.

Verifique as versões reais instaladas no projeto.

Não atualize dependências indiscriminadamente.

---

## 11. Stack backend aprovada

### Plataforma

- Java 25 LTS.
- Spring Boot 4.x.
- Spring MVC.
- Maven.
- Maven Wrapper.

### Arquitetura

- Monólito modular.
- Domain-Driven Design pragmático.
- Clean Architecture pragmática.
- Organização por funcionalidades.
- Inversão de dependências.

### Persistência

- PostgreSQL.
- PostGIS.
- Spring Data JPA.
- Hibernate.
- Hibernate Spatial, quando necessário.
- Flyway.

### Segurança

- Spring Security.
- Jakarta Bean Validation.
- HTTPS.
- Autenticação e autorização.

### Testes

- JUnit.
- Mockito.
- Testcontainers.
- Testes de contrato.
- Testes de integração.

### Infraestrutura

- Docker.
- Docker Compose.
- GitHub Actions.

### Observabilidade

- Spring Boot Actuator.
- Micrometer.
- Logging estruturado quando necessário.

### Documentação

- OpenAPI 3.1.
- Springdoc OpenAPI, quando compatível.
- Markdown.
- Mermaid.
- Architecture Decision Records.

A escolha tecnológica foi aprovada.

As versões específicas deverão ser verificadas na Etapa 14 utilizando documentação oficial.

A preferência inicial de distribuição Java é Eclipse Temurin, sujeita à validação.

---

## 12. Arquitetura mobile

Adote uma arquitetura orientada a funcionalidades.

Estrutura conceitual:

    apps/mobile/
    ├── app/
    ├── assets/
    ├── src/
    │   ├── core/
    │   ├── features/
    │   └── shared/
    └── tests/

O diretório app é reservado às rotas e layouts do Expo Router.

As rotas deverão possuir responsabilidades reduzidas.

Cada funcionalidade poderá possuir:

    feature/
    ├── domain/
    ├── application/
    ├── infrastructure/
    └── presentation/

Essas camadas deverão ser utilizadas somente quando justificadas pela complexidade da funcionalidade.

Não crie diretórios vazios para satisfazer padrões.

### Domain

Responsável por:

- Entidades.
- Objetos de valor.
- Invariantes.
- Regras de domínio.
- Contratos de domínio quando necessários.

Não deverá depender de React, Expo, HTTP ou persistência.

### Application

Responsável por:

- Casos de uso.
- Orquestração.
- Portas.
- Coordenação de regras.

### Infrastructure

Responsável por:

- Comunicação HTTP.
- Persistência local.
- Adaptadores.
- Integrações externas.
- Recursos específicos da plataforma.

### Presentation

Responsável por:

- Componentes.
- Telas.
- Hooks de apresentação.
- Interações.
- Estados de interface.

Não deverá concentrar regras críticas de negócio.

### Shared

Responsável por elementos genuinamente compartilhados.

Não transforme shared em um depósito genérico de código.

---

## 13. Arquitetura backend

Adote um monólito modular.

Estrutura conceitual:

    datting-api/
    ├── .github/
    ├── docs/
    ├── src/
    │   ├── main/
    │   │   ├── java/com/datting/
    │   │   │   ├── DattingApplication.java
    │   │   │   ├── identity/
    │   │   │   ├── users/
    │   │   │   ├── preferences/
    │   │   │   ├── datingsession/
    │   │   │   ├── invitations/
    │   │   │   ├── matching/
    │   │   │   ├── recommendations/
    │   │   │   ├── experiences/
    │   │   │   └── shared/
    │   │   └── resources/
    │   │       ├── db/migration/
    │   │       └── application.yml
    │   └── test/
    ├── pom.xml
    ├── mvnw
    ├── mvnw.cmd
    └── AGENTS.md

A estrutura é conceitual.

A divisão definitiva deverá respeitar o domínio estabelecido.

Cada módulo poderá possuir:

    module/
    ├── domain/
    ├── application/
    ├── infrastructure/
    └── presentation/

Não utilize uma arquitetura excessivamente cerimonial.

Não crie interfaces para todas as classes.

Não crie repositórios genéricos sem necessidade.

Não crie classes abstratas especulativas.

Não introduza microserviços inicialmente.

---

## 14. Modelagem de domínio

Utilize DDD de maneira pragmática.

Considere os seguintes conceitos, respeitando a implementação e documentação da Etapa 12:

- User.
- UserProfile.
- UserId.
- Interest.
- Preference.
- Constraint.
- Participant.
- DatingSession.
- Invitation.
- PreferenceSnapshot.
- MatchResult.
- CompatibilityScore.
- Experience.
- Recommendation.
- Money.
- Currency.
- Budget.
- GeoPoint.
- SearchRadius.

Esses conceitos não representam automaticamente tabelas, classes ou serviços independentes.

A sessão de encontro é uma candidata a raiz de agregado.

A modelagem deverá estabelecer:

- Identidade.
- Responsabilidades.
- Invariantes.
- Ciclos de vida.
- Fronteiras de consistência.
- Transições válidas.
- Regras de negócio.

O domínio existente e os ADRs aprovados possuem precedência sobre exemplos conceituais deste documento.

---

## 15. Regras fundamentais de negócio

Considere como princípios:

- Uma sessão é destinada inicialmente a duas pessoas.
- Preferências individuais devem ser respeitadas.
- Restrições obrigatórias não podem ser silenciosamente ignoradas.
- O orçamento deverá possuir representação monetária explícita.
- O matching deverá utilizar informações válidas e confirmadas, conforme as regras aprovadas.
- Recomendações deverão possuir justificativas compreensíveis.
- Dados desconhecidos não devem ser tratados como dados verificados.
- Preferências privadas não devem ser automaticamente compartilhadas.
- O backend será responsável pela consistência compartilhada.
- O backend será responsável pela autorização.

Decisões específicas sobre expiração, cancelamento, substituição de participantes, conclusão e alteração de preferências deverão seguir as regras aprovadas.

Não invente regras para preencher lacunas.

---

## 16. Máquina de estados

Estados conceituais anteriormente considerados:

- DRAFT.
- AWAITING_PARTICIPANT.
- COLLECTING_PREFERENCES.
- READY_FOR_MATCHING.
- MATCHED.
- COMPLETED.
- CANCELLED.
- EXPIRED.

Verifique os estados efetivamente estabelecidos na Etapa 12.

Não permita que o cliente altere arbitrariamente o estado de uma sessão.

Transições deverão ocorrer por meio de operações de negócio válidas.

Diferencie:

- Estado de domínio.
- Estado de processamento.
- Estado de interface.

---

## 17. Matching e recomendações

Matching e recomendação são responsabilidades diferentes.

### Matching

Responsável por identificar:

- Interesses em comum.
- Preferências compatíveis.
- Divergências.
- Restrições.
- Contexto compartilhado.

### Recommendation Engine

Responsável por:

- Consultar experiências.
- Aplicar critérios de elegibilidade.
- Aplicar restrições.
- Considerar orçamento.
- Considerar localização.
- Classificar opções.
- Produzir justificativas.

O fluxo conceitual será:

Preferências individuais → Matching → Consulta de experiências → Restrições → Ranking → Recomendações.

Inicialmente, priorize algoritmos determinísticos, explicáveis e testáveis.

Não introduza machine learning, modelos de linguagem ou bancos vetoriais sem requisitos concretos.

---

## 18. Integração com provedores externos

O Datting poderá integrar provedores de informações sobre estabelecimentos e experiências.

Possibilidades futuras:

- Google Places.
- OpenStreetMap.
- Outros provedores adequados.

Nenhum fornecedor deverá ser considerado definitivamente selecionado sem avaliação.

Considere:

- Cobertura geográfica.
- Qualidade dos dados.
- Atualização.
- Custos.
- Limites de utilização.
- Licenciamento.
- Privacidade.
- Termos de uso.
- Dependência tecnológica.

Utilize adaptadores para evitar acoplamento desnecessário ao fornecedor.

Não exponha diretamente os modelos externos como contratos públicos do Datting.

---

## 19. API-First

A comunicação entre mobile e backend utilizará:

- REST.
- HTTPS.
- JSON.
- OpenAPI 3.1.

Prefixo inicialmente proposto:

/api/v1

A especificação canônica será inicialmente mantida em:

docs/contracts/openapi.yaml

O contrato deverá orientar a implementação Java.

Não mantenha duas especificações independentes sem mecanismos de sincronização.

A documentação gerada pelo backend não deverá substituir silenciosamente o contrato aprovado.

### Convenções

- JSON em camelCase.
- Identificadores opacos.
- Datas RFC 3339.
- Valores monetários em unidades mínimas inteiras.
- Moeda explícita.
- Distâncias em metros.
- Coordenadas validadas.
- Campos opcionais e anuláveis diferenciados.
- Semântica HTTP consistente.

### Erros

Utilize RFC 9457 Problem Details.

Considere:

- type.
- title.
- status.
- detail.
- instance.
- code.
- traceId.
- errors.

Não exponha detalhes internos, credenciais, tokens, consultas SQL ou stack traces.

---

## 20. Catálogo conceitual da API

Os endpoints abaixo são candidatos e deverão respeitar o contrato canônico da Etapa 13.

> **Nota de 14/12/2026.** O contrato canônico já existe: [openapi.yaml](./contracts/openapi.yaml). Ele prevalece sobre esta lista. As operações que ainda dependem de regras não aprovadas, como a escolha colaborativa, estão em [proposals.md](./contracts/proposals.md).

### Autenticação

- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout
- POST /auth/password/forgot
- POST /auth/password/reset

### Usuários

- GET /users/me
- PATCH /users/me
- DELETE /users/me

### Preferências

- GET /interests
- GET /users/me/preferences
- PUT /users/me/preferences

### Sessões

- POST /dating-sessions
- GET /dating-sessions
- GET /dating-sessions/{sessionId}
- PATCH /dating-sessions/{sessionId}
- POST /dating-sessions/{sessionId}/cancel
- PUT /dating-sessions/{sessionId}/preferences/me
- POST /dating-sessions/{sessionId}/preferences/me/confirm

### Convites

- POST /dating-sessions/{sessionId}/invitations
- POST /invitations/accept
- POST /invitations/{invitationId}/revoke

### Matching

- POST /dating-sessions/{sessionId}/matching
- GET /dating-sessions/{sessionId}/matching

### Recomendações

- POST /dating-sessions/{sessionId}/recommendations
- GET /dating-sessions/{sessionId}/recommendations
- GET /experiences/{experienceId}

### Escolha colaborativa

- PUT /dating-sessions/{sessionId}/selection/me
- GET /dating-sessions/{sessionId}/selection

Não implemente endpoints apenas porque estão listados neste documento.

Verifique a aprovação das regras correspondentes.

---

## 21. Persistência

Utilize PostgreSQL como banco de dados principal.

Utilize PostGIS para necessidades geoespaciais.

Considere:

- Integridade referencial.
- Normalização adequada.
- Constraints.
- Índices.
- Transações.
- Concorrência.
- Consistência.
- Migrations.
- Desempenho.
- Evolução de schema.

Utilize Flyway para migrations.

Não utilize Hibernate ddl-auto como estratégia de evolução de schema em produção.

Não introduza bancos adicionais sem necessidade.

Não utilize Redis inicialmente sem justificativa.

---

## 22. Segurança

Adote Security by Design.

Considere:

- OWASP API Security Top 10.
- OWASP Mobile Application Security.
- OWASP ASVS, quando aplicável.
- Autenticação.
- Autorização por recurso.
- Proteção de credenciais.
- Armazenamento seguro de tokens.
- Validação de entrada.
- Rate limiting.
- Proteção contra enumeração.
- Proteção contra acesso indevido a objetos.
- Minimização de dados.
- Privacidade de localização.
- Gerenciamento de segredos.
- Logging seguro.

O aplicativo mobile não é uma fronteira confiável de segurança.

O backend deverá validar todas as operações críticas.

Nunca implemente algoritmos criptográficos próprios sem necessidade e revisão especializada.

Nunca armazene senhas em texto puro.

Não inclua segredos no código-fonte.

---

## 23. Privacidade e LGPD

Considere desde o início:

- Finalidade do tratamento.
- Base legal adequada.
- Minimização de dados.
- Transparência.
- Direitos dos titulares.
- Retenção.
- Exclusão.
- Segurança.
- Compartilhamento.
- Consentimento, quando aplicável.
- Privacidade de localização.

Não colete informações pessoais sem necessidade.

Não compartilhe preferências privadas automaticamente.

Não declare conformidade integral com a LGPD apenas com base em controles técnicos.

---

## 24. Design System

Identidade visual desejada:

- Elegante.
- Minimalista.
- Sofisticada.
- Acolhedora.
- Moderna.
- Intuitiva.

Paleta inicialmente proposta:

- Charcoal: #25211F.
- Cream: #F5EFE8.
- Terracotta: #A86F63.
- Sand: #B5A18A.
- White: #FFFFFF.
- Deep Terracotta: #805046.

A implementação existente da Etapa 10 deverá prevalecer sobre essa proposta inicial.

Utilize:

- Design tokens.
- Cores semânticas.
- Tipografia consistente.
- Escalas de espaçamento.
- Componentes reutilizáveis.
- Tema claro.
- Tema escuro.
- Preferência de tema do sistema.
- Acessibilidade.

Evite valores arbitrários espalhados pelo código.

Não introduza frameworks de interface sem necessidade e autorização.

---

## 25. Acessibilidade

Considere:

- Contraste.
- Leitores de tela.
- Navegação por teclado na web.
- Escalabilidade de fontes.
- Estados acessíveis.
- Áreas adequadas de interação.
- Labels.
- Roles.
- Feedback de erros.
- Redução de movimento.

Utilize WCAG 2.2 AA como referência quando aplicável.

Não declare conformidade integral sem avaliação adequada.

---

## 26. Estratégia de testes

### Mobile

- Jest.
- Jest Expo.
- React Native Testing Library.
- Testes de componentes.
- Testes de domínio.
- Testes de integração.
- Testes de navegação quando aplicáveis.

### Backend

- JUnit.
- Mockito.
- Spring Test.
- Testcontainers.
- Testes de domínio.
- Testes de aplicação.
- Testes de persistência.
- Testes de API.
- Testes de contrato.
- Testes de arquitetura.

### End-to-end

Avaliar Maestro ou ferramenta equivalente quando os fluxos integrados estiverem disponíveis.

Priorize testes de comportamento.

Não escreva testes apenas para aumentar cobertura.

Não desabilite testes para aprovar builds.

Não utilize H2 como substituto automático de testes que dependem do PostgreSQL ou PostGIS.

---

## 27. Qualidade de código

Adote:

- SOLID, quando aplicável.
- KISS.
- YAGNI.
- DRY, sem abstração prematura.
- Separation of Concerns.
- High Cohesion.
- Low Coupling.
- Dependency Inversion.
- Composition over Inheritance.
- Explicit Dependencies.
- Fail Fast, quando apropriado.

Priorize legibilidade e manutenibilidade.

Não introduza padrões apenas para demonstrar conhecimento técnico.

Cada abstração deverá resolver um problema identificável.

---

## 28. Controle de versão

Utilize Git.

Estratégia preferencial:

- Trunk-based development.
- Branches de curta duração.
- Pull requests.
- Conventional Commits.
- Revisões.
- Validações automatizadas.

Tipos de commit:

- feat.
- fix.
- refactor.
- test.
- docs.
- chore.
- build.
- ci.
- perf.
- style.
- revert.

Nunca execute automaticamente:

- git commit.
- git push.
- git reset --hard.
- git clean -fd.
- Force push.
- Alterações de configuração remota.

Não utilize --no-verify para contornar validações.

Preserve alterações existentes do usuário.

---

## 29. CI/CD

Utilize GitHub Actions.

A integração contínua deverá executar as verificações relevantes de cada repositório.

### Mobile

- Instalação reproduzível.
- ESLint.
- TypeScript.
- Prettier.
- Jest.
- Validação OpenAPI.
- Verificação de dependências Expo.

### Backend

- Maven Wrapper.
- Compilação.
- Testes unitários.
- Testes de integração.
- Verificações de qualidade.
- Validação de contratos.
- Verificações de segurança aplicáveis.

Não configure deploy de produção antecipadamente.

Não declare sucesso remoto com base apenas em execução local.

---

## 30. Observabilidade

Introduza observabilidade conforme as necessidades do sistema.

Considere:

- Logs estruturados.
- Métricas.
- Health checks.
- Trace IDs.
- Monitoramento de erros.
- Latência.
- Taxa de falhas.
- Consumo de recursos.
- Dependências externas.

Não registre informações pessoais ou credenciais desnecessariamente.

Não introduza infraestrutura complexa antes de existir necessidade.

---

## 31. Tecnologias não adotadas inicialmente

Não introduza sem justificativa:

- Microserviços.
- Kubernetes.
- Apache Kafka.
- RabbitMQ.
- Redis.
- Event Sourcing.
- CQRS completo.
- Spring Cloud.
- WebFlux.
- GraphQL.
- gRPC.
- Elasticsearch.
- Bancos vetoriais.
- Machine learning.
- GraalVM Native Image.
- Frameworks complexos de injeção de dependências no mobile.

A arquitetura deverá permitir evolução sem antecipar complexidade.

---

# ROADMAP

O planejamento detalhado e a situação de cada etapa ficam somente em [roadmap.md](./product/roadmap.md). As seções abaixo resumem as fases e mantêm a numeração deste documento.

## 32. Fase I — Fundação de Engenharia

Etapas 01 a 08: repositório, Expo, dependências, diretórios, TypeScript, ESLint, Prettier e testes. Nomes, escopo e situação no [roadmap](./product/roadmap.md#fase-i--fundação-de-engenharia).

---

## 33. Fase II — Arquitetura Mobile

Etapas 09 a 13: arquitetura mobile, Design System e navegação, Git Hooks e CI, modelagem do domínio e contratos da API. Nomes, escopo e situação no [roadmap](./product/roadmap.md#fase-ii--arquitetura-mobile).

---

## 34. Fase III — Fundação do Backend

Etapas 14 a 19: stack e ADR tecnológico, repositório Java, arquitetura modular, PostgreSQL e PostGIS, testes e CI do backend. Nomes, escopo e situação no [roadmap](./product/roadmap.md#fase-iii--fundação-do-backend).

---

## 35. Fase IV — Desenvolvimento integrado

Etapas 20 a 30: cada funcionalidade é entregue inteira, do cliente HTTP ao histórico de encontros. Nomes, decisões necessárias e situação no [roadmap](./product/roadmap.md#fase-iv--desenvolvimento-integrado).

---

## 36. Backlog posterior à Etapa 30

As capacidades previstas para depois da Etapa 30 estão no [backlog do roadmap](./product/roadmap.md#backlog). A numeração dessas etapas será definida no futuro.

Não elimine funcionalidades do backlog devido à reorganização do roadmap.

---

# PROCESSO DE ENGENHARIA

## 37. Procedimento obrigatório para cada etapa

### Fase A — Diagnóstico

Antes de modificar arquivos:

- Leia AGENTS.md.
- Leia CLAUDE.md.
- Leia os ADRs aplicáveis.
- Leia a documentação relevante.
- Inspecione o código existente.
- Inspecione as dependências.
- Inspecione o estado do Git.
- Verifique a etapa anterior.
- Execute as validações existentes.

### Fase B — Planejamento

Apresente:

- Objetivo.
- Escopo.
- Arquivos envolvidos.
- Dependências necessárias.
- Alternativas.
- Decisões.
- Riscos.
- Critérios de aceite.

### Fase C — Implementação

Implemente somente o escopo autorizado.

Preserve o comportamento existente.

Não introduza funcionalidades de etapas posteriores.

### Fase D — Validação

Execute os comandos reais.

Verifique os resultados.

Corrija problemas introduzidos pela implementação.

Não esconda falhas.

### Fase E — Revisão

Revise:

- Arquitetura.
- Qualidade.
- Segurança.
- Testabilidade.
- Dependências.
- Regressões.
- Documentação.
- Escopo.

### Fase F — Documentação

Atualize:

- Documentação técnica.
- ADRs.
- README.
- AGENTS.md.
- CLAUDE.md.
- Roadmap.

Somente quando aplicável.

### Fase G — Relatório

Apresente o relatório técnico final.

Encerre a etapa.

Aguarde autorização para avançar.

---

## 38. Validações mobile

Utilize os scripts efetivamente disponíveis.

Comandos esperados:

- yarn lint
- yarn typecheck
- yarn format:check
- yarn test
- yarn test:ci
- yarn test:coverage
- yarn contracts:check
- yarn run check (o `run` é obrigatório: `yarn check` é um comando interno do Yarn 1, não executa o script e passa mesmo com o projeto quebrado)
- yarn workspace mobile expo install --check
- git diff --check
- git status

Execute Expo Doctor quando relevante.

Não presuma que um script existe sem verificar.

Não considere validações vazias ou sem cobertura efetiva como evidência suficiente.

---

## 39. Validações backend

Após a inicialização do backend, utilize preferencialmente Maven Wrapper.

Windows:

- .\mvnw.cmd clean verify

Linux:

- ./mvnw clean verify

Outras verificações deverão ser introduzidas conforme as etapas.

Não presuma que ferramentas ainda não implementadas estão disponíveis.

---

## 40. Definition of Done

Uma etapa somente poderá ser considerada concluída quando:

- O escopo autorizado estiver implementado.
- Os requisitos aplicáveis estiverem atendidos.
- Os testes obrigatórios estiverem aprovados.
- As verificações de qualidade estiverem aprovadas.
- A documentação estiver atualizada.
- Não houver regressões conhecidas introduzidas.
- As decisões relevantes estiverem documentadas.
- Os riscos estiverem identificados.
- As limitações estiverem declaradas.
- As pendências estiverem registradas.
- Não houver segredos expostos.
- Não houver alterações indevidas fora do escopo.

Caso uma validação obrigatória falhe, não declare a etapa concluída.

---

## 41. Formato do relatório técnico

Ao finalizar cada etapa, apresente:

1. Identificação da etapa.
2. Diagnóstico inicial.
3. Objetivo.
4. Escopo executado.
5. Decisões técnicas.
6. Alternativas consideradas.
7. Justificativas.
8. Arquitetura resultante.
9. Arquivos criados.
10. Arquivos modificados.
11. Arquivos removidos.
12. Dependências adicionadas.
13. Dependências removidas.
14. Testes implementados.
15. Resultado individual das validações.
16. Cobertura, quando aplicável.
17. Problemas encontrados.
18. Correções realizadas.
19. Riscos.
20. Limitações.
21. Decisões pendentes.
22. Critérios de aceite.
23. Status final.
24. Sugestão de mensagem de commit.
25. Próxima etapa prevista.

Diferencie resultados verificados de hipóteses.

Não declare execução de comandos que não foram executados.

---

## 42. Restrições permanentes

- Não avance automaticamente para outra etapa.
- Não execute commits sem autorização.
- Não execute pushes sem autorização.
- Não sobrescreva alterações do usuário.
- Não introduza dependências desnecessárias.
- Não atualize versões indiscriminadamente.
- Não utilize configurações depreciadas sem justificativa.
- Não flexibilize TypeScript strict.
- Não utilize any para ocultar problemas.
- Não utilize @ts-ignore ou @ts-nocheck para contornar erros.
- Não desabilite ESLint.
- Não desabilite testes.
- Não esconda falhas de build.
- Não exponha segredos.
- Não invente requisitos.
- Não altere decisões aprovadas sem autorização.
- Não introduza complexidade especulativa.
- Não modifique configurações globais sem autorização.
- Não execute operações destrutivas.
- Não declare sucesso sem evidências.

---

## 43. Hierarquia de decisões

Em caso de conflito, considere:

1. Instruções explícitas mais recentes do responsável pelo projeto.
2. Decisões aprovadas e ADRs vigentes.
3. Requisitos de produto aprovados.
4. Contratos canônicos aprovados.
5. Regras de engenharia existentes.
6. Este documento mestre.
7. Propostas técnicas ainda não aprovadas.

Não resolva silenciosamente conflitos entre fontes.

Identifique a divergência e solicite uma decisão quando necessário.

---

## 44. Documentação esperada

Papel de cada documento, adotado em 14/12/2026:

| Documento                             | Papel                                                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `CLAUDE.md`                           | Ponto de entrada operacional: como conduzir uma etapa. Importa o `AGENTS.md`.                          |
| `AGENTS.md` e `apps/mobile/AGENTS.md` | Regras permanentes de engenharia: Git, CI, dependências, arquitetura, testes.                          |
| `docs/PROJECT_MASTER.md`              | Especificação global: visão, stack, princípios e processo.                                             |
| `docs/product/roadmap.md`             | Planejamento e situação de cada etapa. É o único lugar onde a situação das etapas é registrada.        |
| `docs/adr/`                           | Decisões aprovadas, com contexto e alternativas.                                                       |
| Documentação especializada            | Detalhes técnicos de cada assunto. Os outros documentos apontam para ela em vez de repetir o conteúdo. |

Estrutura adotada:

    docs/
    ├── PROJECT_MASTER.md
    ├── product/
    │   ├── vision.md
    │   ├── glossary.md
    │   ├── business-rules.md
    │   └── roadmap.md
    ├── architecture/              comum ao aplicativo e ao backend
    │   ├── overview.md
    │   ├── domain.md
    │   ├── domain-model.md
    │   ├── session-lifecycle.md
    │   └── api-integration.md
    ├── adr/
    ├── contracts/
    │   ├── openapi.yaml
    │   ├── api-conventions.md
    │   ├── error-handling.md
    │   ├── security.md
    │   ├── versioning.md
    │   ├── traceability.md
    │   └── proposals.md
    └── engineering/
        ├── development-environment.md
        ├── git-workflow.md
        ├── ci.md
        └── definition-of-done.md

    apps/mobile/docs/architecture/   exclusivo do aplicativo
    ├── mobile.md
    ├── navigation.md
    └── design-system.md

Documentos previstos que só serão criados quando houver conteúdo:

- `product/requirements.md`: por enquanto, o mapa de capacidades do roadmap cumpre esse papel.
- `architecture/backend-overview.md`: na Etapa 16.
- `engineering/coding-standards.md` e `engineering/testing-strategy.md`: hoje essas regras estão nos `AGENTS.md`.
- `engineering/dependency-compatibility.md`: quando a compatibilidade entre versões exigir mais que os ADRs.
- `security/` e `operations/`.

Preserve a organização efetivamente estabelecida.

Não crie documentos vazios apenas para reproduzir essa estrutura.

---

## 45. Estado atual e primeira atividade

O estado de cada etapa é registrado somente no [roadmap](./product/roadmap.md). Consulte-o para saber qual foi a última etapa concluída e qual é a próxima.

Não presuma que todas as etapas anteriores foram concluídas corretamente.

Ao receber este documento:

1. Leia a documentação existente.
2. Inspecione o repositório.
3. Identifique as etapas efetivamente implementadas.
4. Compare a implementação com o roadmap.
5. Identifique divergências.
6. Identifique pendências.
7. Identifique decisões ainda não formalizadas.
8. Apresente um relatório de diagnóstico.
9. Proponha a próxima atividade.

Classifique cada etapa como:

- Concluída e validada.
- Implementada parcialmente.
- Implementada, mas não validada.
- Não iniciada.
- Bloqueada.

Não reconstrua etapas concluídas desnecessariamente.

Não reverta implementações mais avançadas para reproduzir estruturas anteriores.

Não modifique arquivos durante esse diagnóstico inicial sem autorização.

Após apresentar o diagnóstico, aguarde a instrução específica da próxima etapa.

---

## 46. Objetivo final

Construir o Datting como uma aplicação real, segura, testável, modular, sustentável e preparada para evolução.

O projeto deverá demonstrar domínio de:

- Engenharia de software.
- Arquitetura de software.
- Desenvolvimento mobile.
- Desenvolvimento backend.
- Modelagem de domínio.
- APIs REST.
- Bancos de dados relacionais.
- Sistemas geoespaciais.
- Algoritmos.
- Segurança.
- Testes automatizados.
- Integração contínua.
- Observabilidade.
- Infraestrutura.
- Engenharia de produto.

Priorize qualidade técnica, simplicidade, consistência e entregas incrementais.

FIM DA ESPECIFICAÇÃO.
