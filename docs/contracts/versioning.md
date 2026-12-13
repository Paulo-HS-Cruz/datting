# Versões e evolução do contrato

Como alterar [openapi.yaml](./openapi.yaml) sem quebrar quem o usa, como validá-lo e como os dois repositórios o compartilham.

## Quatro versões diferentes

| Versão                   | Onde está                    | Hoje         | Muda quando                                        |
| ------------------------ | ---------------------------- | ------------ | -------------------------------------------------- |
| Da API                   | No endereço, `/api/v1`       | `v1`         | Há uma mudança incompatível e clientes em produção |
| Do contrato              | `info.version`               | `0.1.0`      | O arquivo muda                                     |
| Da especificação OpenAPI | `openapi`, na primeira linha | `3.1.1`      | Trocamos o padrão em que o arquivo é escrito       |
| Do aplicativo            | `apps/mobile/app.json`       | Independente | O aplicativo é publicado                           |

O número do contrato segue o [versionamento semântico](https://semver.org/lang/pt-BR/). **Antes de `1.0.0`, qualquer versão menor pode ter mudança incompatível.** Ele passa a `1.0.0` quando o backend e o aplicativo estiverem em uso por pessoas reais. A partir daí:

| Mudança          | Número            | Exemplo                |
| ---------------- | ----------------- | ---------------------- |
| Texto ou exemplo | `1.0.0` → `1.0.1` | Corrigir uma descrição |
| Compatível       | `1.0.0` → `1.1.0` | Operação nova          |
| Incompatível     | `1.0.0` → `2.0.0` | Endereço `/api/v2`     |

## O que quebra um cliente

Um aplicativo instalado não se atualiza quando o servidor muda. Por isso, uma versão antiga precisa continuar funcionando.

| Mudança                                                        | Compatível? | Observação                                                                |
| -------------------------------------------------------------- | :---------: | ------------------------------------------------------------------------- |
| Operação nova                                                  |     Sim     |                                                                           |
| Propriedade nova em uma resposta                               |     Sim     | O cliente ignora o que não conhece. Exceção: `PreferenceAnswers`, abaixo. |
| Propriedade opcional nova em um pedido                         |     Sim     | A ausência precisa ter o comportamento antigo.                            |
| Propriedade obrigatória nova em um pedido                      |     Não     |                                                                           |
| Remover ou renomear qualquer coisa                             |     Não     |                                                                           |
| Mudar tipo, formato ou unidade                                 |     Não     |                                                                           |
| Uma propriedade de resposta passar a aceitar `null` ou faltar  |     Não     |                                                                           |
| Limite mais rígido em um pedido, ou mais largo em uma resposta |     Não     | O contrário é compatível.                                                 |
| Valor novo em uma enumeração de resposta                       |   Depende   | Veja abaixo.                                                              |
| Código de erro novo em uma situação nova                       |     Sim     | O cliente recorre ao `status`.                                            |
| Trocar o código de erro de uma situação que já existe          |     Não     |                                                                           |
| Mudar o significado sem mudar o formato                        |     Não     | É a mais perigosa: nenhuma ferramenta detecta.                            |
| Exigir autenticação onde não era exigida                       |     Não     |                                                                           |

### Enumerações

Um valor novo quebra um cliente que trata todos os casos e não prevê outro.

- **Abertas:** `ErrorCode`, `FieldErrorCode`, `MatchNotice` e `UnknownInformation`. A descrição avisa que podem crescer e diz como tratar o desconhecido.
- **Fechadas:** todas as outras, como `DatingSessionStatus`. Um valor novo é uma mudança incompatível.
- **Catálogos** de interesses e restrições não são enumerações. Crescem sem mexer no contrato.

### Uma pergunta nova nas preferências

É sempre incompatível. Para confirmar, a pessoa precisa responder a todas (BR-PREF-006), e um aplicativo antigo não tem a tela da pergunta nova. Além disso, o `PUT` substitui tudo: um cliente que ignorasse a pergunta apagaria a resposta. Por isso, `PreferenceAnswers` é fechado também nas respostas.

### Retirar uma operação

1. Marque `deprecated: true` e escreva na descrição o que usar no lugar.
2. Mantenha funcionando enquanto houver versões do aplicativo que a usam. O prazo será definido antes da primeira publicação.
3. Remova só em uma versão incompatível.

## Como alterar o contrato

1. Confirme que a regra está aprovada em [business-rules.md](../product/business-rules.md). Se não estiver, escreva em [proposals.md](./proposals.md) e peça a decisão.
2. Altere `openapi.yaml`, `info.version` e os documentos afetados, em especial [traceability.md](./traceability.md).
3. Rode `yarn contracts:check`.
4. Classifique a mudança pela tabela acima e escreva a classificação no pull request.
5. Só depois altere o aplicativo e o backend.

Uma operação passa de `preliminary` para `approved` quando a decisão que faltava é tomada.

**Detectar mudanças incompatíveis automaticamente** exige uma versão anterior para comparar, e esta é a primeira. Avalie uma ferramenta, como o [oasdiff](https://github.com/oasdiff/oasdiff), quando o primeiro cliente usar o contrato (Etapa 20). Até lá, a revisão é manual.

## Validação

```bash
yarn contracts:check   # também roda em `yarn run check` e no CI
```

O [Redocly CLI](https://redocly.com/docs/cli) lê `redocly.yaml`, na raiz. Qualquer problema termina com código diferente de 0.

| Verifica                                                                    | Não verifica                                                   |
| --------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Estrutura do OpenAPI 3.1 e referências inexistentes                         | Se a regra de negócio está certa                               |
| `operationId` único, caminhos ambíguos e parâmetros declarados              | Se [traceability.md](./traceability.md) está em dia            |
| Cada exemplo, comparado com o próprio schema, inclusive propriedades a mais | Se o código HTTP do exemplo combina com a resposta             |
| Autenticação declarada em toda operação                                     | Se o backend cumpre o contrato. Isso exige testes de contrato. |
| Erros no formato da RFC 9457                                                | Se uma mudança é compatível                                    |
| `x-contract-status`, nomes em `camelCase` e componentes sem uso             |                                                                |

- A única regra que desligamos é `info-license`, porque o contrato não é publicado.
- A telemetria da ferramenta está desligada em `redocly.yaml`, e o contrato não sai da máquina. Em um terminal interativo, ela ainda consulta o npm para avisar de versões novas. Para evitar, defina `REDOCLY_SUPPRESS_UPDATE_NOTICE=true`.

## Compartilhamento entre os repositórios

O arquivo deste repositório, `datting`, é o **único original**. O futuro `datting-api` usa o mesmo arquivo e nunca escreve outro.

| Assunto                      | Decisão                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Quem altera                  | Toda mudança é um pull request aqui, mesmo quando o motivo vem do backend.                                         |
| Como identificar uma revisão | Uma tag por versão, `contract-v0.1.0`, e o SHA do commit. Uma tag publicada nunca é movida.                        |
| Como o backend recebe        | Uma cópia somente leitura, com a versão, o SHA e o hash do arquivo. O backend declara qual versão implementa.      |
| Como evitar divergência      | O CI do backend confere o hash da cópia e testa a implementação contra ela. Uma cópia editada reprova.             |
| Como atualizar               | Um pull request no backend troca a versão. Os dois lados podem estar em versões diferentes, desde que compatíveis. |

As tags e a verificação do hash ainda não existem: a primeira depende da sua autorização, e a segunda, da Etapa 19, que também decide como o CI do backend lê um repositório privado.

Publicar o contrato como pacote versionado só compensa com mais consumidores ou atualizações frequentes. Reavalie quando a cópia virar trabalho repetido. Um terceiro repositório está descartado por enquanto.
