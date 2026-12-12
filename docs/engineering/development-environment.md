# Ambiente de desenvolvimento

Como preparar a máquina e manter o ambiente local igual ao do CI.

## Versões

| Ferramenta | Versão               | Onde é definida                    | Quem confere                                  |
| ---------- | -------------------- | ---------------------------------- | --------------------------------------------- |
| Node.js    | 22.23.1              | `.nvmrc`                           | O CI instala exatamente esta                  |
| Node.js    | `^22.22.1`           | `engines.node` no `package.json`   | `yarn install` falha fora desta faixa         |
| Yarn       | 1.22.22              | `packageManager` no `package.json` | O Corepack baixa esta versão e confere o hash |
| Git        | 2.32 ou mais recente | -                                  | Exigência do lint-staged                      |

`.nvmrc` diz qual versão usar. `engines` diz quais são aceitas: só a linha 22, porque é a única que o CI testa. O mínimo vem do lint-staged 17 (22.22.1), e o Expo SDK 58 aceita `^22.13.0`.

**Prazo:** o Node.js 22 deixa de receber correções em 30 de abril de 2027. Antes disso, planeje a mudança para uma linha LTS mais nova que o Expo aceite.

## Preparar a máquina

1. Instale o Git e um gerenciador de versões do Node.js: [nvm-windows](https://github.com/coreybutler/nvm-windows) no Windows ou [nvm](https://github.com/nvm-sh/nvm) no macOS e no Linux.
2. Na raiz do repositório, instale e ative o Node.js.

   ```powershell
   # Windows, no PowerShell
   nvm install (Get-Content .nvmrc)
   nvm use (Get-Content .nvmrc)
   ```

   ```bash
   # macOS e Linux
   nvm install
   ```

3. Ative o Yarn. Repita este passo sempre que trocar a versão do Node.js.

   ```bash
   corepack enable yarn
   ```

4. Instale as dependências. Este comando também ativa os Git Hooks.

   ```bash
   yarn install --frozen-lockfile
   ```

5. Confirme que tudo funciona.

   ```bash
   yarn run check
   ```

Use só o Yarn. npm e pnpm criariam outro lockfile e versões diferentes.

## Instalação reproduzível

- `yarn.lock` fixa a versão de cada pacote e vai sempre no mesmo commit que o `package.json` alterado.
- `--frozen-lockfile` instala o que está no lockfile e não o modifica.
- **Limitação do Yarn Classic:** `--frozen-lockfile` só acusa diferença no `package.json` da raiz. Se a mudança for em `apps/mobile/package.json`, ele instala versões fora do lockfile e termina com sucesso. Por isso o CI roda `yarn check --integrity` logo depois, que detecta os dois casos.

## Adicionar uma dependência

| Para                          | Comando na raiz                               |
| ----------------------------- | --------------------------------------------- |
| O aplicativo                  | `yarn workspace mobile expo install <pacote>` |
| As ferramentas do repositório | `yarn add --dev --exact -W <pacote>`          |

## Atualizar as ferramentas

- **Node.js:** altere `.nvmrc`. Se mudar de linha, altere também `engines.node` e a versão nesta página. O CI lê `.nvmrc`.
- **Yarn:** `corepack use yarn@1.22.22` atualiza `packageManager` com o hash. Não migre para o Yarn Berry sem um ADR.

O Corepack deixou de vir junto com o Node.js a partir da versão 25. Ao migrar, será preciso instalá-lo à parte, inclusive no CI.

## Problemas comuns

| Sintoma                                                  | Causa provável e solução                                                                                                                                             |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `The engine "node" is incompatible with this module`     | Versão errada do Node.js. Ative a de `.nvmrc`.                                                                                                                       |
| `yarn` não encontrado depois de trocar o Node.js         | Rode `corepack enable yarn` de novo.                                                                                                                                 |
| O commit não dispara os hooks                            | `git config core.hooksPath` deve responder `.husky/_`. Se não responder, rode `yarn install`.                                                                        |
| Hook falha com `command not found` em um cliente gráfico | O programa não enxerga o Node.js. Carregue o nvm em `~/.config/husky/init.sh`, como explica a [documentação do Husky](https://typicode.github.io/husky/how-to.html). |
