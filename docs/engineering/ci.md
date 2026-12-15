# Integração contínua

O workflow `.github/workflows/ci.yml` valida cada alteração em Linux, com as versões definidas em [development-environment.md](./development-environment.md). Ele só verifica: não gera builds, não publica e não altera o repositório.

> **Situação em 15/12/2026:** o repositório está no GitHub, e a `main` está protegida. A primeira execução, em 14/12/2026, passou em todas as etapas.

## Quando roda

- Em pull requests para a `main`. Um novo push cancela a execução anterior do mesmo pull request.
- Em pushes para a `main`. Essas execuções nunca são canceladas.
- Manualmente, pela aba **Actions**.

## Etapas

Há um único job, `Quality`. Ele falha se qualquer etapa falhar.

| Etapa                              | Comando                                              | Detecta                                           |
| ---------------------------------- | ---------------------------------------------------- | ------------------------------------------------- |
| Install dependencies               | `yarn install --frozen-lockfile`                     | Lockfile desatualizado na raiz, Node.js errado    |
| Check that yarn.lock is up to date | `yarn check --integrity`                             | Lockfile desatualizado em qualquer workspace      |
| Check the API contract             | `yarn contracts:check`                               | Contrato inválido, referências e exemplos errados |
| Lint                               | `yarn lint`                                          | Erros e avisos do ESLint, limites da arquitetura  |
| Generate route types               | `yarn workspace mobile expo customize tsconfig.json` | Prepara a próxima etapa                           |
| Typecheck                          | `yarn typecheck`                                     | Erros de tipo e links para rotas inexistentes     |
| Check formatting                   | `yarn format:check`                                  | Arquivos fora do padrão do Prettier               |
| Test with coverage                 | `yarn test:ci --coverage`                            | Testes com falha                                  |
| Check Expo dependencies            | `yarn workspace mobile expo install --check`         | Versões incompatíveis com o SDK                   |

Decisões que não são óbvias:

- **Etapas separadas em vez de `yarn run check`.** O script para na primeira falha. No CI, todas as verificações rodam mesmo que uma falhe, e uma execução mostra todos os problemas. Os comandos são os mesmos, sem lógica repetida.
- **Tipos de rota gerados antes do typecheck.** Eles não vão para o Git. Sem eles, um link para uma rota inexistente passa no typecheck de um clone novo.
- **`HUSKY: 0` na instalação.** O CI não faz commits e executa todas as verificações explicitamente.

## Diagnosticar uma falha

1. Abra a execução e veja quais etapas estão em vermelho.
2. Rode o comando da etapa na sua máquina, na raiz do repositório.
3. Se passar localmente, compare com um clone novo: `yarn install --frozen-lockfile` em outra pasta. Arquivos gerados e pacotes antigos em `node_modules` costumam ser a diferença.
4. Verifique maiúsculas e minúsculas nos imports. O Windows as ignora, o Linux não.

| Etapa em vermelho                  | Solução comum                                                                        |
| ---------------------------------- | ------------------------------------------------------------------------------------ |
| Check that yarn.lock is up to date | Rode `yarn install` e inclua o `yarn.lock` no commit.                                |
| Check the API contract             | Corrija `docs/contracts/openapi.yaml`. A saída mostra a linha e a regra.             |
| Check formatting                   | Rode `yarn format`.                                                                  |
| Check Expo dependencies            | Rode `yarn workspace mobile expo install --fix`, teste o aplicativo e faça o commit. |

**A verificação do Expo pode falhar sem nenhuma mudança no código.** Ela consulta as versões recomendadas pela Expo, que mudam quando sai uma correção do SDK. Corrija em um pull request próprio, antes de continuar o que estava em andamento.

Não altere o workflow para esconder uma falha.

## Cache

O `setup-node` guarda os pacotes baixados pelo Yarn, e a chave é o hash do `yarn.lock`. `node_modules` não entra no cache: ela é montada do zero em cada execução, o que garante uma instalação limpa.

## Cobertura

- A suíte roda uma vez e produz o resultado dos testes e a cobertura.
- O resumo aparece na página da execução. O relatório completo, em HTML e lcov, fica no artefato `coverage` por 7 dias.
- Não há percentual mínimo, como definido na configuração dos testes. O número serve para discutir o que falta testar.
- Nenhum relatório é enviado a serviços externos.

## Segurança

- O token tem só leitura (`contents: read`) e não fica gravado na máquina depois do checkout.
- As actions são fixadas pelo SHA completo do commit, porque uma tag pode ser movida. O comentário ao lado informa a versão, e o Dependabot atualiza os dois.
- O evento é `pull_request`, que executa código de forks sem acesso a secrets. Nunca use `pull_request_target` para isso.
- Não há secrets.

## Atualização de dependências

O Dependabot, configurado em `.github/dependabot.yml`, abre pull requests semanais, no máximo três de cada tipo. Nada é integrado automaticamente.

| Grupo                                                       | Quem atualiza                                                        |
| ----------------------------------------------------------- | -------------------------------------------------------------------- |
| Expo, React, React Native, TypeScript, Jest, ESLint e tipos | Você, com `expo install --check` e `--fix`. O SDK decide as versões. |
| Demais pacotes, como Prettier, Husky e Commitlint           | Dependabot. Versões minor e patch chegam em um só pull request.      |
| Actions do GitHub                                           | Dependabot                                                           |

Correções de segurança abrem pull request para qualquer pacote, inclusive os do primeiro grupo. Nesses casos, confirme a compatibilidade com o SDK antes de integrar.

### Vulnerabilidades

A auditoria não bloqueia o CI. Um alerta novo em uma dependência indireta pararia o trabalho sem que houvesse correção possível. Para consultar, rode `yarn audit` e classifique cada resultado:

| Situação                                          | O que fazer                             |
| ------------------------------------------------- | --------------------------------------- |
| Chega ao aplicativo e pode ser explorada          | Corrigir antes de qualquer outra tarefa |
| Só ferramenta de desenvolvimento ou de build      | Corrigir na próxima atualização         |
| Sem correção disponível                           | Registrar aqui e acompanhar             |
| Não se aplica ao uso que fazemos (falso positivo) | Registrar aqui com o motivo             |

Resultado em 12/12/2026: dois alertas moderados, nenhum alto ou crítico. Os dois estão no `minimatch` 10.2.6, trazido por `expo` → `@expo/fingerprint`. É uma ferramenta de build que não vai no aplicativo e só recebe padrões escritos por nós. A correção está no `minimatch` 11, fora da faixa que a Expo aceita hoje, então depende de uma atualização do SDK.

## Configuração no GitHub

Tudo exige permissão de administrador e é manual. Cada passo diz se já foi feito.

### Ao criar o repositório

1. Crie o repositório vazio, configure o remoto e envie a `main`. _Feito em 14/12/2026._
2. Em **Actions**, confira a primeira execução de `CI`. _Feito em 14/12/2026: passou._
3. Em **Settings → Actions → General**, escolha **Read repository contents** em _Workflow permissions_ e ative a exigência de SHA completo nas actions. _Não confirmado._
4. Em **Settings → Advanced Security**, ative os alertas e as correções de segurança do Dependabot. _Não confirmado._
5. Em **Settings → General → Pull Requests**, deixe só **squash merging**, com o título do pull request como mensagem, e ative a exclusão automática da branch. _Não confirmado._

### Proteção da `main`

Crie uma regra em **Settings → Rules → Rulesets** para a branch padrão. _Feito em 15/12/2026, com o nome **Proteção da main**._

| Regra                                 | Valor                                                            |
| ------------------------------------- | ---------------------------------------------------------------- |
| Enforcement status                    | Active                                                           |
| Bypass list                           | Vazia                                                            |
| Restrict deletions                    | Ativa                                                            |
| Block force pushes                    | Ativa                                                            |
| Require linear history                | Ativa                                                            |
| Require a pull request before merging | Ativa, com **0** aprovações e resolução de conversas obrigatória |
| Require status checks to pass         | Ativa, com a verificação **`Quality`**                           |

- `Quality` é o nome do job. Ele só aparece na busca depois da primeira execução do workflow. Se o job for renomeado, a regra passa a esperar por uma verificação que nunca chega.
- Zero aprovações é intencional enquanto houver uma só pessoa. Com uma segunda, passe para 1.
- Ao criar a regra, o GitHub preencheu duas opções que a tabela não cita. A regra aceita merge, squash e rebase, mas o histórico linear já bloqueia o merge comum, e o passo 5 deixa só o squash. `require_extra_approval_for_unattributed_changes` veio ativa, e o efeito dela com zero aprovações ainda não foi verificado.
- **Plano:** regras de branch funcionam em repositórios públicos de qualquer plano. Em repositório privado, exigem GitHub Pro, Team ou Enterprise. Em um privado no plano gratuito, o CI roda e mostra o resultado, mas não impede o merge.
