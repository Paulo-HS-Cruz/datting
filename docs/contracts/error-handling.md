# Erros da API

Todo erro segue a [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457.html) e é enviado como `application/problem+json`. O formato é o mesmo em todas as operações.

```json
{
  "type": "/problems/validation-error",
  "title": "Validation error",
  "status": 422,
  "code": "VALIDATION_ERROR",
  "traceId": "4bf92f3577b34da6",
  "errors": [{ "pointer": "#/budget/budget/minimum", "code": "MINIMUM_ABOVE_MAXIMUM" }]
}
```

| Campo     | Para que serve                                                                                                    |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| `code`    | O que o programa usa para decidir. Estável: nunca muda de significado.                                            |
| `status`  | O mesmo código HTTP da resposta.                                                                                  |
| `type`    | Identificador da RFC. Corresponde sempre ao mesmo `code`. É um endereço relativo, e ainda não existe página nele. |
| `title`   | Resumo do tipo de problema, em inglês. Não muda entre ocorrências.                                                |
| `detail`  | Explicação da ocorrência, em inglês, para quem desenvolve. Opcional.                                              |
| `traceId` | Encontra a ocorrência nos registros do servidor.                                                                  |
| `errors`  | O que corrigir. Só vem em `VALIDATION_ERROR` e `PREFERENCES_INCOMPLETE`.                                          |

O campo `instance` da RFC não é usado: o `traceId` já identifica a ocorrência, e o endereço do pedido traria o identificador da sessão para dentro dos registros de erro.

**Um erro nunca contém** rastreamento de pilha, consulta SQL, credencial, token, detalhe da infraestrutura nem dado de outra pessoa. Também não repete o valor recusado, que pode ser privado.

## Como o cliente decide

1. Se conhece o `code`, age conforme a tabela abaixo.
2. Se não conhece, age pelo `status`. Códigos novos podem surgir sem uma versão nova do contrato.
3. Se a resposta não está neste formato, trata como falha de comunicação. Pode ter vindo de um intermediário, e não da API.

A mensagem que a pessoa lê é escolhida pelo aplicativo, em português. `title` e `detail` nunca aparecem na tela.

## Códigos

### Pedido

| Código                  | HTTP | Significado                             | O que fazer                                                    |
| ----------------------- | ---- | --------------------------------------- | -------------------------------------------------------------- |
| `MALFORMED_REQUEST`     | 400  | JSON ou cabeçalho que não pôde ser lido | É defeito do cliente. Registrar e mostrar um erro geral.       |
| `INVALID_CURSOR`        | 400  | Cursor que o servidor não reconhece     | Recomeçar da primeira página.                                  |
| `VALIDATION_ERROR`      | 422  | Um ou mais valores não são aceitos      | Mostrar cada erro de `errors` no campo correspondente.         |
| `PRECONDITION_FAILED`   | 412  | O recurso mudou desde a última leitura  | Ler de novo e mostrar a versão atual. Nunca reenviar por cima. |
| `PRECONDITION_REQUIRED` | 428  | Faltou `If-Match`                       | É defeito do cliente.                                          |
| `RATE_LIMIT_EXCEEDED`   | 429  | Pedidos demais                          | Esperar o tempo de `Retry-After`.                              |

### Identidade

| Código                     | HTTP | Significado                                         | O que fazer                                             |
| -------------------------- | ---- | --------------------------------------------------- | ------------------------------------------------------- |
| `UNAUTHENTICATED`          | 401  | Token de acesso ausente ou vencido                  | Renovar uma vez com `refreshTokens` e repetir o pedido. |
| `INVALID_REFRESH_TOKEN`    | 401  | Refresh token que não vale mais                     | Apagar os tokens e pedir para entrar de novo.           |
| `INVALID_CREDENTIALS`      | 401  | E-mail ou senha incorretos, sem dizer qual          | Pedir para conferir os dois.                            |
| `EMAIL_ALREADY_REGISTERED` | 409  | O e-mail já tem conta                               | Oferecer entrar ou recuperar a senha.                   |
| `RESET_TOKEN_INVALID`      | 409  | Token de redefinição desconhecido, usado ou vencido | Oferecer um novo pedido.                                |

### Sessão

| Código                          | HTTP | Significado                                           | O que fazer                                              |
| ------------------------------- | ---- | ----------------------------------------------------- | -------------------------------------------------------- |
| `SESSION_NOT_FOUND`             | 404  | A sessão não existe, ou a pessoa não participa dela   | Voltar para a lista de sessões.                          |
| `SESSION_STATE_CONFLICT`        | 409  | O estado atual não permite a operação                 | Ler a sessão de novo e mostrar o estado atual.           |
| `IDEMPOTENCY_KEY_IN_USE`        | 409  | O primeiro pedido com a chave ainda está em andamento | Esperar e repetir com a mesma chave.                     |
| `PREFERENCES_INCOMPLETE`        | 409  | Há pergunta sem resposta. `errors` diz quais.         | Levar a pessoa à primeira que falta.                     |
| `PREFERENCES_ALREADY_CONFIRMED` | 409  | Para alterar, é preciso reabrir antes                 | Ler a sessão de novo. Se quis alterar, oferecer reabrir. |
| `PREFERENCES_NOT_CONFIRMED`     | 409  | Não há confirmação para desfazer                      | Ler a sessão de novo.                                    |
| `OWN_PROPOSAL`                  | 403  | Quem propôs o lugar não pode aceitá-lo                | Mostrar que falta a resposta do outro.                   |
| `PROPOSAL_NOT_PENDING`          | 409  | A proposta foi substituída ou já foi aceita           | Ler a sessão de novo e mostrar o lugar atual.            |

### Convite

| Código                | HTTP | Significado                                                                   | O que fazer                                   |
| --------------------- | ---- | ----------------------------------------------------------------------------- | --------------------------------------------- |
| `INVITATION_INVALID`  | 404  | O convite não existe, foi usado, foi substituído ou é de uma sessão encerrada | Sugerir pedir um convite novo.                |
| `INVITATION_EXPIRED`  | 409  | O prazo de 7 dias passou                                                      | Sugerir pedir um convite novo.                |
| `ALREADY_PARTICIPANT` | 409  | Quem criou a sessão abriu o próprio convite                                   | Explicar que o convite é para a outra pessoa. |

### Matching e recomendações

| Código                      | HTTP | Significado                                           | O que fazer               |
| --------------------------- | ---- | ----------------------------------------------------- | ------------------------- |
| `MATCH_RESULT_NOT_FOUND`    | 404  | Ainda não há resultado, ou ele deixou de valer        | Ler a sessão de novo.     |
| `SEARCH_ORIGIN_REQUIRED`    | 409  | Falta um lugar aceito pelos dois                      | Levar à escolha do lugar. |
| `RECOMMENDATIONS_NOT_FOUND` | 404  | Ainda não há recomendações, ou elas deixaram de valer | Oferecer a busca.         |
| `EXPERIENCE_NOT_FOUND`      | 404  | A experiência não existe ou deixou de ser oferecida   | Voltar para a lista.      |

### Servidor

| Código                | HTTP | Significado                               | O que fazer                                         |
| --------------------- | ---- | ----------------------------------------- | --------------------------------------------------- |
| `SERVICE_UNAVAILABLE` | 503  | Algo de que a API depende está fora do ar | Oferecer nova tentativa, respeitando `Retry-After`. |
| `INTERNAL_ERROR`      | 500  | Falha inesperada                          | Mostrar um erro geral com o `traceId`.              |

Dois códigos da lista inicial não foram adotados, porque outro já cobre o caso: `SESSION_PARTICIPANT_LIMIT_REACHED` (um convite usado é `INVITATION_INVALID`, e convidar com a sessão completa é `SESSION_STATE_CONFLICT`) e `MATCHING_NOT_AVAILABLE` (`SESSION_STATE_CONFLICT`).

## Erros de um valor

`pointer` diz onde está o problema: um JSON Pointer para o corpo (`#/budget/kind`) ou o nome do parâmetro (`limit`). Em `PREFERENCES_INCOMPLETE`, ele aponta para uma propriedade de `answers`.

| Código                  | Significado                                                     |
| ----------------------- | --------------------------------------------------------------- |
| `REQUIRED`              | Falta o valor                                                   |
| `INVALID_FORMAT`        | O tipo ou o formato não é o esperado                            |
| `OUT_OF_RANGE`          | Passa do limite de valor, de tamanho ou de quantidade           |
| `UNKNOWN_PROPERTY`      | A propriedade não existe                                        |
| `UNKNOWN_CATALOG_CODE`  | O item não existe no catálogo                                   |
| `UNSUPPORTED_CURRENCY`  | A moeda não é aceita. Hoje só `BRL` (BR-MONEY-003).             |
| `CURRENCY_MISMATCH`     | O mínimo e o máximo estão em moedas diferentes (BR-MONEY-002)   |
| `MINIMUM_ABOVE_MAXIMUM` | O mínimo passa do máximo (BR-BUDGET-001)                        |
| `CONSENT_REQUIRED`      | Falta o consentimento para uma restrição sensível (BR-PREF-005) |

## Do domínio para o HTTP

O domínio recusa uma operação com um código próprio, sem saber que existe HTTP. A tradução fica na borda do backend. No aplicativo acontece o inverso: `infrastructure` traduz o erro da API antes de ele chegar às telas.

| Recusa do domínio                        | Resposta                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| `NOT_A_PARTICIPANT`                      | `404 SESSION_NOT_FOUND`. Dizer "não participa" revelaria que a sessão existe. |
| `NOT_ALLOWED_IN_STATUS`                  | `409 SESSION_STATE_CONFLICT`                                                  |
| `ALREADY_PARTICIPANT`                    | `409 ALREADY_PARTICIPANT`                                                     |
| `PREFERENCES_ALREADY_CONFIRMED`          | `409 PREFERENCES_ALREADY_CONFIRMED`                                           |
| `PREFERENCES_NOT_CONFIRMED`              | `409 PREFERENCES_NOT_CONFIRMED`                                               |
| `CURRENCY_MISMATCH`                      | `422`, em `errors`                                                            |
| `MINIMUM_ABOVE_MAXIMUM`                  | `422`, em `errors`                                                            |
| `INVALID_AMOUNT`                         | `422` com `OUT_OF_RANGE` ou `INVALID_FORMAT`                                  |
| `INVALID_CURRENCY`                       | `422` com `INVALID_FORMAT`                                                    |
| `INVALID_LATITUDE` e `INVALID_LONGITUDE` | `422` com `OUT_OF_RANGE`                                                      |
| `EMPTY_IDENTIFIER`                       | Não chega à resposta. Um identificador de endereço inválido é um `404`.       |

### No backend Java

Orientação para a Etapa 16. Nada disso foi implementado nem testado.

| Origem no Spring                                            | Resposta                                                                                          |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Corpo que não é JSON (`HttpMessageNotReadableException`)    | `400 MALFORMED_REQUEST`                                                                           |
| Jakarta Bean Validation (`MethodArgumentNotValidException`) | `422 VALIDATION_ERROR`. O padrão do Spring é `400`.                                               |
| Valor de enumeração ou propriedade desconhecida             | `422 VALIDATION_ERROR`. A falha nasce na leitura do JSON e seria um `400` sem tratamento próprio. |
| Recusa do domínio                                           | A tabela anterior                                                                                 |
| Falta de autenticação, no Spring Security                   | `401`, em um `AuthenticationEntryPoint`. Ela acontece antes dos controllers.                      |
| Versão desatualizada                                        | `412 PRECONDITION_FAILED`                                                                         |
| Qualquer outra exceção                                      | `500 INTERNAL_ERROR`, sem detalhes. A pilha vai só para o registro.                               |

Um único `@RestControllerAdvice` faz a tradução, com o `ProblemDetail` do Spring. As extensões `code`, `traceId` e `errors` entram nas propriedades dele. O Spring costuma preencher `instance` com o endereço do pedido: confirme como omiti-lo.
