# Fluxo de trabalho com Git

Branches curtas a partir da `main`, commits padronizados e integração por pull request. Os motivos estão no [ADR 0005](../../apps/mobile/docs/adr/0005-quality-automation.md).

## Branches

| Branch       | Uso                          |
| ------------ | ---------------------------- |
| `main`       | Principal, sempre integrável |
| `feature/*`  | Funcionalidades              |
| `fix/*`      | Correções                    |
| `chore/*`    | Manutenção e infraestrutura  |
| `docs/*`     | Documentação                 |
| `refactor/*` | Refatorações                 |

Não há branch `develop` nem Git Flow. Com uma pessoa e sem versões em paralelo, uma segunda branch permanente só acrescentaria merges.

## Passo a passo

1. Atualize a `main` e crie a branch: `git switch main`, `git pull`, `git switch -c feature/nome-curto`.
2. Implemente uma alteração de escopo definido.
3. Rode `yarn run check`.
4. Faça commits pequenos e coerentes.
5. Envie a branch e abra o pull request. O modelo é preenchido automaticamente.
6. Espere a verificação `Quality` passar.
7. Releia o diff inteiro no GitHub, como se fosse de outra pessoa.
8. Integre com **squash** e apague a branch.

### Revisão

Com uma pessoa no projeto, o GitHub não deve exigir aprovação, porque ninguém pode aprovar o próprio pull request. A autorrevisão do passo 7 faz esse papel. Quando houver uma segunda pessoa, passe a exigir uma aprovação.

### Integração

Squash transforma o pull request em um commit, com histórico linear e fácil de reverter. **O título do pull request vira a mensagem na `main`**, então ele também segue Conventional Commits. Nenhuma ferramenta confere esse título hoje.

## Mensagens de commit

```text
type(scope): description
```

| Tipo       | Quando usar                                                      |
| ---------- | ---------------------------------------------------------------- |
| `feat`     | Nova funcionalidade                                              |
| `fix`      | Correção de erro                                                 |
| `docs`     | Só documentação                                                  |
| `style`    | Formatação do código, sem mudar comportamento                    |
| `refactor` | Mudança interna que não corrige erro nem adiciona funcionalidade |
| `perf`     | Desempenho                                                       |
| `test`     | Testes                                                           |
| `build`    | Build e empacotamento                                            |
| `ci`       | Integração contínua                                              |
| `chore`    | Manutenção, inclusive atualização de dependências                |
| `revert`   | Reversão                                                         |

- O `scope` é opcional e livre. Prefira o módulo afetado: `mobile`, `ui`, `navigation`.
- A descrição começa com letra minúscula e não termina com ponto.
- Cabeçalho e linhas do corpo têm no máximo 100 caracteres.

| Válida                                   | Inválida         | Motivo                  |
| ---------------------------------------- | ---------------- | ----------------------- |
| `feat(mobile): add welcome screen`       | `ajustes`        | Sem tipo                |
| `fix(navigation): resolve invalid route` | `fix stuff`      | Sem dois-pontos         |
| `ci: configure mobile quality checks`    | `feature: add x` | Tipo inexistente        |
| `chore: update development tooling`      | `feat: Add x.`   | Maiúscula e ponto final |

**Breaking change:** use `!` antes dos dois-pontos ou um rodapé `BREAKING CHANGE:`.

```text
feat(navigation)!: rename the welcome route

BREAKING CHANGE: links to /welcome must point to /start.
```

**Merge e revert:** o Commitlint aceita as mensagens que o Git gera, como `Merge branch '...'` e `Revert "..."`. Também aceita `fixup!` e `squash!`, que devem ser reorganizados antes da integração.

## Git Hooks

O Husky ativa os hooks durante o `yarn install`. Ele altera só a configuração deste repositório (`core.hooksPath`), nunca a global.

| Hook         | Faz                             | Tempo típico |
| ------------ | ------------------------------- | ------------ |
| `pre-commit` | lint-staged nos arquivos staged | 1 a 6 s      |
| `commit-msg` | Commitlint na mensagem          | Menos de 1 s |

Não há `pre-push`: a validação completa fica no CI.

### O que o pre-commit verifica

A configuração está em `lint-staged.config.js`.

| Arquivos staged                                   | Tarefas, em ordem                     |
| ------------------------------------------------- | ------------------------------------- |
| `js`, `jsx`, `ts` e `tsx` em `apps/mobile`        | ESLint, sem avisos, e depois Prettier |
| `js`, `jsx`, `ts` e `tsx` na raiz e em `packages` | Prettier                              |
| `json`, `md`, `yaml` e `yml` em qualquer pasta    | Prettier                              |

- **O Prettier corrige sozinho** e o resultado entra no commit. Não é preciso rodar `git add` de novo.
- **O ESLint só aponta.** Corrija o problema e faça o commit outra vez.
- **Alterações fora do stage são preservadas**, mesmo em um arquivo staged em parte. Se a formatação mexer nas mesmas linhas de uma alteração fora do stage, o commit é cancelado e tudo volta ao estado anterior. Nesse caso, adicione o arquivo inteiro ou rode `yarn format` antes.

### Limitações das verificações locais

- O hook não roda TypeScript nem testes, porque os dois precisam do projeto inteiro. Rode `yarn run check` antes do pull request.
- O ESLint analisa só os arquivos staged. Uma mudança que quebra outro arquivo aparece apenas na verificação completa.
- Hooks podem ser ignorados e não rodam em edições feitas pelo site do GitHub. Quem garante a qualidade da `main` é o CI.

Não use `--no-verify` nem `HUSKY=0` para contornar uma falha. Corrija a causa.
