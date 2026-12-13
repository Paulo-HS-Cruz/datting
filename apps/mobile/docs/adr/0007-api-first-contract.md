# ADR 0007: Contrato da API antes do código

## Status

Aceito em 2026-12-12.

## Contexto

O aplicativo e o backend ficarão em repositórios e linguagens diferentes: TypeScript aqui, Java e Spring Boot em `datting-api`. O roadmap mudou para entregas verticais, com tela, API e banco na mesma etapa. Os dois lados precisam de uma referência comum antes de existir qualquer um deles. Parte das regras de produto ainda depende de decisão.

## Alternativas

**Origem do contrato**

1. Gerar o contrato a partir do código Java. Nunca fica desatualizado, mas o backend passa a decidir sozinho o que o aplicativo recebe, e nada pode ser revisado antes de implementar.
2. Escrever o contrato primeiro, em OpenAPI, e fazer os dois lados segui-lo.

**O que fazer com regras pendentes**

1. Deixar a operação inteira fora. O contrato fica firme, mas pequeno demais para planejar.
2. Incluir tudo, sem distinção. Parece completo, mas apresenta hipóteses como definitivas.
3. Incluir o que tem fluxo confirmado, marcado como `approved` ou `preliminary`, e deixar o resto em um documento de propostas.

**Validação**

1. Spectral. Regras muito flexíveis, mas cerca de 20 dependências diretas, uma delas de telemetria.
2. Redocly CLI. Um pacote sem dependências, que compara exemplos com os schemas sem configuração extra. A telemetria vem ligada e pode ser desligada em um arquivo.

**Tipos TypeScript**

1. Gerar agora.
2. Gerar quando houver um cliente HTTP.

## Decisão

Adotar a última alternativa em cada caso:

- `docs/contracts/openapi.yaml` é o único contrato, em OpenAPI 3.1. O backend usa uma cópia com versão identificada e nunca o redefine.
- Cada operação declara `x-contract-status`. O que não tem regra aprovada fica em `proposals.md`.
- `yarn contracts:check` valida com Redocly CLI, em `yarn run check` e no CI. Avisos também reprovam.
- Os tipos serão gerados na Etapa 20.

Três escolhas de desenho:

- **Ações em vez de estado.** O cliente pede `confirm` ou `cancel`, e nunca envia o `status`.
- **Matching e recomendações no próprio pedido**, sem processamento em segundo plano.
- **Erros pela RFC 9457**, com um `code` estável.

Os detalhes estão em [docs/contracts](../../../../docs/contracts/api-conventions.md) e em [api-integration.md](../architecture/api-integration.md).

## Justificativa

- O contrato é barato de mudar agora e caro depois que houver um aplicativo instalado.
- Os dois lados podem avançar em paralelo, e uma diferença aparece em teste, não em produção.
- A marca por operação evita o erro que o ADR 0006 evitou no código: uma hipótese virar definitiva por esquecimento.
- Uma ação de negócio mantém as transições do domínio no servidor. Um `PATCH` de `status` as entregaria ao cliente.

## Consequências

**Positivas**

- Nomes, erros e privacidade foram definidos antes da primeira linha do backend.
- Um exemplo errado ou uma referência quebrada reprova o CI.

**Negativas**

- Toda mudança passa por dois repositórios e por dois pull requests.
- A rastreabilidade e a compatibilidade dependem de revisão. Nenhuma ferramenta as verifica.
- Um contrato sem implementação não foi posto à prova.

**Riscos**

- A maior parte das operações é `preliminary` e pode mudar.
- O suporte das ferramentas Java a OpenAPI 3.1 ainda não foi confirmado. Se faltar, será preciso simplificar as uniões com `null` ou escrever os DTOs à mão.
- Um fornecedor lento pode exigir processamento em segundo plano, o que muda as operações de recomendação.

**Quando rever:** na Etapa 14, pelo suporte das ferramentas Java. Na Etapa 20, com o primeiro cliente. Na Etapa 27, pelo tempo de resposta do fornecedor.
