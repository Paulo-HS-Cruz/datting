# ADR 0005: Automação de qualidade

## Status

Aceito em 2026-12-12.

Vale para o repositório inteiro, e não só para o aplicativo. Está aqui para manter uma única sequência de ADRs.

## Contexto

As verificações de lint, tipos, formatação e testes já existiam, mas dependiam de alguém lembrar de executá-las. O projeto tem uma pessoa, usa agentes de IA e desenvolve em Windows, enquanto o CI roda em Linux.

## Alternativas

**Onde fica a validação completa**

1. No `pre-commit`. Nada errado entra no histórico, mas cada commit espera o projeto inteiro, o que incentiva commits grandes e `--no-verify`.
2. No `pre-push`. Custa hoje cerca de 10 segundos, mas cresce com a suíte, repete o CI e atrasa o envio de trabalho incompleto.
3. No CI, com hooks rápidos que olham só os arquivos staged.

**Como o CI executa as verificações**

1. `yarn run check` em uma etapa. É o mais curto, mas para na primeira falha.
2. Um job por verificação. Roda em paralelo, mas repete a instalação, que é a parte mais lenta.
3. Um job com uma etapa por verificação, todas executadas mesmo que uma falhe.

**Versão das ferramentas**

1. Só documentar.
2. `.nvmrc`, `engines` e `packageManager`, lidos pelo nvm, pelo Yarn e pelo Corepack.

## Decisão

Adotar a **alternativa 3** nos dois primeiros casos e a **2** no último:

- `pre-commit` com lint-staged e `commit-msg` com Commitlint. Não há `pre-push`.
- O CI é a barreira obrigatória, em um único job chamado `Quality`.
- Branches curtas a partir da `main`, integradas por squash.

Os detalhes estão em [git-workflow.md](../../../../docs/engineering/git-workflow.md), [ci.md](../../../../docs/engineering/ci.md) e [development-environment.md](../../../../docs/engineering/development-environment.md).

## Justificativa

- Um hook pode ser ignorado. Só o CI roda sempre, em um ambiente limpo.
- Um hook rápido é usado, um lento é contornado.
- Um só job gera um só nome para a proteção da `main` e mostra todos os problemas de uma vez.
- O ESLint roda no hook sem corrigir, para que só o Prettier altere arquivos.

## Consequências

**Positivas**

- Mensagens, formatação e lint são verificados antes de entrar no histórico.
- As mesmas versões de Node.js e Yarn são usadas na máquina e no CI.

**Negativas**

- Erro de tipo ou de teste pode entrar em um commit local e só aparecer na verificação completa.
- Quatro dependências de desenvolvimento novas na raiz.

**Riscos**

- Enquanto a `main` não estiver protegida no GitHub, nada impede um push com falha.
- A verificação das versões do Expo depende da rede e pode falhar sem mudança no código.

**Quando rever:** se falhas evitáveis se repetirem nos pull requests, avalie um `pre-push` só com o typecheck.
