# ADR 0004: Estrutura inicial de navegação

## Status

Aceito em 2026-12-12.

## Contexto

As rotas eram a demonstração do template: duas abas e um modal. O produto terá uma área pública e uma autenticada, mas a autenticação não foi definida. O Design System também precisa de um catálogo que não chegue a quem usa o aplicativo.

## Alternativas

**Áreas do aplicativo**

1. Criar já todas as rotas futuras, com telas vazias. Mostra o mapa completo, mas simula funcionalidades e sessão que não existem.
2. Uma única tela em `/`. É o mínimo possível, mas a entrada teria de mudar de endereço quando houver sessão.
3. Um ponto de entrada em `/` que redireciona, e a área pública em um grupo próprio.

**Catálogo**

1. Storybook. É completo, mas traz dependências e configuração desproporcionais a onze componentes.
2. Rota comum, sem link em produção. Continua acessível a quem souber o endereço.
3. Rota bloqueada por `Stack.Protected` fora de desenvolvimento.

## Decisão

Adotar a **alternativa 3** nos dois casos:

- `app/index.tsx` só decide a entrada. `(public)` agrupa as telas abertas a todos. A área autenticada será criada junto com a autenticação.
- `/design-system` existe só quando `__DEV__` é verdadeiro. Em produção, o endereço leva a `/welcome`.
- As telas, o modal e as abas do template foram removidos.

Os detalhes e a direção futura estão em [navigation.md](../../apps/mobile/docs/architecture/navigation.md).

## Justificativa

- Separar a decisão de entrada evita mudar endereços quando existir sessão.
- `Stack.Protected` é o mecanismo do próprio roteador e vale também para links externos.
- Rotas sem funcionalidade criariam expectativa e código a remover.

## Consequências

**Positivas**

- Cada área terá um layout e um ponto de controle claros.
- O bloqueio do catálogo é coberto por teste.

**Negativas**

- Abrir `/` passa por um redirecionamento. Na web, a página inicial só aparece depois que o JavaScript carrega.
- O código do catálogo vai no bundle de produção, embora inacessível.

**Riscos**

- A primeira aba autenticada não pode se chamar `index`, porque disputaria a URL `/` com a entrada.
