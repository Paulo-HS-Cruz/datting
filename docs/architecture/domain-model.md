# Modelo de domínio

Os conceitos do Datting, o que os mantém válidos e quais já existem no código. A divisão em módulos está em [domain.md](./domain.md).

## Visão geral

```mermaid
classDiagram
  class DatingSession {
    <<agregado, no código>>
    id
    status
    creator
    guest
  }
  class Participant {
    <<entidade local, no código>>
    userId
    hasConfirmedPreferences
  }
  class Invitation {
    <<entidade, conceito>>
  }
  class PreferenceSnapshot {
    <<valor, conceito>>
  }
  class Budget {
    <<valor, no código>>
    minimum
    maximum
    basis
  }
  class Money {
    <<valor, no código>>
    amountInMinorUnits
    currency
  }
  class GeoPoint {
    <<valor, no código>>
    latitude
    longitude
  }
  class MatchResult {
    <<registro imutável, conceito>>
  }
  class Recommendation {
    <<conceito>>
  }
  class Experience {
    <<entidade externa, conceito>>
  }
  DatingSession *-- "1..2" Participant
  DatingSession *-- "0..*" Invitation
  Participant ..> PreferenceSnapshot : confirma
  PreferenceSnapshot o-- "0..1" Budget
  DatingSession o-- "0..1" GeoPoint : busca perto de
  DatingSession ..> "0..1" Experience : escolhida
  Budget *-- "2" Money
  MatchResult ..> "2" PreferenceSnapshot : compara
  Recommendation ..> MatchResult : se baseia em
  Recommendation ..> Experience : sugere
```

Losango cheio indica parte do mesmo todo. Linha tracejada indica referência.

## Entidades

Uma entidade tem identidade própria e muda ao longo do tempo.

### DatingSession

- **Responsabilidade:** garantir quem participa e em que ponto o planejamento está.
- **Identidade:** `DatingSessionId`, opaco, criado pelo backend.
- **Atributos:** estado, criador e convidado.
- **Invariantes:** BR-SESSION-001, 002, 003 e de 005 a 012.
- **Operações no código:** `createDatingSession`, `inviteParticipant`, `joinSession`, `confirmPreferences`, `reopenPreferences` e `cancelSession`. Cada uma devolve uma nova sessão e não altera a original.
- **Ciclo de vida:** [session-lifecycle.md](./session-lifecycle.md).

O tipo torna certos erros impossíveis de escrever: não há campo para um terceiro participante, e uma sessão em `AWAITING_PARTICIPANT` não pode ter convidado.

### Participant

- **Responsabilidade:** representar um usuário dentro de uma sessão.
- **Identidade:** local. O `UserId` distingue os participantes só dentro da sessão.
- **Atributos:** se já confirmou as preferências. O conteúdo fica fora, por privacidade.
- **Ciclo de vida:** nasce quando a pessoa cria a sessão ou entra nela. Não é substituído (BR-SESSION-008), e a saída encerra a sessão (BR-SESSION-009).
- **Operações:** nenhuma própria. Tudo passa por `DatingSession`.

### Invitation

- **Responsabilidade:** autorizar uma pessoa a entrar em uma sessão.
- **Identidade:** `InvitationId`. O código que vai no link é outra coisa: é uma credencial, e não deve servir de identificador.
- **Relacionamento:** pertence a uma sessão e faz parte do mesmo agregado.
- **Invariantes:** BR-INVITE-001 e BR-INVITE-002. É válido o convite mais recente da sessão, dentro do prazo e ainda não usado.
- **Não está no código.** Só o backend pode verificar a validade. Ele informa a data em que o convite vence, e o aplicativo não calcula o prazo.

### User e UserProfile

`User` pertence à identidade, e aqui só interessa o `UserId`. `UserProfile` não foi modelado, porque nenhuma informação individual além das preferências foi definida.

### Interest

Foi avaliado como entidade e **não é**. É um item de um catálogo, reconhecido pelo código dele. O catálogo começa com sete itens (BR-PREF-004).

### Experience

- **Responsabilidade:** descrever um programa possível: nome, categoria, lugar, faixa de preço estimada, características, disponibilidade e referência da fonte.
- **Identidade:** `ExperienceId`, ligado à referência externa.
- **Invariantes:** cada informação pode ser desconhecida, o que é diferente de "não tem" (BR-REC-002). Nada é inventado (BR-REC-003).
- **Não está no código.** A fonte dos dados não foi escolhida.

## Objetos de valor

Um objeto de valor é definido pelo conteúdo, não muda e só existe se for válido.

| Candidato                   | Decisão             | Motivo                                                                                                                               |
| --------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `UserId`, `DatingSessionId` | No código           | A sessão compara usuários, e trocar um identificador por outro seria um erro silencioso                                              |
| `Money`                     | No código           | BR-MONEY-001 está completa                                                                                                           |
| `Budget`                    | No código           | BR-BUDGET-001 e BR-BUDGET-002 estão completas                                                                                        |
| `GeoPoint`                  | No código           | BR-GEO-001 está completa                                                                                                             |
| `Currency`                  | Atributo de `Money` | Sozinha, seria só um texto de três letras. Aceitar só BRL (BR-MONEY-003) é um limite da entrada de orçamentos, não do que é dinheiro |
| `SearchRadius`              | Adiado              | Cada um informa o seu e vale o menor (BR-SEARCH-003). Nada o usa ainda, e falta um valor máximo. A unidade é metros                  |
| `PreferenceSnapshot`        | Adiado              | O conteúdo está definido, exceto os itens das restrições (DP-027). Nada o usa ainda                                                  |
| `CompatibilityScore`        | Adiado              | A escala está definida (BR-MATCH-003), mas nada a calcula nem a exibe ainda                                                          |
| Demais identificadores      | Adiados             | Serão criados junto com o conceito que identificam                                                                                   |

**Como são feitos:** cada tipo leva uma marca que só existe na compilação. Um objeto qualquer com `latitude` e `longitude` não é aceito como `GeoPoint`: é preciso passar por `createGeoPoint`, que valida. Não há classes nem hierarquia de identificadores.

**Orçamento:** `basis` diz se os limites são por pessoa (`PER_PERSON`) ou para os dois (`TOTAL`). Dois orçamentos se combinam pela faixa que serve aos dois (BR-BUDGET-003). Para comparar bases diferentes, o valor por pessoa é dobrado (BR-BUDGET-004). Nunca se divide o total, o que daria frações de centavo. Combinar cabe ao backend, porque o aplicativo não recebe o orçamento da outra pessoa (BR-BUDGET-005). Quem não informou orçamento não tem `Budget`, o que é diferente de orçamento zero.

## Agregado

`DatingSession` é a raiz e o único agregado definido até agora. O que está dentro muda junto ou não muda.

| Conceito                    | Dentro? | Motivo                                                                                    |
| --------------------------- | :-----: | ----------------------------------------------------------------------------------------- |
| Estado                      |   Sim   | Toda regra depende dele                                                                   |
| Participantes               |   Sim   | O limite de dois e a proibição de repetir exigem ver os dois                              |
| Quem confirmou              |   Sim   | A sessão fica pronta no instante em que o segundo confirma                                |
| Convites                    |   Sim   | Aceitar um convite ocupa a vaga na mesma operação                                         |
| Conteúdo das preferências   |   Não   | É privado, e a sessão é compartilhada. A sessão só sabe que houve confirmação             |
| Resultado de matching       |   Não   | É calculado à parte e pode ser refeito. A sessão guarda a referência                      |
| Recomendações               |   Não   | São muitas e mudam sem alterar a sessão                                                   |
| Lugar de onde a busca parte |   Sim   | É escolhido pelos dois, então é compartilhado (BR-SEARCH-001). Não é a posição de ninguém |
| Aprovações da experiência   |   Sim   | A sessão é concluída no instante em que o segundo aprova a mesma (BR-SESSION-014)         |
| Experiência escolhida       |   Não   | Existe fora da sessão, que guarda a referência                                            |

O lugar da busca, as aprovações e as referências ao resultado e à experiência ainda não estão no código: serão incluídos junto com as operações que os usam. As garantias de consistência que dependem de persistência estão em [domain.md](./domain.md#garantias-que-o-backend-precisa-implementar).

## Preferências e restrições

Estes conceitos ainda não têm código. As regras estão definidas (BR-PREF-004 a BR-PREF-007), mas nenhuma tela ou contrato os usa, e os itens das listas de restrições estão em aberto (DP-027).

| Conceito    | Exemplo                               | Efeito                             |
| ----------- | ------------------------------------- | ---------------------------------- |
| Interesse   | "Gosto de música"                     | Aproxima experiências daquele tema |
| Preferência | "Prefiro lugar calmo"                 | Muda a relevância, nunca elimina   |
| Restrição   | "Não como glúten", "preciso de rampa" | Elimina o que não atende           |

Orçamento, distância, disponibilidade e ambiente podem ser preferência **ou** restrição, conforme a pessoa. "Até R$ 100" pode ser um limite rígido ou um desejo. Quem informa precisa dizer qual dos dois é, e o modelo não deve deduzir.

**Três momentos da mesma informação:**

1. **Perfil:** o que vale em geral. A pessoa muda quando quiser.
2. **Sessão:** parte do perfil e pode ser ajustada para aquele encontro.
3. **Confirmada:** cópia imutável. É a única que o matching lê (BR-PREF-003).

**Três respostas possíveis** para cada restrição: "tenho estas", "não tenho nenhuma" e "não quero informar". A terceira permite confirmar (BR-PREF-006), mas nunca vira a segunda (BR-PREF-002). Quando esse tipo for implementado, as três precisam ser valores distintos, e não uma lista vazia.

### Quando um resultado deixa de valer

| Mudança                               | Efeito sobre o resultado de matching                                                                   |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| No perfil, depois de confirmar        | Nenhum. O resultado usa a cópia confirmada                                                             |
| Nas preferências confirmadas          | Perde a validade, e as recomendações e aprovações também. Só é possível até a escolha (BR-SESSION-012) |
| Na política de matching               | Continua válido para a versão registrada nele. Só muda se for refeito                                  |
| Na experiência, como preço ou horário | O resultado continua. A recomendação precisa ser reavaliada                                            |

## Matching

Um `MatchResult` é um registro imutável: se algo muda, gera-se outro. Ele precisa conter:

- os dois participantes e as cópias confirmadas que foram comparadas;
- os interesses em comum e as divergências, que nunca são mostradas (BR-PRIVACY-006);
- as restrições que valem para o encontro, somando as dos dois;
- a pontuação e as justificativas;
- a versão da política usada, para explicar depois como se chegou ali.

**Escala (BR-MATCH-003):** inteiro de 0 a 100. Zero significa nenhuma coincidência encontrada, e 100, coincidência total **no que foi informado**. Casas decimais sugeririam uma precisão que o cálculo não tem. Não é probabilidade nem porcentagem de afinidade amorosa (BR-MATCH-001). Ela sempre aparece com a justificativa. Propomos que a justificativa diga também quanta informação foi usada: 100 com um interesse informado não vale o mesmo que 80 com dez.

O cálculo, os pesos e a tecnologia não foram definidos.

## Recomendações

| Conceito         | Responde a                                       | Depende de            |
| ---------------- | ------------------------------------------------ | --------------------- |
| `MatchResult`    | O que estas duas pessoas têm em comum?           | Preferências dos dois |
| `Experience`     | O que existe para fazer?                         | Fonte externa         |
| `Venue`          | Onde acontece?                                   | Fonte externa         |
| `Recommendation` | Por que esta experiência serve para esta sessão? | Os anteriores         |

Uma recomendação referencia a experiência e o resultado que a originou, e traz relevância e justificativa.

**Elegibilidade vem antes da relevância.** Cada restrição é verificada contra cada experiência, com três respostas:

| Resposta     | Quando                          | Consequência                                                                                                  |
| ------------ | ------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Atende       | A informação existe e confirma  | Segue para a relevância                                                                                       |
| Não atende   | A informação existe e contraria | Não é recomendada, seja qual for a relevância (BR-REC-001)                                                    |
| Desconhecido | A informação não existe         | Nunca é tratada como "atende" (BR-REC-002). Aparece separada, com o aviso do que falta confirmar (BR-REC-004) |

A pontuação de compatibilidade fala das pessoas. A de relevância fala de uma experiência. São números diferentes e não se somam.
