# Navegação

A navegação usa só o Expo Router: cada arquivo em `app/` é uma rota. Os motivos das escolhas abaixo estão no [ADR 0004](../../../../docs/adr/0004-navigation-structure.md).

## Rotas atuais

```text
app/
  _layout.tsx          tema, navegador raiz e status bar
  index.tsx            /                 redireciona para /welcome
  (public)/
    _layout.tsx        navegador da área pública
    welcome.tsx        /welcome          boas-vindas
  design-system.tsx    /design-system    catálogo, só em desenvolvimento
  +not-found.tsx       qualquer endereço desconhecido
  +html.tsx            HTML raiz, só na web
```

Pastas entre parênteses agrupam rotas sem aparecer na URL.

## Responsabilidade de cada arquivo

| Arquivo                | Faz                                                                          | Não faz                          |
| ---------------------- | ---------------------------------------------------------------------------- | -------------------------------- |
| `app/_layout.tsx`      | Provê o tema, aplica-o à navegação, declara as áreas e controla a status bar | Regra de negócio, busca de dados |
| `app/index.tsx`        | Decide por onde a pessoa entra                                               | Mostrar conteúdo                 |
| `(public)/_layout.tsx` | Configura as telas abertas a todos                                           | Verificar sessão                 |
| Uma rota               | Lê parâmetros e escolhe a tela de `src/features`                             | Layout e regra                   |

## Rotas tipadas

`href` só aceita rotas existentes. Os tipos são gerados em `.expo/types`, fora do Git, quando o servidor de desenvolvimento roda. Depois de criar, mover ou apagar uma rota com o servidor parado, atualize-os da raiz do repositório:

```bash
yarn workspace mobile expo customize tsconfig.json
```

Se o `typecheck` recusar uma rota que existe, os tipos estão desatualizados. Não use `as Href` para contornar.

## Catálogo do Design System

`/design-system` é bloqueada em produção por `Stack.Protected` no layout raiz, com `guard={__DEV__}`. Quem abrir o endereço, inclusive por link externo, cai em `/welcome`. A própria rota também não renderiza nada fora de desenvolvimento. O teste de navegação cobre os dois modos.

O código do catálogo continua no bundle de produção, inacessível. Ele não contém segredos, e nada sigiloso deve ser colocado nele.

## Direção futura

Nada desta seção existe. Ela registra a intenção e os cuidados já conhecidos.

```text
app/
  (public)/            welcome, login, signup, recuperação de senha
  (authenticated)/
    _layout.tsx
    (tabs)/            início, encontros, perfil
                       preferências e recomendações
```

### Autenticação

- O ponto de controle será `Stack.Protected` no layout raiz, com uma área para cada situação. A condição virá da sessão real, que depende de uma decisão ainda em aberto.
- Enquanto isso não existir, não crie sessão simulada nem guarda que sempre libera.
- **A guarda do aplicativo é conveniência de navegação, não segurança.** O backend precisa autorizar cada requisição.
- Declare `redirectTo` com o nome de uma rota do mesmo navegador. Sem ele, a rota bloqueada cai em `index`, cujo redirecionamento não dispara nesse caminho, e a tela fica vazia. Isso foi observado no Expo Router 58.1.

### A URL `/`

`app/index.tsx` e `app/(authenticated)/(tabs)/index.tsx` respondem pela mesma URL, `/`. Se as duas existirem, a da raiz vence e a outra fica inacessível, sem erro nem aviso. Ao criar as abas, dê outro nome à primeira (por exemplo, `home.tsx`) ou remova o `index` da raiz.

### Links para convites

Um convite de encontro deverá abrir o aplicativo na tela certa. O que será preciso decidir e fazer:

1. **Esquema próprio.** O atual é `mobile://`, herdado do template. Qualquer aplicativo pode registrar o mesmo esquema, então ele não serve para convites.
2. **Universal Links (iOS) e App Links (Android).** Exigem um domínio verificado e arquivos publicados nele.
3. **Conteúdo do link.** Só um identificador opaco, sem dados pessoais. O backend valida, expira e confere quem pode abrir.
4. **Pessoa não autenticada.** O destino precisa sobreviver ao login.
5. **Parâmetros são entrada externa.** Valide antes de usar.
6. **Voltar.** Uma tela aberta por link não tem tela anterior. Defina `anchor` no layout dela.
