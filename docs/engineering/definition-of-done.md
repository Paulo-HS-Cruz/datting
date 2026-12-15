# Definição de pronto

Uma alteração está pronta quando todos os itens que se aplicam a ela foram cumpridos. Um item não verificado é declarado como pendente, nunca como concluído.

## Código

- [ ] Atende ao que foi pedido e nada além disso.
- [ ] Segue a [arquitetura](../../apps/mobile/docs/architecture/mobile.md) e o [Design System](../../apps/mobile/docs/architecture/design-system.md).
- [ ] Mudança na comunicação com o backend começou pelo [contrato da API](../contracts/versioning.md#como-alterar-o-contrato).
- [ ] Não contém credenciais, dados pessoais ou código de depuração.
- [ ] Não desativa regra de lint, tipo ou teste para passar.
- [ ] Não introduz regressão conhecida nem altera arquivos fora do escopo.

## Verificação

- [ ] `yarn run check` termina com código 0.
- [ ] O comportamento novo ou corrigido tem teste.
- [ ] Mudança de interface foi vista em execução, nos temas claro e escuro. As plataformas usadas estão no pull request.
- [ ] A verificação `Quality` passou no pull request.
- [ ] `git diff --check` não aponta problemas, e `git status` mostra só o que faz parte da mudança.
- [ ] Toda validação citada foi de fato executada. Script inexistente ou validação que não testa nada não conta como evidência.

## Registro

- [ ] A documentação afetada foi atualizada.
- [ ] Decisão arquitetural nova tem ADR, e decisão de produto está em [business-rules.md](../product/business-rules.md).
- [ ] Riscos, limitações e pendências estão descritos no relatório da etapa e no pull request.

## Etapas

Uma etapa do [roadmap](../product/roadmap.md) só é concluída quando todas as validações obrigatórias passaram e a situação dela foi atualizada no roadmap. Se alguma falhar, a etapa continua aberta. O relatório final segue a [seção 41 da especificação global](../PROJECT_MASTER.md#41-formato-do-relatório-técnico), a menos que o pedido da etapa defina outro formato.
