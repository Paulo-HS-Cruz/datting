# Convenções da API

O que vale para todas as operações de [openapi.yaml](./openapi.yaml), o contrato entre o aplicativo e o futuro backend. O contrato vem antes do código: ele é alterado e revisado primeiro, e os dois lados o seguem.

| Documento                                                                    | Responde                                               |
| ---------------------------------------------------------------------------- | ------------------------------------------------------ |
| [openapi.yaml](./openapi.yaml)                                               | O que cada operação recebe e devolve                   |
| [error-handling.md](./error-handling.md)                                     | O que significa cada erro e o que fazer com ele        |
| [security.md](./security.md)                                                 | Quem pode o quê, e que dados são privados              |
| [versioning.md](./versioning.md)                                             | Como mudar, validar e compartilhar o contrato          |
| [traceability.md](./traceability.md)                                         | Que regra de negócio está por trás de cada operação    |
| [proposals.md](./proposals.md)                                               | O que ficou fora do contrato, e por quê                |
| [api-integration.md](../../apps/mobile/docs/architecture/api-integration.md) | Como o aplicativo e o backend usam o contrato          |
| [ADR 0007](../../apps/mobile/docs/adr/0007-api-first-contract.md)            | Por que escolhemos contrato primeiro, OpenAPI 3.1 etc. |

## Situação das operações

Nenhuma está implementada. O campo `x-contract-status` diz o quanto o formato é firme:

| Valor         | Significado                                                             | Pode mudar?                                    |
| ------------- | ----------------------------------------------------------------------- | ---------------------------------------------- |
| `approved`    | O formato só depende de regras confirmadas.                             | Só pela política de [versões](./versioning.md) |
| `preliminary` | O fluxo está confirmado, mas uma decisão pendente pode mudar o formato. | Sim, quando a decisão for tomada               |

O que não tem regra aprovada não entra no contrato. Fica em [proposals.md](./proposals.md).

## Transporte e endereços

- REST sobre HTTPS, com JSON em UTF-8. HTTP sem criptografia nunca é aceito.
- O caminho base é `/api/v1`. O contrato não traz domínio, porque nenhum ambiente existe.
- Recursos no plural e em `kebab-case`: `/dating-sessions/{sessionId}`.
- `me` é a pessoa dona do token. Nenhuma operação recebe o identificador de quem está pedindo.
- O cliente nunca envia o estado da sessão. O que muda o estado é uma ação de negócio, como `POST …/cancel` ou `POST …/confirm`.

## Nomes

| O quê                       | Formato                | Exemplo                   |
| --------------------------- | ---------------------- | ------------------------- |
| Propriedade JSON            | `camelCase`            | `hasConfirmedPreferences` |
| Schema                      | `PascalCase`           | `DatingSession`           |
| `operationId`, único        | `camelCase`            | `confirmMyPreferences`    |
| Código, estado e enumeração | `SCREAMING_SNAKE_CASE` | `READY_FOR_MATCHING`      |

Os termos são os do [glossário](../product/glossary.md). Os textos para a pessoa vêm em português, e os textos para quem desenvolve, como `title` e `detail` dos erros, em inglês.

## Formatos

| Informação    | Formato                                                                | Exemplo                                             |
| ------------- | ---------------------------------------------------------------------- | --------------------------------------------------- |
| Identificador | Texto opaco. O cliente guarda e devolve, sem deduzir nada do conteúdo. | `ses_9fKq3W`                                        |
| Data e hora   | RFC 3339. O servidor sempre envia em UTC.                              | `2026-12-12T18:00:00Z`                              |
| Dinheiro      | Inteiro na menor unidade, sempre com a moeda (BR-MONEY-001)            | `{ "amountInMinorUnits": 1250, "currency": "BRL" }` |
| Distância     | Inteiro, em metros                                                     | `8000`                                              |
| Coordenadas   | Graus decimais, WGS 84, dentro dos limites de BR-GEO-001               | `{ "latitude": -23.55, "longitude": -46.63 }`       |
| Catálogo      | Código com o nome pronto para exibir. O código não é uma enumeração.   | `{ "code": "MUSIC", "label": "Música" }`            |

### Ausente, nulo e vazio

Os três são diferentes, porque falta de informação nunca quer dizer "sem restrição" (BR-PREF-002).

| Situação            | Significado                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `null`              | Não há valor. A descrição da propriedade diz o motivo, como "ainda não respondeu" ou "desconhecido". |
| Lista vazia         | Sabe-se que não há nenhum item.                                                                      |
| Propriedade ausente | Em um pedido, é um erro `422`. Em uma resposta, só acontece com `detail` e `errors`, nos erros.      |

Em um pedido, uma propriedade desconhecida também é um erro `422`. Em uma resposta, o cliente ignora o que não conhece. É isso que permite acrescentar informação sem quebrar quem já usa a API.

## Métodos

| Método             | Uso                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------------------------- |
| `GET`              | Consulta. Nunca altera nada.                                                                             |
| `POST`             | Cria um recurso ou executa uma ação de negócio.                                                          |
| `PUT`              | Substitui tudo. Repetir tem o mesmo efeito.                                                              |
| `PATCH` e `DELETE` | Não são usados. Nenhuma alteração parcial ou exclusão foi aprovada: veja [proposals.md](./proposals.md). |

## Códigos HTTP

| Código        | Quando                                                                          |
| ------------- | ------------------------------------------------------------------------------- |
| `200`         | Consulta ou ação concluída. Uma ação devolve o recurso atualizado.              |
| `201`         | Recurso criado.                                                                 |
| `202`         | Só na recuperação de senha: o pedido foi recebido, sem dizer se a conta existe. |
| `204`         | Concluído, sem nada a devolver.                                                 |
| `400`         | O pedido não pôde ser lido. É defeito do cliente.                               |
| `401`         | Falta uma credencial válida.                                                    |
| `403`         | A pessoa tem acesso ao recurso, mas não pode fazer aquilo.                      |
| `404`         | O recurso não existe **ou a pessoa não tem acesso a ele**.                      |
| `409`         | O pedido é válido, mas o estado atual não permite.                              |
| `412` e `428` | O recurso mudou desde a última leitura, ou faltou dizer qual versão foi lida.   |
| `422`         | O pedido foi lido, mas um valor não é aceito.                                   |
| `429`         | Pedidos demais.                                                                 |
| `500` e `503` | Falha do servidor ou de algo de que ele depende.                                |

Cada operação declara só os códigos que fazem parte do fluxo dela. Os demais caem em `default`, com o mesmo formato de erro. Um `429` ou um `503`, por exemplo, pode vir de qualquer operação.

A credencial e o acesso ao recurso são verificados antes de todo o resto. Assim, quem não participa de uma sessão recebe `404` e não descobre mais nada sobre ela.

## Paginação

Só `listDatingSessions` pagina, porque é a única lista que cresce com o uso.

- O cliente envia o `nextCursor` recebido, sem interpretá-lo. `null` indica a última página.
- O limite padrão é 20, e o máximo, 50.
- A ordem é da mais nova para a mais antiga, com o `id` como desempate. Sem desempate, um item poderia se repetir ou sumir entre páginas.
- Um cursor que o servidor não reconhece recebe `400` com `INVALID_CURSOR`. O cliente recomeça da primeira página.

Os catálogos e as recomendações vêm inteiros. Não há filtros, porque nenhum foi pedido. Toda lista vem dentro de um objeto, o que permite acrescentar paginação depois.

## Repetir um pedido

A resposta pode se perder no caminho, e o cliente não sabe se o pedido funcionou. O que acontece ao repetir:

| Operação                                       | Ao repetir                                                                                   |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `createDatingSession`                          | Com a mesma `Idempotency-Key`, devolve a primeira resposta. Não cria outra sessão.           |
| `createInvitation`                             | Emite outro convite e invalida o anterior, que ninguém chegou a receber (BR-INVITE-002).     |
| `acceptInvitation`                             | Pela mesma pessoa e com o mesmo token, devolve a sessão.                                     |
| `requestMatching` e `requestRecommendations`   | Devolvem o que já existe.                                                                    |
| `PUT` de preferências                          | Recebe `412`, porque a versão mudou. O cliente relê e vê que a alteração já está lá.         |
| `proposeSearchOrigin`                          | Registra a mesma proposta com outro `id`.                                                    |
| Confirmar, reabrir, cancelar e aceitar o lugar | Recebe `409`, ou `412` na confirmação. O cliente relê a sessão e vê que a ação já aconteceu. |

### `Idempotency-Key`

É exigida só em `createDatingSession`, a única operação em que repetir deixaria algo duplicado.

- O cliente gera um valor novo para cada intenção e o reutiliza nas tentativas daquela intenção.
- A chave vale para uma pessoa e uma operação. A mesma chave enviada por outra pessoa é outra chave.
- Enquanto o primeiro pedido está em andamento, a resposta é `409` com `IDEMPOTENCY_KEY_IN_USE`.
- Não existe conflito de conteúdo, porque a operação não tem corpo. Se outra operação com corpo adotar a chave, defina antes o que acontece quando o corpo muda.
- O servidor guarda as chaves por um prazo ainda não definido. **Sugestão:** pelo menos 24 horas. Decidir na Etapa 24.

Isso evita duplicatas enquanto a chave está guardada. Não é garantia de execução única.

O convite não usa a chave de propósito: para repetir a resposta, o servidor teria que guardar o token legível.

## Alterações simultâneas

| Situação                                                    | O que protege                                                                                                 |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| A mesma pessoa edita as preferências em dois aparelhos      | `ETag` na leitura e `If-Match` no envio. Quem chega depois recebe `412`.                                      |
| A pessoa confirma enquanto outro aparelho muda as respostas | `If-Match` também na confirmação: só se confirma o que foi visto.                                             |
| Duas pessoas aceitam o mesmo convite                        | Usar o convite e ocupar a vaga são uma operação só. A segunda recebe `INVITATION_INVALID`.                    |
| Uma pessoa aceita um lugar enquanto a outra propõe um novo  | O `proposalId` enviado não é mais o atual, e a resposta é `PROPOSAL_NOT_PENDING`.                             |
| Os dois confirmam ao mesmo tempo                            | O servidor aplica uma de cada vez. A segunda leva a sessão a `READY_FOR_MATCHING`.                            |
| Alguém altera as preferências durante o matching            | O servidor só grava o resultado se as confirmações ainda forem as mesmas. Senão, o descarta e responde `409`. |

A sessão não tem `ETag`: cada ação já diz o que pretende, e o servidor confere se o estado atual permite. Exigir a versão faria um participante falhar por causa de uma mudança do outro que não o afeta.

O `ETag` é opaco. O cliente não o calcula nem o compara.
