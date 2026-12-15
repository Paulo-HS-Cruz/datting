# Arquitetura do aplicativo

O código é organizado **por funcionalidade**. Dentro de uma funcionalidade, camadas separam regra de negócio, coordenação, integrações e interface, mas só as camadas necessárias são criadas. O contexto do sistema está em [overview.md](../../../../docs/architecture/overview.md), e os motivos da escolha, no [ADR 0002](../../../../docs/adr/0002-mobile-architecture.md).

## Estrutura

O que existe hoje:

```text
apps/mobile/
  app/                 rotas do Expo Router
  assets/              imagens
  docs/                arquitetura e decisões (ADR)
  src/
    features/
      welcome/         tela de boas-vindas
      dating-session/  regras da sessão de encontro, só `domain`
      preferences/     orçamento, dinheiro e coordenadas, só `domain`
      design-system/   catálogo de componentes, só em desenvolvimento
    shared/
      theme/           tokens e temas do Design System
      ui/              componentes do Design System
      components/      link externo
      hooks/           renderização no servidor
      types/           `Result` e marca de tipos, sem regra de negócio
  tests/               testes das rotas e testes transversais
```

O que será criado quando houver necessidade:

| Diretório                       | Criar quando                                                            |
| ------------------------------- | ----------------------------------------------------------------------- |
| `src/features/<nome>/`          | A primeira tela ou regra da funcionalidade for implementada             |
| `src/features/<nome>/<camada>/` | A funcionalidade tiver código daquela camada                            |
| `src/core/`                     | Houver configuração, composição ou mecanismo usado pelo aplicativo todo |
| `src/shared/utils` e afins      | O segundo uso real aparecer                                             |

Não crie pastas vazias para reservar lugar.

Três temas têm documento próprio: [design-system.md](./design-system.md), [navigation.md](./navigation.md) e o domínio, em [domain.md](../../../../docs/architecture/domain.md).

## Módulos

- **`app/`** define URLs, navegação e layout. Uma rota recebe parâmetros, escolhe a tela e entrega as dependências. Regra de negócio, persistência e HTTP não ficam aqui.
- **`src/features/`** contém o produto. Cada funcionalidade é dona do seu código.
- **`src/shared/`** guarda o que funcionalidades diferentes realmente usam. Se só uma usa, o código mora nela.
- **`src/core/`** guardará dois tipos de código: mecanismos transversais, como configuração, e a **composição**, o único lugar que escolhe implementações concretas.
- **`tests/`** guarda testes que atravessam módulos. Testes de um arquivo ficam ao lado dele.

```mermaid
flowchart TD
  app["app/ (rotas)"] --> core["src/core (composição)"]
  app --> features["src/features"]
  app --> shared["src/shared"]
  core --> features
  core --> shared
  features --> shared
```

As setas indicam quem pode importar quem. Adaptadores de uma funcionalidade também poderão usar mecanismos de `core`, desde que isso não forme um ciclo.

## Camadas de uma funcionalidade

| Camada           | Contém                                                     | Não contém                                    |
| ---------------- | ---------------------------------------------------------- | --------------------------------------------- |
| `domain`         | Entidades, objetos de valor, invariantes e regras puras    | React, React Native, Expo, HTTP, persistência |
| `application`    | Casos de uso, coordenação e portas para serviços externos  | Componentes e implementações concretas        |
| `infrastructure` | Implementações das portas, HTTP, armazenamento, conversões | Interface e regra de negócio                  |
| `presentation`   | Telas, componentes, hooks de interface e estado de tela    | Regra de negócio e HTTP                       |

```mermaid
flowchart TD
  presentation --> application
  presentation --> domain
  infrastructure --> application
  infrastructure --> domain
  application --> domain
```

`presentation` e `infrastructure` nunca se importam. Quem liga as duas é a composição.

**Quantas camadas usar?** Uma tela sem regra própria precisa só de `presentation`. Crie `domain` quando existir uma regra que valha testar sem interface, e `application` com `infrastructure` quando houver um serviço externo a isolar.

## Regras de dependência

| Regra                                                             | Verificada por    |
| ----------------------------------------------------------------- | ----------------- |
| `src/` não importa rotas de `app/`                                | ESLint            |
| `shared` não importa funcionalidades                              | ESLint            |
| As camadas seguem o diagrama acima                                | ESLint            |
| Rotas não importam `infrastructure`                               | ESLint            |
| `domain` e `application` não importam React, React Native ou Expo | ESLint            |
| `domain` e `application` não importam a interface de `shared`     | ESLint            |
| Não há dependência circular                                       | ESLint            |
| Uma funcionalidade usa outra só pelo `index.ts` público dela      | Revisão de código |
| Implementações concretas são escolhidas só em `src/core`          | Revisão de código |

As regras do ESLint estão em [eslint.config.js](../../eslint.config.js) e usam plugins que já vinham com a configuração do Expo. As duas últimas passam para o ESLint quando existirem funcionalidades reais que mostrem o formato certo.

Se uma regra impedir uma evolução legítima, mude a regra e registre o motivo em um ADR. Não use `eslint-disable`.

## Imports

Há um único alias: `@/*` aponta para `src/*`. Expo, Metro, Jest e ESLint leem essa definição do `tsconfig.json`, então ela só existe em um lugar.

- Dentro do mesmo diretório ou da mesma funcionalidade, use caminho relativo.
- Entre módulos, use o alias: `@/shared/ui/Button`.

## Composição de dependências

Dependências são passadas por parâmetro ou por props. Não há framework de injeção. O exemplo abaixo é **conceitual**: não existe no código e não define requisito.

```ts
// src/features/example/application/loadExample.ts
import type { Example } from '../domain/example';

// Porta: o que o caso de uso precisa, sem dizer de onde vem.
export type ExampleSource = { load: (id: string) => Promise<Example> };

export function createLoadExample(remote: ExampleSource, saved: ExampleSource) {
  return async (id: string): Promise<Example> => {
    try {
      return await remote.load(id);
    } catch {
      return saved.load(id);
    }
  };
}
```

```ts
// src/core/composition.ts: o único lugar que conhece as implementações.
export const loadExample = createLoadExample(httpExampleSource, storedExampleSource);
```

```tsx
// app/example.tsx: a rota entrega a dependência à tela.
export default function ExampleRoute() {
  return <ExampleScreen loadExample={loadExample} />;
}
```

```mermaid
sequenceDiagram
  participant Rota as app/example
  participant Comp as core/composition
  participant Tela as ExampleScreen
  participant Caso as loadExample
  participant Porta as ExampleSource
  Rota->>Comp: importa loadExample pronto
  Rota->>Tela: entrega por props
  Tela->>Caso: loadExample(id)
  Caso->>Porta: load(id)
  Porta-->>Caso: Example
  Caso-->>Tela: Example
```

A porta se justifica aqui porque o caso de uso coordena duas fontes e precisa ser testado sem rede. Um caso de uso que só repassa a chamada não deve ser criado. Se muitas telas precisarem da mesma dependência, React Context pode substituir as props.

## Testes

| Código           | Como testar                                                                           |
| ---------------- | ------------------------------------------------------------------------------------- |
| `domain`         | Funções puras, sem mocks                                                              |
| `application`    | Portas substituídas por objetos simples, passados por parâmetro                       |
| `infrastructure` | Conversões e erros, simulando só a fronteira externa                                  |
| `presentation`   | Comportamento visível, com React Native Testing Library                               |
| Rotas            | Navegação real, em `tests/`, porque o Expo Router trata arquivos de `app/` como rotas |

As convenções completas estão no [AGENTS.md](../../AGENTS.md).

## Estado

Cada tipo de estado tem dono e duração diferentes, e uma ferramenta única para todos costuma causar problemas.

| Tipo                    | Exemplo                                 | Ponto de partida                                   |
| ----------------------- | --------------------------------------- | -------------------------------------------------- |
| Local do componente     | Campo em edição, painel aberto          | `useState`, ou `useReducer` com transições ligadas |
| Interface compartilhada | Filtro usado por várias telas           | Elevar o estado; depois, Context                   |
| Sessão                  | Quem está conectado                     | Em aberto: depende da autenticação                 |
| Remoto                  | Dados vindos da API                     | Em aberto: depende da integração                   |
| Persistido              | Preferência que sobrevive ao fechamento | Em aberto: depende do primeiro caso real           |

**Nenhuma biblioteca de estado foi escolhida.** Hoje o aplicativo não tem estado que justifique uma. As alternativas para a decisão futura:

| Opção                     | Resolve bem                                             | Cuidado                                              |
| ------------------------- | ------------------------------------------------------- | ---------------------------------------------------- |
| `useState` e `useReducer` | Estado de uma tela                                      | Passar por muitos níveis de props                    |
| React Context             | Valores que mudam pouco, como tema e sessão             | Cada mudança renderiza de novo todos os consumidores |
| Zustand                   | Estado de cliente compartilhado que muda com frequência | Não deve virar cópia manual de dados do servidor     |
| TanStack Query            | Cache, repetição e atualização de dados remotos         | Não substitui estado de interface                    |

Reabra a decisão quando ocorrer um destes casos:

- Duas ou mais telas precisarem dos mesmos dados remotos, ou surgir código manual de cache, repetição ou invalidação: avalie TanStack Query.
- Um Context causar lentidão medida ou acumular responsabilidades sem relação: avalie Zustand.

Dados remotos não devem ser copiados para um estado global de cliente.

## Riscos e limitações

- Nenhuma funcionalidade atravessa as camadas ainda: umas só têm `presentation`, outras só `domain`. A primeira que ligar as duas vai mostrar o que ajustar.
- Camadas podem virar burocracia. Na dúvida, comece com menos e separe quando doer.
- `shared` tende a virar depósito. Cada item novo precisa de dois usos reais.
- O ESLint verifica imports, não responsabilidades: uma regra de negócio dentro de uma tela só aparece na revisão.
