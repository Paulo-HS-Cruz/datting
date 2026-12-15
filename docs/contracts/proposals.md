# Propostas fora do contrato

Operações avaliadas que **não fazem parte** de [openapi.yaml](./openapi.yaml), porque dependem de uma decisão ou não têm requisito. Nada aqui pode ser implementado. Quando a decisão for tomada, a operação passa para o contrato pelo processo de [versioning.md](./versioning.md#como-alterar-o-contrato).

| Proposta                                   | Por que ficou fora                                                                                                                              | Depende de                                                             |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Escolher uma experiência                   | A conclusão está aprovada (BR-SESSION-014), mas não como cada um aprova nem o que vê da escolha do outro. Formato abaixo.                       | DP-035, Etapa 29                                                       |
| `PATCH /users/me`                          | Não há propriedade para alterar. O nome visível para o outro seria a primeira.                                                                  | DP-028, Etapa 22                                                       |
| `DELETE /users/me`                         | Não há política de retenção. A API não pode prometer uma exclusão definitiva ou imediata.                                                       | DP-017, jurídico                                                       |
| `POST /invitations/{invitationId}/revoke`  | Emitir outro convite já invalida o anterior, e cancelar a sessão encerra tudo. Falta saber se alguém precisa revogar sem fazer nenhum dos dois. | DP-034, Etapa 25                                                       |
| `PATCH /dating-sessions/{sessionId}`       | Uma sessão não tem configuração própria. O estado muda por ações, e o lugar, por proposta e aceite.                                             | Surgir uma propriedade editável                                        |
| Ver e encerrar acessos de outros aparelhos | O modo de gerenciar acessos não foi definido.                                                                                                   | [Decisão técnica](./security.md#decisões-técnicas-pendentes), Etapa 21 |
| Confirmar o e-mail                         | Não se decidiu se a confirmação é exigida.                                                                                                      | DP-036, Etapa 21                                                       |
| Processamento em segundo plano             | Matching e recomendações respondem no próprio pedido, o que é mais simples. Só compensa mudar se um fornecedor for lento.                       | Etapa 27                                                               |

Também ficaram fora quatro informações que o modelo de domínio menciona:

| Informação                                           | Motivo                                                                                                                       |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Relevância de uma recomendação, em número            | Nenhuma escala foi definida. A ordem da lista já a comunica.                                                                 |
| Disponibilidade e características de uma experiência | Dependem do que o fornecedor informa (Etapa 27).                                                                             |
| Divergências no resultado do matching                | Mostrar em que os dois divergem diria ao outro o que a pessoa respondeu. Por isso elas nunca são mostradas (BR-PRIVACY-006). |
| Restrições no resultado do matching                  | Só os interesses em comum foram aprovados para o resultado (BR-PRIVACY-003).                                                 |

## Escolha da experiência

Esboço para a conversa, com a leitura mais simples das regras: cada um tem uma escolha por vez e vê a do outro.

| Operação                                        | Efeito                                                                                                  |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `PUT /dating-sessions/{sessionId}/selection/me` | Registra a escolha de quem pede, entre as recomendações atuais. Se as duas coincidem, a sessão conclui. |
| `GET /dating-sessions/{sessionId}/selection`    | Mostra a escolha de cada um e a experiência aprovada pelos dois, se houver.                             |

```yaml
# Proposta. Não faz parte do contrato.
Selection:
  type: object
  required: [mine, other, agreed]
  properties:
    mine: { $ref: '#/components/schemas/Id' } # ou null
    other: { $ref: '#/components/schemas/Id' } # ou null
    agreed: { $ref: '#/components/schemas/Id' } # ou null
```

O que muda conforme a resposta de DP-035:

- **Várias aprovações de uma vez** transformam `mine` e `other` em listas. Os dois chegam a um acordo com menos idas e vindas.
- **Esconder a escolha do outro** até haver acordo evita influência, mas a pessoa só sabe que o outro já escolheu.

Já está decidido: só conclui quando os dois aprovam a mesma (BR-SESSION-014), e alterar as preferências apaga as escolhas (BR-SESSION-012).
