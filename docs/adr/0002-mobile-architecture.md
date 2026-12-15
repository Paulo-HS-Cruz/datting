# ADR 0002: Arquitetura do aplicativo mobile

## Status

Aceito em 2026-12-12.

## Contexto

O aplicativo tem a fundação técnica pronta (Expo, TypeScript strict, ESLint, Prettier e Jest) e ainda nenhuma funcionalidade de produto. As próximas etapas vão adicionar telas, regras e integração com um backend que não existe, ficará em outro repositório e ainda não tem tecnologia definida.

O código do template não indicava onde colocar regra de negócio ou integração. Componentes e hooks dividiam a mesma pasta, constantes ficavam fora de `src/`, e o alias `@/*` também alcançava as rotas, o que permitia que módulos internos dependessem delas.

## Alternativas

1. **Organização por tipo técnico** (`components/`, `hooks/`, `services/`). É simples e familiar, mas espalha cada funcionalidade por várias pastas e não impõe direção às dependências.
2. **Clean Architecture completa em todo o aplicativo**, com camadas globais e todas obrigatórias. A direção é clara, mas uma tela simples exigiria arquivos que só repassam chamadas.
3. **Funcionalidades com camadas opcionais.** Cada funcionalidade agrupa seu código e cria só as camadas necessárias, com direção de dependência verificada.
4. **Um pacote por funcionalidade no monorepo.** Oferece o isolamento mais forte, com custo de configuração e versionamento injustificado para um aplicativo e nenhuma funcionalidade.
5. **Manter a estrutura do template** e decidir depois. Não custa nada agora, mas as primeiras funcionalidades criariam o padrão por acidente.

## Decisão

Adotar a **alternativa 3**:

- `app/` contém só rotas, `src/features/` contém o produto, `src/shared/` contém o que é realmente compartilhado e `src/core/` conterá composição e mecanismos transversais.
- As camadas `domain`, `application`, `infrastructure` e `presentation` são opcionais em cada funcionalidade.
- As dependências apontam para o domínio. Implementações concretas são escolhidas em um ponto explícito e passadas por parâmetro ou props, sem framework de injeção.
- Há um único alias, `@/*`, que aponta para `src/*`.
- O ESLint já instalado verifica a direção das dependências.
- Diretórios só são criados com conteúdo.

Os detalhes estão em [mobile.md](../../apps/mobile/docs/architecture/mobile.md).

**Esta decisão não cobre** biblioteca de estado, cliente HTTP, autenticação, armazenamento nem tecnologia do backend. Esses pontos continuam em aberto e estão listados em [overview.md](../architecture/overview.md#decisões-em-aberto).

## Justificativa

- O produto vai crescer por funcionalidades, então o que muda junto deve ficar junto.
- Isolar integrações atrás de portas permite avançar sem esperar o backend e trocar a implementação sem tocar em telas e regras.
- Camadas opcionais mantêm simples o que é simples.
- Regras verificadas por ferramenta resistem melhor ao tempo do que regras só escritas, e aqui não exigiram dependência nova.

## Consequências

**Positivas**

- Fica claro onde cada código mora e o que pode importar.
- Regra de negócio pode ser testada sem interface, rede ou aparelho.
- Uma violação de camada reprova o `yarn run check`.

**Negativas**

- Quem chega precisa aprender as regras antes de criar a primeira funcionalidade.
- Conversões entre formatos e portas acrescentam código quando há integração externa.
- O import de `@/constants` e `@/components` mudou para `@/shared/...`, e arquivos da raiz do aplicativo não são mais alcançados pelo alias.

**Riscos**

- Excesso de camadas em funcionalidades simples.
- `shared` crescer sem critério.
- A estrutura foi definida antes de qualquer funcionalidade real e pode precisar de ajuste.

## Critérios de revisão futura

Reveja esta decisão se:

- A primeira ou a segunda funcionalidade real precisar contornar as regras para ser implementada.
- A maioria das funcionalidades tiver camadas que só repassam chamadas.
- Um segundo aplicativo ou pacote precisar reutilizar o mesmo código, o que reabre a alternativa 4.
- O Expo Router mudar a forma de organizar rotas.
