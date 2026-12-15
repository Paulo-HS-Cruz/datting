# ADR 0006: Modelo de domínio inicial

## Status

Aceito em 2026-12-12.

## Contexto

O produto precisa de um vocabulário e de regras estáveis antes dos contratos da API e das telas. Quando o modelo foi desenhado, parte das regras estava confirmada e parte dependia de decisões de produto. A maioria foi decidida em seguida, e o modelo as incorporou. O backend, em outra linguagem e em outro repositório, será a autoridade. O aplicativo precisa conhecer as regras sem se passar por barreira de segurança.

## Alternativas

**O que vira código agora**

1. Só documentar. Não há código a refazer, mas as regras ficam sem verificação.
2. Implementar o modelo inteiro, com valores provisórios onde falta decisão. Parece completo, mas transforma hipóteses em comportamento.
3. Implementar só as regras confirmadas e completas, e documentar o resto com identificador.

**Fronteira do agregado**

1. Sessão com tudo: preferências, resultado e recomendações. É fácil de ler, mas mistura dados privados com compartilhados e obriga a alterar a sessão inteira por qualquer mudança.
2. Sessão com participantes, confirmações e convites, e referências para o resto.

**Violação de regra**

1. Exceções. São familiares, mas o compilador não avisa quem esquece de tratá-las.
2. Biblioteca de `Result`. Traz operadores que o projeto não usa.
3. Um tipo `Result` próprio, com códigos declarados por função.

## Decisão

Adotar, em cada caso, a última alternativa:

- `DatingSession` é o único agregado. `Invitation` fica dentro dele. `Experience` fica com as recomendações.
- A sessão sabe **se** cada pessoa confirmou, nunca **o quê**.
- Modelos são objetos imutáveis e funções puras, sem classes. Identificadores e valores validados levam uma marca de tipo.
- O domínio devolve `Result`. Exceção significa defeito.
- Regras, hipóteses e decisões pendentes têm identificadores `BR-`, `HY-` e `DP-`, citados em código e testes.
- O ESLint impede `domain` e `application` de importar as partes visuais de `shared`.

Os detalhes estão em [domain.md](../architecture/domain.md), [domain-model.md](../architecture/domain-model.md) e [session-lifecycle.md](../architecture/session-lifecycle.md).

## Justificativa

- Uma regra provisória em código vira definitiva por esquecimento. Uma decisão com número pode ser cobrada.
- Separar a confirmação do conteúdo torna a privacidade parte do modelo, e não um cuidado de quem escreve a tela.
- Estados e participantes em uma união de tipos impedem combinações inválidas sem biblioteca.

## Consequências

**Positivas**

- Os contratos da API partem de nomes e regras já definidos.
- Cada regra implementada tem teste com o identificador dela.

**Negativas**

- As regras existirão duas vezes, no aplicativo e no backend, em linguagens diferentes.
- O modelo ainda não é usado por nenhuma tela, então sua forma não foi posta à prova.

**Riscos**

- As decisões ainda pendentes podem mudar quem pode ser convidado, com ou sem conta, e o tempo que os dados ficam guardados. Os estados da sessão não dependem delas.
- As duas implementações podem divergir. Os identificadores e o contrato reduzem esse risco, mas não o eliminam.

**Quando rever:** quando a primeira tela usar o modelo.
