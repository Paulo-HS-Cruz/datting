# Rastreabilidade

Liga cada regra de [business-rules.md](../product/business-rules.md) às operações de [openapi.yaml](./openapi.yaml). Ao mudar uma regra ou uma operação, atualize a linha correspondente aqui.

**Decisão:** _aprovada_ vem de uma definição de produto, _inferida_ é dedução nossa. Uma `DP-` ao lado indica o que ainda está em aberto.

O aplicativo pode antecipar qualquer verificação, mas quem garante é o backend. A coluna **Backend** diz o que ele precisa fazer além de validar o formato.

## Sessão

| Regra          | Resumo                                           | Operações                                             | Schemas                   | Erros                                      | Backend                                                  | Decisão                         |
| -------------- | ------------------------------------------------ | ----------------------------------------------------- | ------------------------- | ------------------------------------------ | -------------------------------------------------------- | ------------------------------- |
| BR-SESSION-001 | Toda sessão tem um criador                       | `createDatingSession`                                 | `DatingSession`           | `UNAUTHENTICATED`                          | Usa a identidade do token. Não aceita outra.             | Aprovada                        |
| BR-SESSION-002 | No máximo dois participantes                     | `acceptInvitation`                                    | `DatingSession`           | `INVITATION_INVALID`                       | Usa o convite e ocupa a vaga em uma operação só          | Aprovada                        |
| BR-SESSION-003 | A mesma pessoa não ocupa as duas posições        | `acceptInvitation`                                    | `Participant`             | `ALREADY_PARTICIPANT`                      | Compara com o criador                                    | Aprovada                        |
| BR-SESSION-004 | Só entra com convite válido                      | `acceptInvitation`                                    | `AcceptInvitationRequest` | `INVITATION_INVALID`, `INVITATION_EXPIRED` | Confere existência, prazo, uso e substituição            | Aprovada. Conta exigida? DP-011 |
| BR-SESSION-005 | Cada um altera e confirma só o que é seu         | `replaceMySessionPreferences`, `confirmMyPreferences` | `SessionPreferences`      | `SESSION_NOT_FOUND`                        | Usa a identidade do token. Não há endereço para o outro. | Aprovada                        |
| BR-SESSION-006 | O matching espera as duas confirmações           | `confirmMyPreferences`, `requestMatching`             | `DatingSessionStatus`     | `SESSION_STATE_CONFLICT`                   | Muda para `READY_FOR_MATCHING` na segunda confirmação    | Aprovada                        |
| BR-SESSION-007 | Sessão encerrada não aceita alterações           | Todas as que alteram a sessão                         | `DatingSessionStatus`     | `SESSION_STATE_CONFLICT`                   | Confere o estado na mesma transação da mudança           | Aprovada                        |
| BR-SESSION-008 | Participante não é substituído                   | Nenhuma permite                                       | `DatingSession`           | `SESSION_STATE_CONFLICT`                   | Recusa convites com a sessão completa                    | Aprovada                        |
| BR-SESSION-009 | Cancelar ou sair encerra para os dois            | `cancelDatingSession`                                 | `DatingSession`           | `SESSION_STATE_CONFLICT`                   | Encerra e invalida o convite em aberto                   | Aprovada                        |
| BR-SESSION-010 | Sessão encerrada não reabre                      | Nenhuma permite                                       | `DatingSessionStatus`     | `SESSION_STATE_CONFLICT`                   | Não sai de um estado final                               | Aprovada                        |
| BR-SESSION-011 | O criador confirma antes da entrada do convidado | `confirmMyPreferences`                                | `Participant`             | `PREFERENCES_ALREADY_CONFIRMED`            | Aceita em `DRAFT` e `AWAITING_PARTICIPANT`               | Aprovada                        |
| BR-SESSION-012 | Alterar desfaz a confirmação e o resultado       | `reopenMyPreferences`                                 | `DatingSession`           | `PREFERENCES_NOT_CONFIRMED`                | Invalida resultado e recomendações na mesma operação     | Aprovada                        |
| BR-SESSION-013 | Expira 30 dias depois de criada                  | `getDatingSession`, `listDatingSessions`              | `DatingSession`           | -                                          | Calcula o prazo e encerra. Informa `expiresAt`.          | Aprovada                        |
| BR-SESSION-014 | Conclui quando os dois aprovam a mesma           | [Proposta](./proposals.md#escolha-da-experiência)     | -                         | -                                          | Conclui na segunda aprovação                             | Aprovada. Como aprovar? DP-035  |
| BR-SESSION-015 | Cada um usa o próprio aparelho                   | Nenhuma específica                                    | -                         | -                                          | Nenhuma. Os dois fluxos usam as mesmas operações.        | Aprovada                        |

## Convites

| Regra         | Resumo                                   | Operações                              | Schemas             | Erros                                      | Backend                                               | Decisão                   |
| ------------- | ---------------------------------------- | -------------------------------------- | ------------------- | ------------------------------------------ | ----------------------------------------------------- | ------------------------- |
| BR-INVITE-001 | Serve para uma entrada e vale 7 dias     | `createInvitation`, `acceptInvitation` | `CreatedInvitation` | `INVITATION_INVALID`, `INVITATION_EXPIRED` | Gera o token, guarda só o hash e calcula o prazo      | Aprovada                  |
| BR-INVITE-002 | Um por vez. Um novo invalida o anterior. | `createInvitation`, `acceptInvitation` | `ActiveInvitation`  | `INVITATION_INVALID`                       | Invalida o anterior e emite o novo em uma operação só | Aprovada. Revogar? DP-034 |

## Preferências e restrições

| Regra       | Resumo                                               | Operações                                                                 | Schemas                                 | Erros                    | Backend                                               | Decisão                             |
| ----------- | ---------------------------------------------------- | ------------------------------------------------------------------------- | --------------------------------------- | ------------------------ | ----------------------------------------------------- | ----------------------------------- |
| BR-PREF-001 | Restrição elimina, preferência só muda a relevância  | `requestRecommendations`                                                  | `PreferenceKind`                        | -                        | Aplica as restrições antes de ordenar                 | Aprovada                            |
| BR-PREF-002 | Ausência de informação não é ausência de restrição   | `replaceMyPreferences`, `replaceMySessionPreferences`                     | `PreferenceAnswers`, `DeclinedAnswer`   | -                        | Guarda a diferença entre `null`, `DECLINED` e `NONE`  | Aprovada                            |
| BR-PREF-003 | O matching usa a cópia confirmada                    | `confirmMyPreferences`, `requestMatching`                                 | `SessionPreferences`, `MatchResult`     | -                        | Grava a cópia imutável junto com a confirmação        | Inferida                            |
| BR-PREF-004 | O catálogo começa com sete interesses                | `listInterests`, `replaceMyPreferences`, `replaceMySessionPreferences`    | `InterestList`, `CatalogItem`           | `VALIDATION_ERROR`       | Mantém o catálogo e recusa códigos que não estão nele | Aprovada                            |
| BR-PREF-005 | Restrição sensível exige consentimento               | `replaceMyPreferences`, `replaceMySessionPreferences`                     | `InformedRestrictions`                  | `VALIDATION_ERROR`       | Registra o consentimento junto com a resposta         | Aprovada. Texto e revogação? DP-032 |
| BR-PREF-006 | Só confirma quem respondeu a tudo                    | `confirmMyPreferences`                                                    | `PreferenceAnswers`                     | `PREFERENCES_INCOMPLETE` | Recusa se alguma resposta for `null`                  | Aprovada                            |
| BR-PREF-007 | Restrições em listas fechadas, orçamento e distância | `listRestrictions`, `replaceMyPreferences`, `replaceMySessionPreferences` | `RestrictionLists`, `RestrictionAnswer` | `VALIDATION_ERROR`       | Mantém as listas                                      | Aprovada. Quais itens? DP-027       |

## Valores e lugar

| Regra         | Resumo                                     | Operações                                                                       | Schemas                | Erros                                  | Backend                                              | Decisão                         |
| ------------- | ------------------------------------------ | ------------------------------------------------------------------------------- | ---------------------- | -------------------------------------- | ---------------------------------------------------- | ------------------------------- |
| BR-MONEY-001  | Inteiro na menor unidade, com a moeda      | Todas com valores                                                               | `Money`                | `VALIDATION_ERROR`                     | Nunca usa número com casas decimais                  | Aprovada                        |
| BR-MONEY-002  | Sem conversão nem comparação entre moedas  | `replaceMyPreferences`, `replaceMySessionPreferences`                           | `PriceRange`           | `VALIDATION_ERROR`                     | Recusa mínimo e máximo em moedas diferentes          | Aprovada                        |
| BR-MONEY-003  | Orçamento só em BRL                        | `replaceMyPreferences`, `replaceMySessionPreferences`                           | `InformedBudget`       | `VALIDATION_ERROR`                     | Recusa outra moeda com `UNSUPPORTED_CURRENCY`        | Aprovada                        |
| BR-BUDGET-001 | O mínimo não passa do máximo               | `replaceMyPreferences`, `replaceMySessionPreferences`                           | `PriceRange`           | `VALIDATION_ERROR`                     | O schema não expressa essa regra. Precisa de código. | Aprovada                        |
| BR-BUDGET-002 | Diz se é por pessoa ou total               | `replaceMyPreferences`, `replaceMySessionPreferences`                           | `PriceRange`           | `VALIDATION_ERROR`                     | Nenhuma além do formato                              | Aprovada                        |
| BR-BUDGET-003 | Combina pela faixa que serve aos dois      | `requestMatching`, `requestRecommendations`                                     | `MatchResult`          | -                                      | Calcula. O aplicativo não tem os dois valores.       | Aprovada                        |
| BR-BUDGET-004 | O total é o dobro do valor por pessoa      | `requestMatching`, `requestRecommendations`                                     | `MatchResult`          | -                                      | Dobra o valor por pessoa. Nunca divide o total.      | Aprovada                        |
| BR-BUDGET-005 | Sem faixa em comum, avisa sem valores      | `requestMatching`, `getMatchResult`                                             | `MatchNotice`          | -                                      | Envia o mesmo aviso aos dois                         | Aprovada                        |
| BR-GEO-001    | Limites de latitude e longitude            | `proposeSearchOrigin`                                                           | `GeoPoint`             | `VALIDATION_ERROR`                     | Nenhuma além do formato                              | Aprovada                        |
| BR-SEARCH-001 | Lugar escolhido, e não a posição de alguém | `proposeSearchOrigin`, `getDatingSession`                                       | `SearchOrigin`         | -                                      | Não recebe nem guarda a posição de ninguém           | Aprovada                        |
| BR-SEARCH-002 | Um propõe, o outro aceita                  | `proposeSearchOrigin`, `acceptSearchOrigin`                                     | `SearchOriginProposal` | `OWN_PROPOSAL`, `PROPOSAL_NOT_PENDING` | Confere quem propôs e se a proposta ainda é a atual  | Aprovada. Trocar depois? DP-033 |
| BR-SEARCH-003 | Vale a menor das duas distâncias           | `replaceMyPreferences`, `replaceMySessionPreferences`, `requestRecommendations` | `InformedSearchRadius` | `VALIDATION_ERROR`                     | Calcula. O aplicativo não tem os dois valores.       | Aprovada. Máximo? DP-029        |
| BR-SEARCH-004 | Sem lugar aceito, não há busca             | `requestRecommendations`                                                        | `DatingSession`        | `SEARCH_ORIGIN_REQUIRED`               | Confere antes de buscar                              | Inferida                        |

## Matching e recomendações

| Regra        | Resumo                                       | Operações                                      | Schemas                            | Erros | Backend                                     | Decisão                            |
| ------------ | -------------------------------------------- | ---------------------------------------------- | ---------------------------------- | ----- | ------------------------------------------- | ---------------------------------- |
| BR-MATCH-001 | Não é avaliação de afinidade amorosa         | `requestMatching`, `getMatchResult`            | `MatchResult`                      | -     | Escreve justificativas só sobre interesses  | Aprovada                           |
| BR-MATCH-002 | Não classifica personalidade                 | `requestMatching`                              | `MatchResult`                      | -     | Usa só o que foi informado                  | Aprovada                           |
| BR-MATCH-003 | Inteiro de 0 a 100, com justificativa        | `requestMatching`, `getMatchResult`            | `MatchResult`                      | -     | Nunca envia a pontuação sem `explanation`   | Aprovada. Sem informação? DP-030   |
| BR-REC-001   | Nunca ignora uma restrição obrigatória       | `requestRecommendations`, `getRecommendations` | `RecommendationList`               | -     | Elimina. Não diz quantas nem por quê.       | Aprovada                           |
| BR-REC-002   | Desconhecido não garante que atende          | `getRecommendations`, `getExperience`          | `Experience`, `UnknownInformation` | -     | Envia `null`, nunca um palpite              | Aprovada                           |
| BR-REC-003   | Dados de estabelecimentos não são inventados | `getRecommendations`, `getExperience`          | `Venue`, `Experience`              | -     | Envia só o que a fonte informou, com a data | Aprovada                           |
| BR-REC-004   | O que falta confirmar aparece separado       | `requestRecommendations`, `getRecommendations` | `UnconfirmedRecommendation`        | -     | Separa as duas listas                       | Aprovada. O que o outro vê? DP-031 |

## Privacidade

| Regra          | Resumo                                            | Operações                                     | Schemas                                | Erros               | Backend                                                        | Decisão  |
| -------------- | ------------------------------------------------- | --------------------------------------------- | -------------------------------------- | ------------------- | -------------------------------------------------------------- | -------- |
| BR-PRIVACY-001 | Participar não dá acesso ao perfil do outro       | `getDatingSession`, `getMySessionPreferences` | `Participant`                          | -                   | Envia só o `userId` e se confirmou                             | Aprovada |
| BR-PRIVACY-002 | Só os participantes acessam a sessão              | Todas com `{sessionId}`                       | -                                      | `SESSION_NOT_FOUND` | Confere a participação antes de qualquer outra coisa           | Inferida |
| BR-PRIVACY-003 | Cada um vê os interesses em comum                 | `getMatchResult`                              | `MatchResult`                          | -                   | Envia só a interseção. A API não mostra restrições de ninguém. | Aprovada |
| BR-PRIVACY-004 | Restrições sensíveis nunca são mostradas ao outro | `getRecommendations`                          | `Recommendation`, `UnknownInformation` | -                   | Escreve os textos conforme quem pede                           | Aprovada |
| BR-PRIVACY-005 | Avisar antes de informar o que pode ser mostrado  | Nenhuma                                       | -                                      | -                   | Nenhuma. O aviso é da tela, e hoje nada é mostrado.            | Inferida |
| BR-PRIVACY-006 | Divergências nunca são mostradas                  | `getMatchResult`                              | `MatchResult`                          | -                   | Calcula as divergências, mas não as envia                      | Aprovada |

## Operações sem regra de encontro

| Operação                                    | Requisito de origem                                            | O que falta                                                                        |
| ------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `registerUser`                              | HY-003: todo participante é um usuário identificado            | DP-011, DP-036 e as [decisões técnicas](./security.md#decisões-técnicas-pendentes) |
| `loginUser`, `refreshTokens` e `logoutUser` | O mesmo                                                        | As decisões técnicas                                                               |
| `requestPasswordReset` e `resetPassword`    | Recuperação de acesso, definida na Etapa 13                    | As decisões técnicas                                                               |
| `getCurrentUser`                            | O aplicativo precisa saber quem ele é na sessão                | O nome visível para o outro: DP-028                                                |
| `getMyPreferences`                          | Preferências do perfil, do [glossário](../product/glossary.md) | O formato do consentimento: DP-032                                                 |

## Situação de cada operação

| Situação      | Operações                                                                                                                                                                                                                                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `approved`    | `listInterests`, `createDatingSession`, `listDatingSessions`, `getDatingSession`, `cancelDatingSession`, `confirmMyPreferences`, `reopenMyPreferences`, `proposeSearchOrigin`, `acceptSearchOrigin`, `createInvitation`                                                                                                                                                   |
| `preliminary` | `registerUser`, `loginUser`, `refreshTokens`, `logoutUser`, `requestPasswordReset`, `resetPassword`, `getCurrentUser`, `getMyPreferences`, `replaceMyPreferences`, `listRestrictions`, `getMySessionPreferences`, `replaceMySessionPreferences`, `acceptInvitation`, `requestMatching`, `getMatchResult`, `requestRecommendations`, `getRecommendations`, `getExperience` |

As operações sem requisito suficiente estão em [proposals.md](./proposals.md).
