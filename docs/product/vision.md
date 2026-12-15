# Visão do produto

O Datting ajuda duas pessoas a escolher juntas um programa para um encontro. Ele combina o que cada uma gosta, evita, pode gastar e até onde aceita ir, e recomenda experiências que servem para as duas.

Os termos estão no [glossário](./glossary.md), e as regras, as hipóteses e as decisões em aberto, em [business-rules.md](./business-rules.md).

## Problema

Duas pessoas raramente têm os mesmos gostos, limites e orçamento. Combinar tudo por conversa é demorado, e uma restrição importante pode ser esquecida ou ficar constrangedora de dizer. _(Formulação inferida da descrição do produto. Ainda não foi validada com pessoas reais.)_

## Objetivos

- Permitir que duas pessoas planejem um encontro em conjunto.
- Respeitar as preferências e as restrições de cada uma.
- Recomendar experiências com uma justificativa que as duas entendam.
- Deixar a escolha final com as pessoas, não com o sistema.

## Quem participa

| Ator      | Papel                                                                                           |
| --------- | ----------------------------------------------------------------------------------------------- |
| Criador   | Abre a sessão e convida a outra pessoa. Também participa do encontro.                           |
| Convidado | Entra por um convite e tem os mesmos direitos sobre as próprias preferências.                   |
| Datting   | Verifica as regras, calcula a compatibilidade de interesses e recomenda. Nunca decide por elas. |

## Jornada principal

1. O criador abre uma sessão e convida alguém.
2. O convidado entra.
3. Cada um informa e confirma as próprias preferências.
4. O Datting analisa a compatibilidade de interesses.
5. O Datting recomenda experiências perto de um lugar que os dois escolheram e explica o motivo de cada uma.
6. Os dois aprovam a mesma experiência, e a sessão termina.

Há dois fluxos pretendidos. No **individual**, cada participante preenche suas preferências por conta própria. No **colaborativo**, os dois planejam juntos, cada um no próprio aparelho. Em ambos, ninguém altera nem confirma as preferências da outra pessoa.

## Capacidades

| Capacidade                                    | Situação                                           |
| --------------------------------------------- | -------------------------------------------------- |
| Criar e compartilhar sessões                  | Regras iniciais no domínio e contrato da API.      |
| Convidar um segundo participante              | Regras definidas e contrato preliminar da API.     |
| Definir interesses, preferências e restrições | Contrato preliminar da API. Faltam itens (DP-027). |
| Confirmar as preferências usadas na sessão    | Regra no domínio e contrato da API.                |
| Analisar compatibilidade                      | Contrato preliminar da API. Sem algoritmo.         |
| Recomendar experiências                       | Contrato preliminar da API. Sem fonte de dados.    |
| Escolher uma experiência em conjunto          | Proposta de contrato. Falta decidir como (DP-035). |

Nenhuma tem tela nem backend. A ordem de entrega está no [roadmap](./roadmap.md).

## O que o Datting não é

- Não aproxima desconhecidos: a sessão começa com um convite a alguém específico. _(Inferido do fluxo de convite.)_
- Não avalia se duas pessoas combinam como casal. A compatibilidade é de interesses para um encontro.
- Não faz reserva, pagamento nem conversão de moeda.

## Requisitos não funcionais

| Requisito                                                                   | Origem                                                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Android e iOS são o produto. A versão web é mantida sem investimento extra. | Decisão do projeto                                                       |
| Preferências, restrições e localização são privadas por padrão.             | [Regras de privacidade](./business-rules.md#privacidade)                 |
| O backend é a autoridade sobre autorização, persistência e consistência.    | [overview.md](../architecture/overview.md)                               |
| Toda recomendação e pontuação pode ser explicada.                           | Descrição do produto                                                     |
| A interface segue os critérios de acessibilidade do Design System.          | [design-system.md](../../apps/mobile/docs/architecture/design-system.md) |
