# Design System

Base visual do Datting: tokens, temas e componentes próprios, sem biblioteca de interface. Os motivos da escolha estão no [ADR 0003](../../../../docs/adr/0003-design-system.md).

Para ver tudo funcionando, rode `yarn dev:mobile` e abra o catálogo pelo botão da tela de boas-vindas. Ele só existe em desenvolvimento.

## Identidade

A interface deve transmitir conforto e intimidade com poucos elementos: fundo quente, muito espaço, um único destaque por tela. Evite gradientes decorativos, cores saturadas, sombras fortes e animação sem função.

| Cor             | Valor     | Papel na identidade                  |
| --------------- | --------- | ------------------------------------ |
| Charcoal        | `#25211F` | Texto no claro, superfície no escuro |
| Cream           | `#F5EFE8` | Fundo no claro, texto no escuro      |
| Terracotta      | `#A86F63` | Cor da marca. Marca o foco no claro  |
| Sand            | `#B5A18A` | Ação secundária no claro             |
| White           | `#FFFFFF` | Superfícies no claro                 |
| Deep Terracotta | `#805046` | Ação principal e destaque no claro   |

Terracotta não é usada em texto nem em botões: ela tem contraste de 3,59:1 sobre Cream e 4,10:1 sobre White, e texto normal exige 4,5:1. Deep Terracotta tem 5,83:1 e 6,66:1.

A paleta também tem tons de apoio, derivados das cores da marca, e tons de retorno (verde, âmbar, vermelho e azul). Todos ficam em [colors.ts](../../src/shared/theme/tokens/colors.ts).

## Como as peças se encaixam

```text
tokens/colors.ts (valores)  →  themes/light.ts e dark.ts (papéis)  →  useTheme()  →  componentes
tokens/spacing.ts, typography.ts, borders.ts, sizes.ts, opacity.ts  ───────────────→  componentes
```

- **Token primitivo** é um valor sem significado, como `palette.sand`. Só os temas o importam.
- **Token semântico** é um papel, como `colors.primary`. É o que os componentes usam, via `useTheme()`.
- Espaçamento, tipografia e bordas não mudam com o tema, então são importados diretamente.

## Cores semânticas

| Token                                 | Claro                 | Escuro                | Uso                                        |
| ------------------------------------- | --------------------- | --------------------- | ------------------------------------------ |
| `background`                          | `#F5EFE8`             | `#191614`             | Fundo da tela                              |
| `surface`                             | `#FFFFFF`             | `#25211F`             | Cartões e campos                           |
| `surfaceElevated`                     | `#FFFFFF`             | `#322C29`             | Superfície acima das outras                |
| `primary` / `primaryForeground`       | `#805046` / `#FFFFFF` | `#D9A598` / `#25211F` | Ação principal e texto sobre ela           |
| `secondary` / `secondaryForeground`   | `#B5A18A` / `#25211F` | `#51473F` / `#F5EFE8` | Ação secundária e texto sobre ela          |
| `textPrimary`                         | `#25211F`             | `#F5EFE8`             | Títulos e texto principal                  |
| `textSecondary`                       | `#51473F`             | `#CFC3B7`             | Texto de apoio                             |
| `textMuted`                           | `#695D55`             | `#B0A295`             | Ajuda, legenda, placeholder e desabilitado |
| `border`                              | `#8C7B69`             | `#94857A`             | Contorno de campos e botões                |
| `divider`                             | `#E3D9CC`             | `#403833`             | Separação decorativa                       |
| `success`, `warning`, `error`, `info` | tons escuros          | tons claros           | Retorno, sempre acompanhado de texto       |
| `disabled`                            | `#E3D9CC`             | `#403833`             | Fundo de controle desabilitado             |
| `focus`                               | `#A86F63`             | `#D9A598`             | Indicação de foco                          |

## Escalas

**Espaçamento:** 0, 4, 8, 12, 16, 20, 24, 32, 40, 48 e 64. A chave é o próprio valor: `spacing[16]`. Se um layout pedir um valor intermediário, use o degrau mais próximo.

**Tipografia:** usa a fonte do sistema.

| Variante    | Tamanho / linha | Peso | Uso                                     |
| ----------- | --------------- | ---- | --------------------------------------- |
| `display`   | 40 / 48         | 600  | Uma ou duas palavras curtas em destaque |
| `heading1`  | 32 / 40         | 600  | Título da tela                          |
| `heading2`  | 24 / 32         | 600  | Seção                                   |
| `heading3`  | 20 / 28         | 600  | Subseção, título de cartão              |
| `bodyLarge` | 18 / 28         | 400  | Introdução                              |
| `body`      | 16 / 24         | 400  | Texto corrido (padrão)                  |
| `bodySmall` | 14 / 20         | 400  | Texto de apoio                          |
| `caption`   | 12 / 16         | 400  | Legenda                                 |
| `label`     | 14 / 20         | 500  | Rótulo de campo                         |
| `button`    | 16 / 24         | 600  | Botão                                   |

Frases longas não usam `display`: com a fonte do aparelho em 200%, palavras de nove letras não cabem em um celular estreito e quebram no meio.

**Bordas:** `borderWidth.thin` (1) e `thick` (2, para foco e erro). Raios `roundedSmall` (8), `roundedMedium` (12), `roundedLarge` (20) e `roundedFull`. Combine os três primeiros com `borderCurve: 'continuous'`.

**Elevação:** `theme.elevation.raised` é um `boxShadow`, que Android, iOS e web entendem igualmente. Use `<Surface elevated>` em vez de aplicar a sombra à mão. No escuro a sombra quase não aparece, então o que eleva é a cor mais clara.

**Movimento:** não há tokens, porque nada é animado pelo aplicativo.

## Temas

O `ThemeProvider`, no layout raiz, segue a preferência do aparelho e reage quando ela muda. Sem preferência, usa o claro, que é a identidade principal. Os dois temas têm o mesmo contrato, o tipo `Theme`: faltar uma cor é erro de compilação.

A propriedade `name` força um tema. Hoje só o catálogo a usa. A escolha de tema pela pessoa não existe nem é salva.

Na web, o servidor não conhece a preferência do navegador. Ele envia o tema claro, e o escuro entra assim que o JavaScript carrega.

**Splash e HTML raiz:** o [app.json](../../app.json) repete o `background` dos dois temas, porque JSON não importa tokens. Mude os dois juntos.

## Componentes

Ficam em [src/shared/ui](../../src/shared/ui), um arquivo por componente.

| Componente     | Para quê                                                                               |
| -------------- | -------------------------------------------------------------------------------------- |
| `Screen`       | Moldura de toda tela: fundo, área segura, margem, largura máxima, rolagem e teclado    |
| `AppText`      | Todo texto. Recebe `variant`, `color` e `align`                                        |
| `Button`       | Ação com texto: `primary`, `secondary`, `outline`, `ghost`, com `disabled` e `loading` |
| `IconButton`   | Ação só com ícone. `accessibilityLabel` é obrigatório                                  |
| `TextField`    | Campo com rótulo, ajuda, erro e estado desabilitado. Não valida nada                   |
| `Surface`      | Área destacada do fundo, com elevação opcional                                         |
| `Card`         | `Surface` com contorno e espaço interno, para conteúdo que forma uma unidade           |
| `Divider`      | Linha de separação                                                                     |
| `LoadingState` | Carregando, com uma mensagem que diz o quê                                             |
| `EmptyState`   | Não há conteúdo, e nada deu errado. Ação opcional                                      |
| `ErrorState`   | Algo falhou. Ação opcional para tentar de novo                                         |

`Icon` e `StateMessage` são peças internas dos componentes acima.

```tsx
<Screen contentStyle={{ gap: spacing[24] }}>
  <AppText variant="heading1">Onde vocês moram?</AppText>
  <TextField
    label="Cidade"
    value={city}
    onChangeText={setCity}
    errorMessage={error}
    autoComplete="postal-address-locality"
  />
  <Button label="Continuar" loading={saving} onPress={save} />
</Screen>
```

Para navegar, o botão vira link e mantém a aparência:

```tsx
<Link href="/welcome" asChild>
  <Button label="Voltar ao início" />
</Link>
```

## Estilização

- Use `StyleSheet` com tokens para o que é fixo e `useTheme()` para o que depende do tema.
- Não escreva cor, tamanho de fonte ou distância fora dos tokens. Um valor realmente local pode existir, com um comentário que o explique.
- `style` serve para layout, como margem e largura. Se precisar mudar a cor de um botão, falta uma variante.
- Prefira `gap` a margens.
- Nem tudo é cartão. Agrupe primeiro com espaço e títulos.

Um componente entra em `shared/ui` quando duas telas reais precisam dele. Até lá, fica na funcionalidade.

## Acessibilidade

A referência é a WCAG 2.2, nível AA. **O projeto não declara conformidade**: testes automáticos cobrem só parte dos critérios, e falta testar com leitores de tela em aparelhos.

| Requisito                                                  | Como é garantido                                  |
| ---------------------------------------------------------- | ------------------------------------------------- |
| Texto com 4,5:1 e contornos e foco com 3:1, nos dois temas | Teste automático em `themes.test.ts`              |
| Alvo de toque de pelo menos 48 pontos                      | `sizes.touchTarget` nos componentes               |
| Nome, papel e estado expostos ao leitor de tela            | Testes dos componentes                            |
| Erro nunca indicado só por cor                             | Mensagem em texto, ícone e contorno mais grosso   |
| A fonte acompanha o aparelho                               | Altura mínima em vez de fixa, e `Screen` que rola |
| Foco visível com teclado                                   | Contorno na cor `focus`, na web                   |
| Movimento reduzido                                         | Nenhuma animação própria                          |

Regras para código novo:

- Não use `allowFontScaling={false}` nem altura fixa em volta de texto.
- Variantes `display` e `heading` são anunciadas como título. Se o texto só parece um título, passe `role="none"`.
- Use as propriedades `aria-*`. A versão web não entende `accessibilityState`.
- Use só as cores de texto aceitas por `AppText`. As outras não garantem contraste.

## Limitações conhecidas

- A interface foi vista na web e em um emulador Android, com o Expo Go. No iOS há só testes e bundle: teclado, área segura e fontes ainda precisam ser vistos lá.
- Nenhum leitor de tela foi usado. Os testes conferem o que é exposto a ele, não como soa.
- Um controle `outline` ou `ghost` desabilitado se distingue principalmente pela cor do texto. O estado também é exposto ao leitor de tela.
- Ícones do aplicativo e da splash ainda são os do template do Expo.
