# Domínio: módulos e responsabilidades

Como o produto se divide em assuntos, quem responde por cada regra e como o código reflete isso. O vocabulário está no [glossário](../product/glossary.md), as regras em [business-rules.md](../product/business-rules.md), os conceitos em [domain-model.md](./domain-model.md) e os estados em [session-lifecycle.md](./session-lifecycle.md). Os motivos das escolhas estão no [ADR 0006](../adr/0006-domain-model.md).

## Módulos

| Assunto         | Responde por                                             | Decisão                                                                                 | Código hoje                               |
| --------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------- |
| Dating Session  | Ciclo de vida da sessão, quem participa e lugar da busca | Módulo próprio                                                                          | `features/dating-session/domain`          |
| Invitation      | Ingresso do segundo participante                         | Dentro de Dating Session: aceitar um convite e ocupar a vaga acontecem juntos           | Nenhum                                    |
| Preferences     | Interesses, preferências, restrições e orçamento         | Módulo próprio                                                                          | `features/preferences/domain`, só valores |
| Matching        | Compatibilidade entre as duas pessoas                    | Módulo próprio, quando houver política definida                                         | Nenhum                                    |
| Recommendations | Experiências sugeridas, elegibilidade e justificativa    | Módulo próprio, quando houver fonte de dados                                            | Nenhum                                    |
| Experience      | Descrição de experiências e estabelecimentos             | Dentro de Recommendations, único que a usa. Separar se surgir outro uso, como favoritos | Nenhum                                    |
| Identity        | Quem é o usuário                                         | Fora do domínio do encontro. Aqui só existe `UserId`                                    | `UserId`                                  |
| Profile         | Informações individuais além das preferências            | Não criar: nenhuma informação desse tipo foi definida                                   | Nenhum                                    |

São divisões de assunto dentro de um mesmo produto, e não serviços nem contextos isolados.

```mermaid
flowchart LR
  Identity -- "UserId" --> Session["Dating Session<br/>com Invitation"]
  Identity -- "UserId" --> Preferences
  Preferences -- "quem confirmou" --> Session
  Preferences -- "preferências confirmadas" --> Matching
  Session -- "pronta para o matching" --> Matching
  Matching -- "resultado" --> Recommendations["Recommendations<br/>com Experience"]
  Preferences -- "restrições" --> Recommendations
  Recommendations -- "experiência escolhida" --> Session
```

As setas mostram que informação passa, não imports. No código, uma funcionalidade usa outra só pelo `index.ts` público dela.

**A sessão não guarda o conteúdo das preferências**, só se cada pessoa confirmou. A sessão é compartilhada e as preferências são privadas. Juntar as duas exporia uma à outra.

## Aplicativo e backend

O domínio no aplicativo existe para responder rápido, orientar a interface e registrar as regras de forma executável. Ele roda no aparelho de quem o usa e pode ser alterado, então **nunca é barreira de segurança**.

| Responsabilidade                                       | Aplicativo | Backend |
| ------------------------------------------------------ | ---------- | ------- |
| Verificar o formato de um valor antes de enviar        | Antecipa   | Garante |
| Recusar uma operação que o estado não permite          | Antecipa   | Garante |
| Validar convite: existência, prazo, uso e destinatário | Não faz    | Garante |
| Saber quem está pedindo e se pode                      | Não faz    | Garante |
| Gerar identificadores e datas                          | Não faz    | Garante |
| Registrar o resultado de matching e as recomendações   | Não faz    | Garante |
| Guardar o estado oficial                               | Não faz    | Garante |

A compatibilidade e as recomendações são calculadas no backend, porque dependem de respostas que o aplicativo da outra pessoa não pode receber (BR-PRIVACY-001, BR-BUDGET-005).

As regras são compartilhadas por documento e pelo [contrato da API](../contracts/api-conventions.md), não por código. O backend será escrito em Java, então não há pacote TypeScript comum.

### Garantias que o backend precisa implementar

1. **Uma vaga, um convidado.** Duas pessoas que aceitam convites ao mesmo tempo disputam a mesma vaga. Só uma entra, e aceitar o convite e ocupar a vaga são uma operação só.
2. **Transição a partir do estado atual.** Uma alteração feita sobre uma versão antiga da sessão é recusada.
3. **Confirmação e cópia juntas.** Marcar a confirmação e gravar a cópia imutável das preferências são uma operação só.
4. **Resultado ligado às entradas.** Um resultado de matching guarda quais cópias e qual versão da política usou.
5. **Repetição sem duplicata.** Reenviar o mesmo pedido, por falha de rede, não cria outra sessão nem deixa dois convites valendo. No convite, o segundo invalida o primeiro (BR-INVITE-002).

## Segurança e privacidade

| Informação                                 | Quem vê                                                             |
| ------------------------------------------ | ------------------------------------------------------------------- |
| Estado da sessão e quem participa          | Os dois participantes                                               |
| Quem já confirmou                          | Os dois participantes                                               |
| Perfil e preferências fora da sessão       | Só a própria pessoa                                                 |
| Preferências confirmadas                   | Só a própria pessoa, exceto os interesses em comum (BR-PRIVACY-003) |
| Restrições alimentares e de acessibilidade | Só a própria pessoa (BR-PRIVACY-004)                                |
| Orçamento                                  | Só a própria pessoa (BR-BUDGET-005)                                 |
| Demais restrições                          | Os dois, sem dizer de quem são (BR-PRIVACY-003)                     |
| Posição de uma pessoa                      | Só a própria pessoa (BR-SEARCH-001)                                 |
| Lugar de onde a busca parte                | Os dois participantes                                               |
| Interesses em comum                        | Os dois participantes (BR-PRIVACY-003)                              |
| Divergências entre os dois                 | Ninguém. Só entram no cálculo (BR-PRIVACY-006)                      |

Implicações que o backend e os contratos precisam respeitar:

- **Autorização.** Cada pedido confere se a pessoa participa daquela sessão. Conhecer o identificador não basta.
- **Convites.** O link leva só um código opaco e difícil de adivinhar, sem dados pessoais. O backend confere a validade.
- **Vazamento indireto.** Uma justificativa como "sem opções com glúten" revela a restrição de alguém. Com só duas pessoas, omitir o nome não protege: se não é minha, é sua. Por isso, uma restrição sensível não aparece para o outro em lugar nenhum (BR-PRIVACY-004), nem em justificativas, nem no aviso do que falta confirmar (BR-REC-004), nem em uma contagem de opções eliminadas.
- **Respostas diferentes para cada um.** Como consequência, a mesma recomendação pode ter textos diferentes para cada participante. Quem decide o que cada um recebe é o backend: esconder na tela não basta, porque o dado já teria chegado ao aparelho.
- **Localização.** Guarde a menor precisão que resolva a busca. Uma distância exata até a outra pessoa revela onde ela está.
- **Minimização.** Só se pede o que muda a recomendação.
- **Dados sensíveis.** Restrições alimentares e de acessibilidade podem revelar saúde ou religião. Exigem consentimento específico (BR-PREF-005).
- **Exclusão e retenção.** Excluir uma conta precisa alcançar as cópias confirmadas em sessões. O prazo está em aberto (DP-017).
- **Registros.** Preferências, restrições e coordenadas não vão para logs nem mensagens de erro.

## Erros

Uma regra que recusa algo é um resultado esperado, não uma falha. Por isso, o domínio devolve um `Result` com um código, e o compilador obriga a tratar a recusa antes de usar o valor. Exemplo conceitual:

```ts
const result = joinSession(session, userId);
if (!result.ok) return messageFor(result.error); // 'NOT_ALLOWED_IN_STATUS' | 'ALREADY_PARTICIPANT'
show(result.value);
```

| Tipo de erro         | Exemplo                            | Onde nasce       | Forma                                           |
| -------------------- | ---------------------------------- | ---------------- | ----------------------------------------------- |
| Domínio              | Entrar em uma sessão já completa   | `domain`         | `Result` com código                             |
| Validação de entrada | Campo de valor vazio ou com letras | `presentation`   | Estado do formulário, antes de chamar o domínio |
| Comunicação          | Sem rede, tempo esgotado           | `infrastructure` | Exceção traduzida para um erro da aplicação     |
| Infraestrutura       | Resposta fora do contrato          | `infrastructure` | Exceção traduzida para um erro da aplicação     |
| Apresentação         | Texto que a pessoa lê              | `presentation`   | Mensagem em português escolhida pelo código     |

- O código descreve o que aconteceu. Ele não contém mensagem, status HTTP nem nome de componente.
- Exceção no domínio significa defeito de programação, nunca uma regra de negócio.
- Cada função declara só os códigos que pode devolver. Não há lista global nem classe base de erros.

As linhas de `infrastructure` são a direção pretendida. Essa camada ainda não existe.

## Onde colocar código novo

1. Confirme que a regra está em `business-rules.md` como **confirmada**. Se depender de uma `DP-` pendente, pare e peça a decisão.
2. Escreva no `domain` da funcionalidade dona do assunto, em funções puras, e cite o `BR-` no teste.
3. Receba data, identificador e sorteio por parâmetro. O domínio não lê relógio nem gera valores.
4. Só mova um tipo para `shared` quando uma segunda funcionalidade precisar dele. `Money` deve mudar quando Recommendations existir, e `GeoPoint`, quando a sessão guardar o lugar da busca (BR-SEARCH-001).
5. Atualize a situação da regra e o glossário no mesmo commit.
