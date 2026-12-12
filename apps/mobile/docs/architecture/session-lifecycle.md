# Ciclo de vida da sessão

Os estados de uma `DatingSession`, o que permite passar de um para outro e o que ainda depende de decisão. As regras `BR-`, as hipóteses `HY-` e as decisões `DP-` estão em [business-rules.md](../../../../docs/product/business-rules.md).

```mermaid
stateDiagram-v2
  [*] --> DRAFT : criar
  DRAFT --> AWAITING_PARTICIPANT : convidar
  AWAITING_PARTICIPANT --> AWAITING_PARTICIPANT : convidar de novo
  AWAITING_PARTICIPANT --> COLLECTING_PREFERENCES : convidado entra
  COLLECTING_PREFERENCES --> READY_FOR_MATCHING : os dois confirmaram
  READY_FOR_MATCHING --> COLLECTING_PREFERENCES : alguém altera
  READY_FOR_MATCHING --> MATCHED : resultado disponível (não implementada)
  MATCHED --> COLLECTING_PREFERENCES : alguém altera
  MATCHED --> COMPLETED : os dois aprovam (não implementada)
  COMPLETED --> [*]
  CANCELLED --> [*]
  EXPIRED --> [*]
  note right of CANCELLED
    Qualquer participante, a partir de
    qualquer estado não encerrado
  end note
  note right of EXPIRED
    Por prazo, a partir de qualquer estado
    não encerrado (não implementada)
  end note
```

## Estados

| Estado                   | Significado                                                  | Tipo          | Convidado   |
| ------------------------ | ------------------------------------------------------------ | ------------- | ----------- |
| `DRAFT`                  | Criada, ainda sem convite                                    | Inicial       | Não         |
| `AWAITING_PARTICIPANT`   | Convite emitido, vaga aberta                                 | Intermediário | Não         |
| `COLLECTING_PREFERENCES` | Os dois estão na sessão e falta alguém confirmar             | Intermediário | Sim         |
| `READY_FOR_MATCHING`     | Os dois confirmaram                                          | Intermediário | Sim         |
| `MATCHED`                | Há um resultado de compatibilidade para o que foi confirmado | Intermediário | Sim         |
| `COMPLETED`              | Os dois aprovaram a mesma experiência                        | Terminal      | Sim         |
| `CANCELLED`              | Um participante cancelou ou saiu                             | Terminal      | Pode ou não |
| `EXPIRED`                | Encerrada por prazo                                          | Terminal      | Pode ou não |

Nenhuma operação sai de um estado terminal, e uma sessão encerrada não é reaberta (BR-SESSION-010).

Adotamos o modelo preliminar sem acrescentar nem remover estados. `DRAFT` só se justifica se houver algo a fazer antes de convidar. Se a sessão sempre nascer com um convite, ele pode ser removido.

## Transições

| De → para                                                             | Operação              | Condição                                                                        | Quem inicia         | Situação                                   |
| --------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------- | ------------------- | ------------------------------------------ |
| início → `DRAFT`                                                      | `createDatingSession` | Um criador (BR-SESSION-001)                                                     | Criador             | No código                                  |
| `DRAFT` ou `AWAITING_PARTICIPANT` → `AWAITING_PARTICIPANT`            | `inviteParticipant`   | Convite emitido (HY-004). Outro convite invalida o anterior (BR-INVITE-002)     | Criador             | No código, sem a invalidação do convite    |
| `AWAITING_PARTICIPANT` → `COLLECTING_PREFERENCES`                     | `joinSession`         | Convite válido (BR-SESSION-004) e pessoa diferente do criador (BR-SESSION-003)  | Convidado           | No código, sem a verificação do convite    |
| `DRAFT`, `AWAITING_PARTICIPANT` ou `COLLECTING_PREFERENCES` → o mesmo | `confirmPreferences`  | Confirmação por um participante, com a do outro ainda faltando (BR-SESSION-011) | Cada participante   | No código                                  |
| `COLLECTING_PREFERENCES` → `READY_FOR_MATCHING`                       | `confirmPreferences`  | A confirmação que faltava (BR-SESSION-006)                                      | Cada participante   | No código                                  |
| `READY_FOR_MATCHING` → `MATCHED`                                      | -                     | Resultado calculado sobre as preferências confirmadas                           | Backend             | Documentada. Depende do matching           |
| `MATCHED` → `COMPLETED`                                               | -                     | Os dois aprovaram a mesma experiência (BR-SESSION-014)                          | O segundo a aprovar | Documentada. Depende das recomendações     |
| não terminal → `CANCELLED`                                            | `cancelSession`       | Cancelamento ou saída (BR-SESSION-009)                                          | Cada participante   | No código                                  |
| não terminal → `EXPIRED`                                              | -                     | 30 dias desde a criação (BR-SESSION-013)                                        | Backend             | Documentada. Depende do relógio do backend |
| `READY_FOR_MATCHING` ou `MATCHED` → `COLLECTING_PREFERENCES`          | `reopenPreferences`   | Alguém altera o que confirmou (BR-SESSION-012)                                  | Cada participante   | No código                                  |
| `DRAFT`, `AWAITING_PARTICIPANT` ou `COLLECTING_PREFERENCES` → o mesmo | `reopenPreferences`   | Alguém altera o que confirmou, antes de o outro confirmar (BR-SESSION-012)      | Cada participante   | No código                                  |

Qualquer transição fora desta tabela é proibida. Por exemplo, não dá para pular de `DRAFT` para `COLLECTING_PREFERENCES` nem voltar de `COLLECTING_PREFERENCES` para `AWAITING_PARTICIPANT`.

O aplicativo já conhece os oito estados, porque vai recebê-los do backend e precisa recusar operações em uma sessão encerrada. Nenhuma função leva a `MATCHED`, `COMPLETED` ou `EXPIRED`: elas dependem do matching, da experiência escolhida e dos prazos, que ainda não foram modelados.

Os dois prazos são independentes. Se só o convite vence, a sessão continua em `AWAITING_PARTICIPANT` e o criador pode emitir outro (BR-INVITE-001, BR-INVITE-002). Se a sessão expira, o convite que ainda estava no prazo também deixa de valer, porque ela não aceita mais ninguém (BR-SESSION-007).

## Operações por estado

| Estado                   | Convidar | Entrar | Confirmar preferências | Alterar preferências | Cancelar |
| ------------------------ | :------: | :----: | :--------------------: | :------------------: | :------: |
| `DRAFT`                  |    ✔     |        |           ✔            |          ✔           |    ✔     |
| `AWAITING_PARTICIPANT`   |    ✔     |   ✔    |           ✔            |          ✔           |    ✔     |
| `COLLECTING_PREFERENCES` |          |        |           ✔            |          ✔           |    ✔     |
| `READY_FOR_MATCHING`     |          |        |                        |          ✔           |    ✔     |
| `MATCHED`                |          |        |                        |          ✔           |    ✔     |
| Terminais                |          |        |                        |                      |          |

Alterar (`reopenPreferences`) desfaz a confirmação de quem pediu e mantém a da outra pessoa. Depois, é preciso confirmar de novo. Se já havia um resultado, ele e as aprovações de experiências perdem a validade, o que cabe ao backend.

Cancelar e sair têm o mesmo efeito, e por isso são uma operação só. A interface pode usar palavras diferentes.

As recusas devolvem um destes códigos:

| Código                          | Significado                                                                 |
| ------------------------------- | --------------------------------------------------------------------------- |
| `NOT_ALLOWED_IN_STATUS`         | O estado atual não permite a operação. Inclui sessão completa ou encerrada  |
| `ALREADY_PARTICIPANT`           | O criador tentou entrar como convidado                                      |
| `NOT_A_PARTICIPANT`             | Quem pediu não faz parte da sessão                                          |
| `PREFERENCES_ALREADY_CONFIRMED` | A pessoa já confirmou. Para mudar, precisa alterar antes                    |
| `PREFERENCES_NOT_CONFIRMED`     | A pessoa pediu para alterar, mas ainda não confirmou. Não há o que desfazer |

## O que não é estado da sessão

| Tipo                      | Exemplos                                  | Onde fica                      |
| ------------------------- | ----------------------------------------- | ------------------------------ |
| Processamento de matching | Aguardando, calculando, falhou, concluído | No próprio cálculo, no backend |
| Busca de recomendações    | Buscando, sem resultados, falhou          | Na própria busca, no backend   |
| Interface                 | Carregando, sem conexão, enviando         | Na tela                        |

Se o cálculo falhar, a sessão continua em `READY_FOR_MATCHING` e ele pode ser repetido. A sessão só muda quando existe um resultado.

## Fluxos individual e colaborativo

Os dois usam os mesmos estados. A diferença está em como as pessoas preenchem, e não no que a sessão exige: cada participante confirma as próprias preferências, mesmo quando planejam juntos (BR-SESSION-005). No colaborativo, cada um usa o próprio aparelho (BR-SESSION-015), então as respostas de um não ficam à vista do outro. Como nenhuma regra muda, o fluxo não é um atributo da sessão.
