# Integração com a API

Como o aplicativo e o futuro backend usam o contrato de [docs/contracts](../../../../docs/contracts/api-conventions.md). Os motivos estão no [ADR 0007](../adr/0007-api-first-contract.md).

> **Nada aqui está implementado.** Não há cliente HTTP, tipos gerados nem backend. O cliente HTTP é a Etapa 20, e o backend começa na Etapa 14.

## Do contrato à tela

```mermaid
flowchart LR
  contrato[[openapi.yaml]] -. orienta .-> api[Backend Java<br/>outro repositório]
  contrato -. gera tipos .-> dto
  api -- JSON --> validacao
  subgraph app [Aplicativo]
    validacao[Validação em execução<br/>infrastructure] --> dto[DTO]
    dto --> mapper[Mapper<br/>infrastructure]
    mapper --> dominio[Modelo<br/>domain]
    dominio --> tela[Modelo de tela<br/>presentation]
  end
```

| Modelo       | Descreve               | Onde fica                         | Muda quando     |
| ------------ | ---------------------- | --------------------------------- | --------------- |
| Request DTO  | O que o cliente envia  | `infrastructure`, gerado          | O contrato muda |
| Response DTO | O que o servidor envia | `infrastructure`, gerado          | O contrato muda |
| Domínio      | O conceito e as regras | `domain`, escrito à mão           | A regra muda    |
| Apresentação | O que a tela mostra    | `presentation`, só se for preciso | A tela muda     |

- **O domínio nunca importa um DTO.** A dependência vai de `infrastructure` para `domain`, como em [mobile.md](./mobile.md).
- **Um mapper é uma função comum**, com teste. Não há biblioteca de mapeamento nem classe base.
- Se os dois formatos forem iguais e estáveis, um tipo só basta. A separação existe onde eles diferem.

### Onde o contrato e o domínio diferem

| Contrato                                           | Domínio hoje                                    | O que o mapper faz                                                                                             |
| -------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `DatingSession.guest` é `null` ou um participante  | União de tipos conforme o `status`              | Confere se a combinação é válida. `COLLECTING_PREFERENCES` sem convidado é uma resposta fora do contrato.      |
| `Id` é um texto                                    | `UserId` e `DatingSessionId`, com marca de tipo | Cria o identificador pela função que o valida                                                                  |
| `PriceRange` e `Money`                             | `Budget` e `Money`, com marca de tipo           | Usa `createMoney` e `createBudget`                                                                             |
| `GeoPoint`                                         | `GeoPoint`, com marca de tipo                   | Usa `createGeoPoint`                                                                                           |
| `createdAt`, `expiresAt`, convite e lugar da busca | Não existem                                     | Entram no domínio quando uma tela precisar                                                                     |
| `ProblemDetails.code`                              | Códigos de recusa de cada função                | Traduz pela tabela de [error-handling.md](../../../../docs/contracts/error-handling.md#do-domínio-para-o-http) |

### Validação em execução

Um tipo TypeScript desaparece na compilação. Ele não protege de uma resposta diferente do esperado, como a de um servidor mais novo ou a de um intermediário. Por isso, `infrastructure` valida a resposta antes de convertê-la, e uma resposta fora do contrato vira um erro de comunicação.

A biblioteca será escolhida na Etapa 20. O critério é derivar os validadores do contrato, para não haver uma segunda definição escrita à mão.

## Geração de tipos

**Decisão: ainda não adotar.** Nenhum código usaria os tipos antes da Etapa 20, e a ferramenta mais indicada não declara suporte ao TypeScript do projeto.

O que foi testado em 12/12/2026, em uma pasta temporária, com [openapi-typescript](https://github.com/openapi-ts/openapi-typescript) 7.13.0:

- O contrato gera tipos sem erros, e duas execuções produzem o mesmo arquivo.
- Os tipos compilam em modo estrito, no TypeScript 5.9.3 e no 6.0.3 do projeto.
- As uniões das preferências funcionam sem conversões: depois de conferir `answer`, o TypeScript sabe que `codes` existe.
- A ferramenta pede TypeScript 5. O [suporte ao 6](https://github.com/openapi-ts/openapi-typescript/issues/2723) ainda está em aberto.

Ao adotar, na Etapa 20:

| Assunto       | Regra                                                                                                 |
| ------------- | ----------------------------------------------------------------------------------------------------- |
| Ferramenta    | Reavaliar `openapi-typescript` e `@hey-api/openapi-ts`                                                |
| Comandos      | `contracts:generate` cria o arquivo, e `contracts:check-generated` falha se ele estiver desatualizado |
| Local         | Um arquivo só, em `infrastructure`, com aviso de que é gerado                                         |
| Edição manual | Nunca. Muda-se o contrato e gera-se de novo.                                                          |
| Versionamento | O arquivo vai para o Git, para que o diff mostre o efeito de cada mudança do contrato                 |

## Backend Java

Orientação para as Etapas 14 a 21. Nenhuma ferramenta Java foi instalada, e as versões serão verificadas na Etapa 14.

| Peça do Spring Boot     | Relação com o contrato                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Controllers             | Um método por `operationId`, com o mesmo nome. Só recebem, chamam a aplicação e devolvem.                                            |
| Request e Response DTOs | Um `record` por schema, separado das entidades de domínio e das entidades JPA                                                        |
| Jakarta Bean Validation | Repete os limites do schema: `maxLength` vira `@Size`, `minimum` vira `@Min`, `pattern` vira `@Pattern`                              |
| Regras entre campos     | O que o schema não expressa, como BR-BUDGET-001, fica no domínio                                                                     |
| Erros                   | Um `@RestControllerAdvice`, conforme [error-handling.md](../../../../docs/contracts/error-handling.md#no-backend-java)               |
| Spring Security         | Protege tudo por padrão e libera só as operações com `security: []`. A participação na sessão é conferida na aplicação, não na rota. |

**Testes de contrato.** Os testes do backend comparam cada resposta real com o schema e o código HTTP declarados. Sem eles, o contrato é só uma intenção. A biblioteca será escolhida na Etapa 18.

**OpenAPI Generator.** Pode gerar as interfaces dos controllers e os DTOs, o que faria o compilador acusar uma diferença. Falta confirmar o suporte dele a OpenAPI 3.1 com Spring Boot 4, em especial às uniões com `null`. Avaliar na Etapa 15.

**Springdoc.** Gera um OpenAPI a partir do código, o caminho inverso do nosso. Serve para conferir: a saída dele pode ser comparada com o contrato nos testes. **Nunca substitui `openapi.yaml`**, nem é publicada como se fosse o contrato.

Se a implementação e o contrato discordam, o defeito está na implementação, até que um pull request mude o contrato.

## Compartilhamento

O original fica neste repositório. Versões, tags, cópia no backend e verificação estão em [versioning.md](../../../../docs/contracts/versioning.md#compartilhamento-entre-os-repositórios).
