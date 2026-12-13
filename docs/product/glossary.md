# Glossário

Uma palavra para cada conceito, em documentos, código e [contratos da API](../contracts/api-conventions.md). A documentação usa o termo em português, e o código usa o nome em inglês. Para mudar um nome, mude aqui primeiro.

**No código** diz se o conceito já existe como tipo. Os demais nomes estão reservados para quando existirem.

## Pessoas

| Termo        | Nome no código | Significado                                                                                   | No código   |
| ------------ | -------------- | --------------------------------------------------------------------------------------------- | ----------- |
| Usuário      | `User`         | Pessoa identificada pelo Datting, dentro ou fora de uma sessão.                               | Só `UserId` |
| Perfil       | `UserProfile`  | Informações individuais e privadas de um usuário, válidas para qualquer sessão.               | Não         |
| Participante | `Participant`  | Um usuário **dentro de uma sessão**. O mesmo usuário é um participante diferente em cada uma. | Sim         |
| Criador      | `creator`      | O participante que abriu a sessão.                                                            | Sim         |
| Convidado    | `guest`        | O segundo participante. Antes de entrar, é só o destinatário de um convite.                   | Sim         |

## Encontro

| Termo           | Nome no código  | Significado                                                                        | No código |
| --------------- | --------------- | ---------------------------------------------------------------------------------- | --------- |
| Sessão          | `DatingSession` | O planejamento de **um** encontro por até duas pessoas. Não é a sessão de login.   | Sim       |
| Convite         | `Invitation`    | Autorização para uma pessoa entrar em uma sessão específica.                       | Não       |
| Experiência     | `Experience`    | Algo que se faz em um encontro, como um jantar ou uma exposição.                   | Não       |
| Estabelecimento | `Venue`         | O lugar onde uma experiência acontece. Um lugar pode oferecer várias experiências. | Não       |

## O que cada pessoa informa

| Termo                     | Nome no código         | Significado                                                                                                   | No código |
| ------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------- | --------- |
| Interesse                 | `Interest`             | Tema de que a pessoa gosta, como música ou natureza. Não diz nada sobre limites.                              | Não       |
| Preferência               | `Preference`           | Desejo **flexível**: aumenta ou diminui a relevância, mas nunca elimina uma opção.                            | Não       |
| Restrição                 | `Constraint`           | Limite **obrigatório**: o que não o respeita não pode ser recomendado.                                        | Não       |
| Preferências confirmadas  | `PreferenceSnapshot`   | Cópia imutável do que o participante confirmou para uma sessão. Inclui interesses, preferências e restrições. | Não       |
| Orçamento                 | `Budget`               | Faixa de gasto com mínimo, máximo e base: por pessoa ou total para os dois.                                   | Sim       |
| Valor monetário           | `Money`                | Quantia inteira na menor unidade da moeda, com a moeda junto. R$ 12,50 é `1250` de `BRL`.                     | Sim       |
| Moeda                     | `currency`             | Código ISO 4217. É um atributo de `Money`, não um tipo próprio.                                               | Sim       |
| Ponto geográfico          | `GeoPoint`             | Latitude e longitude em graus decimais (WGS 84).                                                              | Sim       |
| Ponto de partida da busca | `SearchOrigin`         | Lugar escolhido pelos dois, de onde a busca por experiências parte. É da sessão e não é a posição de ninguém. | Não       |
| Proposta de lugar         | `SearchOriginProposal` | Lugar que um participante sugeriu e o outro ainda não aceitou.                                                | Não       |
| Raio de busca             | `SearchRadius`         | Distância máxima aceita a partir do ponto de partida da busca, em metros.                                     | Não       |

## O que o Datting produz

| Termo                        | Nome no código       | Significado                                                                                      | No código |
| ---------------------------- | -------------------- | ------------------------------------------------------------------------------------------------ | --------- |
| Resultado de compatibilidade | `MatchResult`        | Análise de **duas pessoas**: o que têm em comum, no que divergem e quais restrições valem.       | Não       |
| Pontuação de compatibilidade | `CompatibilityScore` | Número que resume a coincidência de interesses para um encontro. Não mede afinidade amorosa.     | Não       |
| Aviso do matching            | `MatchNotice`        | Informação que os dois recebem com o resultado, como a falta de uma faixa de orçamento em comum. | Não       |
| Recomendação                 | `Recommendation`     | Uma experiência sugerida **para uma sessão**, com relevância e justificativa.                    | Não       |

## Conceitos parecidos

| Não confunda                                    | Diferença                                                                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Usuário e participante                          | O usuário existe sempre. O participante só existe dentro de uma sessão.                                                               |
| Interesse, preferência e restrição              | "Gosto de música", "prefiro lugar calmo" e "não como glúten". Só a última elimina opções.                                             |
| Preferências do perfil, da sessão e confirmadas | As do perfil valem como ponto de partida. As da sessão são ajustadas para um encontro. As confirmadas são a cópia que o matching usa. |
| Não informado e sem restrição                   | Silêncio não é resposta. Só vale como "sem restrição" quando a pessoa disser isso.                                                    |
| Sessão e sessão de login                        | `DatingSession` é um planejamento. A autenticação usa `Auth` e `Tokens`.                                                              |
| Resultado de compatibilidade e recomendação     | O primeiro fala das duas pessoas. A segunda fala de uma experiência para elas.                                                        |
| Experiência e estabelecimento                   | Um é o programa, o outro é o endereço.                                                                                                |
