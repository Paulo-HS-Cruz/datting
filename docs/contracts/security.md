# Segurança da API

O que o contrato exige do futuro backend e o que ainda falta decidir. Nada está implementado.

**O backend é a única barreira.** O aplicativo roda no aparelho de quem o usa e pode ser alterado. As validações dele melhoram a resposta para a pessoa, mas não protegem nada.

## Autenticação

- O token de acesso vai em `Authorization: Bearer`. Bearer diz só como o token é enviado, não como ele é feito: pode ser JWT ou um valor opaco. O cliente nunca lê o conteúdo.
- O acesso é renovado com `refreshTokens`. O cliente sempre guarda o token devolvido, e por isso o servidor pode adotar a rotação sem mudar o contrato.
- Senhas e tokens só entram pelo corpo. As respostas com tokens levam `Cache-Control: no-store`.
- O aplicativo guarda os tokens no armazenamento seguro do sistema, nunca em armazenamento comum ou em registros.

São públicas só as operações que existem para quem ainda não tem um token válido: `registerUser`, `loginUser`, `refreshTokens`, `logoutUser`, `requestPasswordReset` e `resetPassword`. Todas as outras exigem o token. O contrato protege por padrão, e cada exceção está escrita na operação.

### Descobrir se alguém tem conta

| Operação               | Revela?                                                                                        |
| ---------------------- | ---------------------------------------------------------------------------------------------- |
| `requestPasswordReset` | Não. A resposta e o tempo são sempre os mesmos.                                                |
| `loginUser`            | Não. E-mail desconhecido e senha errada têm a mesma resposta.                                  |
| `registerUser`         | **Sim**, com `EMAIL_ALREADY_REGISTERED`. O limite de pedidos reduz o risco, mas não o elimina. |

Para fechar o último caso, o cadastro responderia sempre igual e terminaria por um link enviado ao e-mail. Isso exige verificar o e-mail, o que ainda não foi decidido (DP-036). Por isso, a operação é `preliminary`.

## Autorização

- O servidor descobre quem pede pelo token. Nenhuma operação aceita o identificador da própria pessoa.
- Em toda operação com `{sessionId}`, o servidor confere se a pessoa participa da sessão (BR-PRIVACY-002). Conhecer o identificador não dá acesso.
- Quem não participa recebe `404`, igual ao de uma sessão que não existe.
- Cada pessoa só lê, altera e confirma as próprias preferências (BR-SESSION-005). Não existe endereço para as do outro.

## Convites

O token do convite é uma credencial: quem o tem entra na sessão.

| Cuidado                                              | Como o contrato trata                                                                                     |
| ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Vazar em endereço, registro ou ferramenta de análise | `acceptInvitation` recebe o token no corpo. Nenhum endereço da API o contém.                              |
| Ser adivinhado                                       | É opaco e longo, e as tentativas são limitadas. Como gerar o valor será decidido na Etapa 25.             |
| Ser lido do banco de dados                           | O servidor guarda só um hash. Por isso, o token aparece uma vez só, em `createInvitation`.                |
| Ser reutilizado                                      | Serve para uma entrada, por 7 dias, e um convite novo invalida o anterior (BR-INVITE-001, BR-INVITE-002). |
| Identificar alguém                                   | Não contém nenhum dado pessoal.                                                                           |

**Risco que continua:** para compartilhar o convite, o aplicativo vai colocar o token em um link. O link passa por aplicativos de mensagem e pode ficar em históricos. A Etapa 25 precisa escolher o formato e retirar o token do endereço assim que o aplicativo abrir. O uso único e o prazo limitam o dano.

## Privacidade

| Informação                                 | Onde aparece na API                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| E-mail                                     | Só em `registerUser` e `getCurrentUser`, para a própria pessoa                                      |
| Respostas das preferências                 | Só em `getMyPreferences` e `getMySessionPreferences`, para a própria pessoa                         |
| Interesses em comum                        | `MatchResult`, para os dois (BR-PRIVACY-003)                                                        |
| Orçamento                                  | Nunca para o outro. Se não há faixa em comum, os dois recebem um aviso sem valores (BR-BUDGET-005). |
| Restrições alimentares e de acessibilidade | Nunca para o outro, nem em justificativas ou avisos (BR-PRIVACY-004)                                |
| Raio de busca                              | Nunca para o outro. BR-PRIVACY-003 permitiria mostrá-lo, mas nenhuma tela precisa disso.            |
| Posição de uma pessoa                      | Não existe na API. O lugar da busca é escolhido pelos dois (BR-SEARCH-001).                         |

- **Textos diferentes para cada um.** As justificativas e o que falta confirmar em uma recomendação podem mudar conforme quem pede. Quem decide é o servidor: esconder na tela não basta, porque o dado já teria chegado ao aparelho.
- **Nada de contagens.** A resposta não diz quantas opções foram eliminadas, porque isso revelaria uma restrição.
- **Consentimento.** Uma restrição sensível só é aceita com `consentGiven: true` (BR-PREF-005). Registrar o texto aceito e permitir a revogação depende de DP-032.
- **Registros.** Senhas, tokens, preferências, restrições, coordenadas e corpos de pedidos não vão para os registros.

## Limites

Todo texto, lista e número recebido tem um máximo no contrato, e propriedades desconhecidas são recusadas. Além disso, o servidor limita o tamanho do corpo e a quantidade de pedidos.

As operações que declaram `429` são as que custam caro ou atraem abuso: as de autenticação, criar sessões, emitir e aceitar convites, matching e recomendações. As de autenticação precisam de limite por conta e por origem. Os valores serão definidos com a implementação.

## OWASP API Security Top 10 (2023)

| Risco                                             | Tratamento                                                                                                   |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| API1 Acesso a objetos de outros                   | Participação conferida em cada pedido. `404` para quem não participa.                                        |
| API2 Autenticação falha                           | Respostas iguais para credenciais erradas, limite de pedidos e token só no corpo. Faltam as decisões abaixo. |
| API3 Acesso a propriedades indevidas              | Pedidos fechados: não dá para enviar `status` ou `creator`. Respostas com só o necessário.                   |
| API4 Consumo sem limite                           | Máximos em todo valor recebido, paginação e `429`                                                            |
| API5 Acesso a funções indevidas                   | Não há operação administrativa. Aceitar a própria proposta de lugar recebe `403`.                            |
| API6 Abuso de fluxos de negócio                   | Limite em cadastro, sessões, convites e recomendações                                                        |
| API7 Servidor induzido a acessar endereços (SSRF) | Nenhuma operação recebe um endereço                                                                          |
| API8 Configuração insegura                        | Erros sem detalhes internos, só HTTPS. O restante é da Etapa 16 em diante.                                   |
| API9 Inventário desatualizado                     | Um contrato só, que lista todas as operações. O backend não publica o que não está nele.                     |
| API10 Confiança em APIs de terceiros              | O formato não depende do fornecedor, e dado desconhecido é `null`, nunca um palpite. Validar na Etapa 27.    |

## Decisões técnicas pendentes

Nenhuma muda o formato das operações, exceto onde indicado. As de produto estão em [business-rules.md](../product/business-rules.md#decisões-pendentes).

| Decisão                                         | Sugestão                                                                                | Quando   |
| ----------------------------------------------- | --------------------------------------------------------------------------------------- | -------- |
| Formato do token de acesso: JWT ou opaco        | Comparar revogação imediata com consulta ao banco em cada pedido                        | Etapa 21 |
| Prazo do token de acesso e do refresh token     | O acesso curto, e a renovação mais longa. O valor `900` do exemplo é ilustrativo.       | Etapa 21 |
| Rotação do refresh token                        | Trocar a cada uso e encerrar tudo se um token antigo reaparecer. O contrato já permite. | Etapa 21 |
| Revogação ao trocar a senha                     | Encerrar todos os acessos                                                               | Etapa 21 |
| Ver e encerrar acessos de outros aparelhos      | Exige operações novas: [proposals.md](./proposals.md)                                   | Etapa 21 |
| Senha: tamanho mínimo e lista de senhas vazadas | Começar em 8 caracteres, sem exigir tipos de caractere. Muda o mínimo no contrato.      | Etapa 21 |
| Prazo do token de redefinição de senha          | Curto, de uso único                                                                     | Etapa 21 |
| Por quanto tempo guardar as `Idempotency-Key`   | Pelo menos 24 horas                                                                     | Etapa 24 |
| Precisão das coordenadas do lugar da busca      | Guardar a menor que resolva a busca                                                     | Etapa 27 |
