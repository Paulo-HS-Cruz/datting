# Regras de negócio

Fonte única das regras do Datting. Cada regra tem um identificador estável, citado no código e nos testes. Um identificador nunca é reutilizado nem muda de significado.

## Como ler

| Tipo de afirmação     | Exemplo                                           | Onde fica                                                  |
| --------------------- | ------------------------------------------------- | ---------------------------------------------------------- |
| Requisito de produto  | Duas pessoas escolhem juntas uma experiência      | [vision.md](./vision.md)                                   |
| Regra de negócio      | Uma sessão tem no máximo dois participantes       | Este documento, `BR-`                                      |
| Política de segurança | Só participantes acessam a sessão                 | Este documento, `BR-PRIVACY-`                              |
| Regra de apresentação | Qual mensagem aparece quando a entrada é recusada | Junto da tela, quando ela existir                          |
| Restrição técnica     | O domínio não importa React                       | [mobile.md](../../apps/mobile/docs/architecture/mobile.md) |
| Contrato da API       | Como o pedido e a resposta de cada regra são      | [traceability.md](../contracts/traceability.md)            |

**Origem:** _confirmada_ veio de uma definição de produto. Quando ela respondeu a uma pergunta nossa, a decisão `DP-` aparece ao lado. _Inferida_ é uma dedução nossa e pode mudar.

**Situação:** _no código_ tem implementação e teste no aplicativo. _Documentada_ ainda não. Em todos os casos, **quem garante a regra é o backend**: o aplicativo só antecipa a resposta.

## Sessão

| ID             | Regra                                                                                                                                                  | Origem                      | Situação                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- | ------------------------------------------- |
| BR-SESSION-001 | Toda sessão tem um criador.                                                                                                                            | Confirmada                  | No código                                   |
| BR-SESSION-002 | Uma sessão tem no máximo dois participantes.                                                                                                           | Confirmada                  | No código                                   |
| BR-SESSION-003 | O mesmo usuário não ocupa as duas posições.                                                                                                            | Confirmada                  | No código                                   |
| BR-SESSION-004 | O convidado só entra com um convite válido.                                                                                                            | Confirmada                  | Documentada                                 |
| BR-SESSION-005 | Cada participante tem as próprias preferências e só altera e confirma as suas, nos dois fluxos.                                                        | Confirmada                  | No código, quanto à confirmação             |
| BR-SESSION-006 | O matching só pode começar depois que os dois confirmarem as preferências necessárias.                                                                 | Confirmada                  | No código                                   |
| BR-SESSION-007 | Uma sessão encerrada não aceita alterações incompatíveis com seu estado.                                                                               | Confirmada                  | No código                                   |
| BR-SESSION-008 | Um participante não é substituído por outra pessoa.                                                                                                    | Confirmada (DP-001)         | No código                                   |
| BR-SESSION-009 | Antes da conclusão, qualquer participante pode cancelar ou sair. Os dois casos encerram a sessão.                                                      | Confirmada (DP-002, DP-005) | No código                                   |
| BR-SESSION-010 | Uma sessão encerrada não é reaberta.                                                                                                                   | Confirmada (DP-006)         | No código                                   |
| BR-SESSION-011 | O criador pode confirmar as preferências antes de o convidado entrar.                                                                                  | Confirmada (DP-010)         | No código                                   |
| BR-SESSION-012 | Até a escolha da experiência, quem confirmou pode alterar as próprias preferências. Isso desfaz só a confirmação dele e invalida o resultado anterior. | Confirmada (DP-007)         | No código, quanto à confirmação e ao estado |
| BR-SESSION-013 | Uma sessão que não foi concluída expira 30 dias depois de criada.                                                                                      | Confirmada (DP-003, DP-021) | Documentada                                 |
| BR-SESSION-014 | A sessão é concluída quando os dois aprovam a mesma experiência, e não depois do encontro.                                                             | Confirmada (DP-008, DP-009) | Documentada                                 |
| BR-SESSION-015 | No fluxo colaborativo, cada participante usa o próprio aparelho.                                                                                       | Confirmada (DP-019)         | Documentada                                 |

Os estados e as transições estão em [session-lifecycle.md](../architecture/session-lifecycle.md).

## Convites

| ID            | Regra                                                                                                      | Origem                              | Situação                                 |
| ------------- | ---------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------- |
| BR-INVITE-001 | Um convite serve para uma entrada só e expira 7 dias depois de emitido.                                    | Confirmada (DP-003, DP-004, DP-021) | Documentada                              |
| BR-INVITE-002 | Só um convite vale por vez. Enquanto ninguém entrou, o criador pode emitir outro, que invalida o anterior. | Confirmada (DP-004)                 | No código, quanto a poder emitir de novo |

## Preferências e restrições

| ID          | Regra                                                                                                                                                                       | Origem                      | Situação    |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ----------- |
| BR-PREF-001 | Uma restrição elimina opções. Uma preferência só muda a relevância.                                                                                                         | Confirmada                  | Documentada |
| BR-PREF-002 | Informação ausente é "não informada". Nunca é tratada como ausência de restrição.                                                                                           | Confirmada                  | Documentada |
| BR-PREF-003 | O matching usa a cópia confirmada para a sessão, e não o perfil atual.                                                                                                      | Inferida                    | Documentada |
| BR-PREF-004 | O catálogo de interesses começa com sete: gastronomia, cultura, natureza, entretenimento, esportes, música e ar livre.                                                      | Confirmada (DP-012, DP-022) | Documentada |
| BR-PREF-005 | Só se pede uma restrição que elimina opções. As sensíveis exigem consentimento específico.                                                                                  | Confirmada (DP-013)         | Documentada |
| BR-PREF-006 | Para confirmar, é preciso responder a cada pergunta. "Não quero informar" é sempre uma resposta possível.                                                                   | Confirmada (DP-012, DP-022) | Documentada |
| BR-PREF-007 | As restrições da primeira versão são as alimentares e as de acessibilidade, em listas fechadas, e também o orçamento e a distância, quando a pessoa disser que são limites. | Confirmada (DP-023)         | Documentada |

## Valores

| ID            | Regra                                                                                               | Origem                    | Situação    |
| ------------- | --------------------------------------------------------------------------------------------------- | ------------------------- | ----------- |
| BR-MONEY-001  | Um valor é um inteiro não negativo na menor unidade da moeda, sempre com a moeda identificada.      | Confirmada                | No código   |
| BR-MONEY-002  | Não há conversão. Valores em moedas diferentes não são comparados.                                  | Confirmada                | No código   |
| BR-MONEY-003  | Na primeira versão, os orçamentos são só em BRL.                                                    | Confirmada (DP-014)       | Documentada |
| BR-BUDGET-001 | O orçamento mínimo não passa do máximo.                                                             | Confirmada                | No código   |
| BR-BUDGET-002 | Todo orçamento diz se é por pessoa ou total para os dois.                                           | Confirmada                | No código   |
| BR-BUDGET-003 | Dois orçamentos se combinam pela faixa que serve aos dois.                                          | Confirmada (DP-014)       | Documentada |
| BR-BUDGET-004 | Para comparar um orçamento por pessoa com um total, o total é o dobro do valor por pessoa.          | Confirmada (DP-024)       | Documentada |
| BR-BUDGET-005 | Sem faixa em comum, os dois são avisados, sem ver os valores um do outro.                           | Confirmada (DP-024)       | Documentada |
| BR-GEO-001    | A latitude fica entre -90 e 90, e a longitude, entre -180 e 180. Valores não finitos são recusados. | Confirmada                | No código   |
| BR-SEARCH-001 | A busca parte de um lugar escolhido pelos dois, e a posição de cada um não é exposta.               | Confirmada (DP-015)       | Documentada |
| BR-SEARCH-002 | Um participante propõe o lugar e o outro aceita.                                                    | Confirmada (DP-025)       | Documentada |
| BR-SEARCH-003 | Cada participante informa até onde aceita ir a partir do lugar, e vale a menor distância.           | Confirmada (DP-025)       | Documentada |
| BR-SEARCH-004 | Sem um lugar aceito, o matching pode acontecer, mas a busca de experiências não.                    | Inferida de BR-SEARCH-001 | Documentada |

## Matching

| ID           | Regra                                                                                                             | Origem              | Situação    |
| ------------ | ----------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| BR-MATCH-001 | A pontuação mede interesses para um encontro. Nunca é apresentada como avaliação científica de afinidade amorosa. | Confirmada          | Documentada |
| BR-MATCH-002 | O matching não classifica personalidade nem deduz atributos sensíveis.                                            | Confirmada          | Documentada |
| BR-MATCH-003 | A pontuação é um inteiro de 0 a 100 e sempre aparece com a justificativa.                                         | Confirmada (DP-018) | Documentada |

## Recomendações

| ID         | Regra                                                                                                                                                      | Origem              | Situação    |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| BR-REC-001 | Nenhuma recomendação ignora uma restrição obrigatória de qualquer um dos dois.                                                                             | Confirmada          | Documentada |
| BR-REC-002 | Preço ou característica desconhecida não garante que a experiência atende.                                                                                 | Confirmada          | Documentada |
| BR-REC-003 | Dados de estabelecimentos nunca são inventados.                                                                                                            | Confirmada          | Documentada |
| BR-REC-004 | Quando não se sabe se uma experiência respeita uma restrição, ela aparece separada, com o aviso do que falta confirmar. Nunca é apresentada como adequada. | Confirmada (DP-020) | Documentada |

## Privacidade

| ID             | Regra                                                                                                                | Origem              | Situação    |
| -------------- | -------------------------------------------------------------------------------------------------------------------- | ------------------- | ----------- |
| BR-PRIVACY-001 | Participar de uma sessão não dá acesso ao perfil privado da outra pessoa.                                            | Confirmada          | Documentada |
| BR-PRIVACY-002 | Só os participantes acessam uma sessão.                                                                              | Inferida            | Documentada |
| BR-PRIVACY-003 | Cada participante vê os interesses em comum. As restrições que podem ser mostradas aparecem sem dizer de quem são.   | Confirmada (DP-016) | Documentada |
| BR-PRIVACY-004 | As restrições alimentares e de acessibilidade filtram as opções, mas nunca são mostradas ao outro participante.      | Confirmada (DP-026) | Documentada |
| BR-PRIVACY-005 | Antes de informar uma restrição que pode ser mostrada, a pessoa é avisada de que o outro pode deduzir de quem ela é. | Inferida de DP-026  | Documentada |
| BR-PRIVACY-006 | O matching calcula as divergências entre os dois, mas nunca as mostra a nenhum participante.                         | Confirmada (DP-037) | Documentada |

As implicações estão em [domain.md](../architecture/domain.md#segurança-e-privacidade).

## Hipóteses

O código ou o modelo segue as hipóteses abertas porque precisava de um ponto de partida. Nenhuma é requisito.

| ID     | Hipótese                                                            | Situação                                   |
| ------ | ------------------------------------------------------------------- | ------------------------------------------ |
| HY-001 | O criador é sempre o primeiro participante.                         | Aberta                                     |
| HY-002 | As preferências só são confirmadas depois que o convidado entra.    | Descartada por DP-010. Vale BR-SESSION-011 |
| HY-003 | Todo participante é um usuário identificado, inclusive o convidado. | Aberta, até DP-011                         |
| HY-004 | A sessão sai do rascunho quando o primeiro convite é emitido.       | Aberta                                     |
| HY-005 | Quem já confirmou não pode alterar.                                 | Descartada por DP-007. Vale BR-SESSION-012 |

## Decisões aprovadas

Aprovadas em 2026-12-12, exceto a DP-037, aprovada em 2026-12-14. A regra correspondente é a que vale. Esta tabela registra só de onde ela veio.

| ID     | Pergunta                                                                                    | Decisão                                                                                                                                | Regra                         |
| ------ | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| DP-001 | Um participante pode ser substituído?                                                       | Não. Cria-se outra sessão.                                                                                                             | BR-SESSION-008                |
| DP-002 | Um participante pode sair?                                                                  | Sim, e a saída encerra a sessão.                                                                                                       | BR-SESSION-009                |
| DP-003 | Convites e sessões expiram?                                                                 | Sim, com prazo curto para o convite e maior para a sessão. Os prazos estão em DP-021.                                                  | BR-INVITE-001, BR-SESSION-013 |
| DP-004 | Um convite pode ser reutilizado?                                                            | Não. Vale um por vez, e emitir outro invalida o anterior.                                                                              | BR-INVITE-001, BR-INVITE-002  |
| DP-005 | Quem pode cancelar, e até quando?                                                           | Qualquer participante, antes da conclusão.                                                                                             | BR-SESSION-009                |
| DP-006 | Uma sessão encerrada pode ser reaberta?                                                     | Não. Cria-se outra.                                                                                                                    | BR-SESSION-010                |
| DP-007 | Dá para alterar as preferências depois de confirmar?                                        | Sim, até a escolha da experiência.                                                                                                     | BR-SESSION-012                |
| DP-008 | Quando a sessão é concluída?                                                                | Na escolha. O Datting não sabe se o encontro aconteceu.                                                                                | BR-SESSION-014                |
| DP-009 | Os dois precisam aprovar a experiência?                                                     | Sim.                                                                                                                                   | BR-SESSION-014                |
| DP-010 | O criador confirma antes de o convidado entrar?                                             | Pode.                                                                                                                                  | BR-SESSION-011                |
| DP-012 | Qual é o catálogo, e o que é obrigatório?                                                   | Começar pequeno e aceitar "não quero informar". Os itens estão em DP-022.                                                              | BR-PREF-004, BR-PREF-006      |
| DP-013 | Quais restrições existem?                                                                   | Só as que eliminam opções, com consentimento específico. A lista está em DP-023.                                                       | BR-PREF-005                   |
| DP-014 | Quais moedas, e como combinar orçamentos?                                                   | Só BRL, pela faixa que serve aos dois. Os casos difíceis estão em DP-024.                                                              | BR-MONEY-003, BR-BUDGET-003   |
| DP-015 | A busca parte de onde?                                                                      | De um lugar escolhido pelos dois. O modo de escolher e o raio estão em DP-025.                                                         | BR-SEARCH-001                 |
| DP-016 | O que cada um vê sobre o outro?                                                             | Interesses em comum, e restrições sem dizer de quem são. As sensíveis são exceção: DP-026.                                             | BR-PRIVACY-003                |
| DP-018 | O que a pontuação significa?                                                                | Um inteiro de 0 a 100, sempre com a justificativa.                                                                                     | BR-MATCH-003                  |
| DP-019 | No fluxo colaborativo, um aparelho ou dois?                                                 | Cada um usa o seu.                                                                                                                     | BR-SESSION-015                |
| DP-020 | E quando não se sabe se a experiência respeita uma restrição?                               | Aparece separada, com aviso.                                                                                                           | BR-REC-004                    |
| DP-021 | Qual é o prazo do convite e o da sessão?                                                    | 7 dias para o convite e 30 para a sessão.                                                                                              | BR-INVITE-001, BR-SESSION-013 |
| DP-022 | Quais interesses, e o que é obrigatório antes de confirmar?                                 | Os sete já citados. Toda pergunta exige resposta, e "não quero informar" conta.                                                        | BR-PREF-004, BR-PREF-006      |
| DP-023 | Quais restrições entram na primeira versão?                                                 | Alimentares e de acessibilidade, em listas fechadas. Orçamento e distância, quando forem limites. Os itens das listas estão em DP-027. | BR-PREF-007                   |
| DP-024 | Como combinar um orçamento por pessoa com um total? E sem faixa em comum?                   | O total é o dobro do valor por pessoa. Sem faixa em comum, avisar sem mostrar valores.                                                 | BR-BUDGET-004, BR-BUDGET-005  |
| DP-025 | Como os dois escolhem o lugar, e quem define o raio?                                        | Um propõe e o outro aceita. Vale a menor distância.                                                                                    | BR-SEARCH-002, BR-SEARCH-003  |
| DP-026 | O outro pode ver uma restrição sensível, se com duas pessoas dá para deduzir de quem ela é? | Não. Ela filtra as opções, mas não é mostrada.                                                                                         | BR-PRIVACY-004                |
| DP-037 | As divergências entre os dois podem ser mostradas?                                          | Não. São calculadas, mas nenhum dos dois as vê.                                                                                        | BR-PRIVACY-006                |

## Decisões pendentes

As de DP-028 em diante surgiram ao escrever os [contratos da API](../contracts/api-conventions.md). As operações que dependem delas estão marcadas como `preliminary` ou ficaram em [proposals.md](../contracts/proposals.md). A coluna **Quando** diz até que momento cada uma precisa ser respondida, e as etapas estão no [roadmap](./roadmap.md).

A coluna **Sugestão** é um ponto de partida para a conversa, não uma decisão.

| ID     | Pergunta                                                                                                                                                       | Sugestão                                                                                                           | Quando                                 |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| DP-011 | O convidado precisa de conta para entrar?                                                                                                                      | Definir junto com a autenticação. Até lá, vale HY-003.                                                             | Etapa 21                               |
| DP-017 | Por quanto tempo os dados ficam guardados? Como são excluídos? Há idade mínima?                                                                                | Decidir com apoio jurídico.                                                                                        | Antes de guardar dados reais           |
| DP-027 | Quais itens entram nas listas de restrições alimentares e de acessibilidade?                                                                                   | Montar as listas com quem tem essas restrições. O contrato leva o código do item, e por isso não depende da lista. | Antes da tela de preferências          |
| DP-028 | O que um participante vê para reconhecer o outro? Hoje a sessão só traz um identificador.                                                                      | Um nome escolhido pela pessoa, visível só dentro da sessão.                                                        | Etapa 22                               |
| DP-029 | Qual é o maior raio de busca aceito? E se nenhum dos dois informar o seu?                                                                                      | Um máximo que cubra uma região metropolitana, usado também quando ninguém informa.                                 | Etapa 23                               |
| DP-030 | O que mostrar se alguém preferiu não informar os interesses?                                                                                                   | Não mostrar pontuação, e sim o que falta. As recomendações continuam possíveis.                                    | Etapa 26                               |
| DP-031 | Quando não se sabe se uma experiência respeita uma restrição sensível, o que o outro vê? BR-REC-004 pede o aviso, e BR-PRIVACY-004 proíbe mostrar a restrição. | Um aviso geral para ele, como "confirme os detalhes com o local", e o motivo exato só para quem informou.          | Etapa 28                               |
| DP-032 | Que texto a pessoa aceita ao informar uma restrição sensível, e o que acontece se ela voltar atrás?                                                            | Decidir com apoio jurídico. Guardar a versão do texto e a data, e apagar a resposta na revogação.                  | Etapa 23, antes de guardar dados reais |
| DP-033 | O lugar da busca pode mudar depois de aceito? O que acontece com as recomendações?                                                                             | Pode, com uma nova proposta aceita. As recomendações e as escolhas anteriores deixam de valer.                     | Etapa 24                               |
| DP-034 | O criador precisa cancelar um convite sem emitir outro e sem cancelar a sessão?                                                                                | Não na primeira versão.                                                                                            | Etapa 25                               |
| DP-035 | Cada um aprova uma experiência por vez ou várias? Vê a escolha do outro antes de escolher?                                                                     | Uma por vez, e vê a do outro.                                                                                      | Etapa 29                               |
| DP-036 | A pessoa precisa confirmar o e-mail para usar a conta?                                                                                                         | Sim, antes de convidar ou aceitar um convite. Também evita que o cadastro revele quem tem conta.                   | Etapa 21                               |
