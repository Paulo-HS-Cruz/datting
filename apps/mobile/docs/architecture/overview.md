# Visão geral da arquitetura

O Datting combina interesses e preferências de duas pessoas para recomendar experiências e locais para encontros. Este documento mostra o sistema como um todo e o limite entre o aplicativo e o backend. A organização interna do aplicativo está em [mobile.md](./mobile.md), e os motivos da escolha, no [ADR 0002](../adr/0002-mobile-architecture.md). O produto e suas regras estão em [docs/product](../../../../docs/product/vision.md), e o modelo, em [domain.md](./domain.md).

## Estado atual

| Parte      | Situação                                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------------------- |
| Aplicativo | Fundação técnica, Design System e domínio inicial prontos em `apps/mobile`. Ainda não há funcionalidade de produto. |
| Backend    | Não existe. Ficará em outro repositório, em Java ou C# (decisão em aberto).                                         |
| Integração | Não existe. Este documento registra apenas os princípios que vão orientá-la.                                        |

## Objetivos

- Permitir que o aplicativo evolua sem depender da tecnologia do backend.
- Manter cada funcionalidade compreensível e testável isoladamente.
- Deixar explícito onde cada tipo de código mora e o que ele pode importar.
- Adicionar estrutura só quando um problema concreto pedir.

## Contexto do sistema

```mermaid
flowchart LR
  pessoa([Pessoa usuária]) --> app[Aplicativo Datting<br/>Expo e React Native]
  app -. "REST sobre HTTPS, JSON (futuro)" .-> api[API do Datting<br/>outro repositório]
  api -.-> dados[(Dados)]
```

As linhas tracejadas ainda não existem.

## Limite entre aplicativo e backend

**O backend é a autoridade** sobre toda regra que exige consistência, segurança ou persistência, como identidade e permissões. O aplicativo pode repetir uma validação para responder mais rápido à pessoa, mas nunca é a única barreira. Qualquer código que roda no aparelho pode ser lido e alterado por quem o possui.

| Responsabilidade                          | Aplicativo | Backend |
| ----------------------------------------- | :--------: | :-----: |
| Interface, navegação e acessibilidade     |     ✔      |         |
| Validação para resposta imediata          |     ✔      |         |
| Validação que garante a regra             |            |    ✔    |
| Autenticação e autorização                |            |    ✔    |
| Consistência entre as duas pessoas do par |            |    ✔    |
| Persistência oficial dos dados            |            |    ✔    |

## Princípios da futura integração

1. **REST sobre HTTPS com JSON.**
2. **OpenAPI como contrato.** O contrato é a referência comum aos dois repositórios e permite trabalhar antes de a API estar pronta.
3. **DTO separado do modelo interno quando os dois diferem.** A conversão acontece em `infrastructure`. Se o formato for igual e estável, um único tipo basta.
4. **Validação na fronteira.** Um tipo TypeScript não existe em tempo de execução, então dado externo é verificado antes de entrar no aplicativo.
5. **Erros consistentes.** Cada adaptador traduz falhas de rede, de contrato e de negócio para erros que a interface entende. Status HTTP não chega às telas.
6. **HTTP isolado.** Só `infrastructure` conhece cliente HTTP, URLs e cabeçalhos.
7. **Configuração por ambiente.** Variáveis `EXPO_PUBLIC_*` são gravadas no bundle e ficam visíveis: servem para endereços, nunca para segredos.
8. **Credenciais em armazenamento seguro do sistema.** Tokens não vão para armazenamento comum, logs ou mensagens de erro.

## Decisões em aberto

São as técnicas. As de produto estão em [business-rules.md](../../../../docs/product/business-rules.md#decisões-pendentes). Nenhuma deve ser tratada como definida:

- Linguagem e framework do backend.
- Onde a combinação de preferências e as recomendações são calculadas.
- Método de autenticação e biblioteca de armazenamento seguro.
- Cliente HTTP e geração de código a partir do OpenAPI.
- Biblioteca de validação de dados externos.
- Gerenciamento de estado compartilhado e remoto. Os critérios estão em [mobile.md](./mobile.md#estado).
