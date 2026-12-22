# ADR 0008: Arquitetura modular do backend

## Status

Aceito em 2026-12-21.

## Contexto

O backend existe desde a Etapa 15, com uma classe e nenhum módulo. A [seção 13 da especificação global](../PROJECT_MASTER.md#13-arquitetura-backend) aprovou um monólito modular e esboçou nove módulos, mas se declara conceitual e determina que "a divisão definitiva deverá respeitar o domínio estabelecido". O domínio foi estabelecido na Etapa 12, e o [ADR 0006](./0006-domain-model.md) já decidiu fronteiras de agregado que atravessam essa lista.

O produto é usado por **duas** pessoas sobre o mesmo objeto. Convites, confirmações e aprovações são disputas por recurso único, e o [domain.md](../architecture/domain.md) exige cinco garantias transacionais do backend. Ao mesmo tempo, a sessão é compartilhada e as preferências são privadas: a fronteira entre o comum e o privado precisa estar no modelo.

Nada de negócio será implementado nesta etapa. A decisão é sobre onde o código vai nascer, não sobre o código.

## Alternativas

**Divisão em módulos**

1. Os nove módulos da seção 13: `identity`, `users`, `preferences`, `datingsession`, `invitations`, `matching`, `recommendations`, `experiences`, `shared`. Segue o documento mestre ao pé da letra, mas contraria o ADR 0006 em três pontos e separa `invitations` da sessão, deixando o invariante "uma vaga, um convidado" atravessando uma fronteira.
2. Seis módulos, respeitando o ADR 0006: convites dentro de `datingsession`, experiências dentro de `recommendations`, e `users` adiado por não haver dado de perfil definido.

**Materialização da estrutura**

1. Criar os pacotes de todos os módulos agora, para a arquitetura ficar visível na IDE. Materializa uma estrutura sem conteúdo e contraria a proibição de diretório vazio.
2. Criar pacotes com `package-info.java` documentando cada módulo. Não são vazios, mas ainda antecipam uma estrutura cujo conteúdo não existe.
3. Nenhum pacote: a arquitetura vive na documentação e nas regras automatizadas, que passam a valer quando a primeira classe aparecer.

**Verificação das regras**

1. Só revisão humana. Custo zero, e nenhuma garantia.
2. Spring Modulith 2.2.0. Traz convenção, documentação automatizada e rastreabilidade de eventos, mas não é gerenciado pelo BOM do Spring Boot, acrescenta dependência de runtime e **descobre módulos pela estrutura de pacotes** — sem pacotes, `verify()` não encontraria nada e passaria vazio.
3. ArchUnit 1.5.1 em escopo de teste. Uma dependência, nenhum efeito em runtime, e expressa todas as regras de camada e de fronteira.
4. Os dois.

**Comunicação entre módulos**

1. Eventos de aplicação desde já, para desacoplar. Quebraria os invariantes transacionais, que são o centro do produto.
2. Chamada síncrona ao caso de uso público, com eventos documentados como mecanismo futuro.

## Decisão

Adotar, em cada caso, a alternativa que respeita o domínio já aprovado:

- **Seis módulos:** `identity`, `preferences`, `datingsession`, `matching`, `recommendations` e `shared`. `invitations` fica dentro de `datingsession`; `experiences`, dentro de `recommendations`; `users` é adiado. Cada um tem gatilho de separação registrado.
- **Nenhum pacote vazio.** A estrutura nasce com o primeiro código de cada módulo.
- **ArchUnit 1.5.1, escopo `test`.** Sete das catorze regras de dependência ficam automatizadas. Spring Modulith adiado, com gatilhos de reavaliação.
- **Comunicação síncrona** pelo caso de uso público, dentro da mesma transação quando o invariante exigir. A superfície pública de um módulo é o pacote `application` dele.
- **Validação negativa obrigatória.** Como não há código de negócio, toda regra passaria sem verificar nada. Fixtures em escopo de teste provam que cada regra rejeita uma violação real, e uma regra que não acusa reprova o build.

Os detalhes estão na documentação do backend: [fronteiras](../../../datting-api/docs/architecture/module-boundaries.md), [camadas](../../../datting-api/docs/architecture/modular-architecture.md), [regras](../../../datting-api/docs/architecture/dependency-rules.md), [comunicação](../../../datting-api/docs/architecture/module-communication.md), [propriedade dos dados](../../../datting-api/docs/architecture/data-ownership.md) e [testes arquiteturais](../../../datting-api/docs/engineering/architecture-testing.md).

## Justificativa

- **Separar `invitations` custaria um invariante.** Aceitar um convite e ocupar a vaga são uma operação só. Dentro da sessão isso é um invariante de agregado; fora, vira coordenação entre dois donos, que é o tipo de problema que não aparece em teste e aparece em produção com duas pessoas na mesma vaga.
- **Criar um módulo sem conteúdo é adivinhação registrada como decisão.** `users` sem dado de perfil devolveria o identificador que `identity` já tem. O gatilho documentado permite cobrar a criação quando houver motivo.
- **Uma regra verificada vale mais que uma regra escrita.** O grafo de dependências é acíclico por desenho, mas seria violado na primeira pressa se nada reprovasse o build.
- **O Spring Modulith entregaria zero verificação hoje.** Sem pacotes de módulo, ele não tem o que descobrir. Adotá-lo agora seria pagar dependência de runtime e alinhamento de BOM por uma garantia que só existiria no futuro — e ele usa ArchUnit por baixo de qualquer forma.
- **O fluxo de informação é circular, o de código não precisa ser.** A sessão guarda referências opacas ao resultado de matching e à experiência escolhida, o que mantém o grafo acíclico sem contrariar o desenho do domínio.

## Consequências

**Positivas**

- Uma violação de camada ou de fronteira reprova o build, em menos de um segundo, sem depender de revisão.
- O domínio fica testável sem container, porque framework nele é violação verificada.
- A privacidade virou regra de dependência: `datingsession` não pode ler o conteúdo das preferências, e isso é teste, não convenção.
- Os três módulos não criados têm gatilho explícito, então a revisão é uma decisão e não um esquecimento.

**Negativas**

- A seção 13 da especificação global passa a divergir da arquitetura real em três módulos, e precisa ser corrigida.
- Java não impede acesso entre pacotes do mesmo jar. A fronteira é sustentada por teste, não pelo compilador.
- As regras dependem da convenção de nomes das camadas. Um pacote chamado `services` não seria verificado por regra nenhuma.
- A versão do ArchUnit é fixada por nós, porque o BOM do Spring Boot não a gerencia. Atualizá-la é trabalho manual.

**Riscos**

- **Verde enganoso.** Hoje o teste de produção passa sem examinar classe alguma. A validação negativa compensa, mas quem ler o resultado do build sem ler a documentação pode concluir que a arquitetura está verificada. Está registrado no [architecture-testing.md](../../../datting-api/docs/engineering/architecture-testing.md).
- **Fixture consertada.** Se alguém "corrigir" uma fixture, o teste de detecção fica vazio e o build continua verde sem provar nada.
- **Agregado único sob pressão.** `DatingSession` concentra estado, participantes, convites, origem da busca e aprovações. Se a concorrência entre dois participantes se mostrar cara na Etapa 17, a fronteira do agregado volta à discussão.
- **`shared` crescendo.** A regra de só mover um tipo no segundo uso real depende de disciplina; nenhum teste distingue shared kernel de depósito de utilitários.

**Quando rever:** na Etapa 17, pelo custo de concorrência no agregado e pela automação da regra 11. Na Etapa 21, quando `identity` ganhar código e a autorização por participação for implementada. No terceiro módulo com código, pelos gatilhos do Spring Modulith.
