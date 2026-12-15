# ADR 0003: Design System próprio

## Status

Aceito em 2026-12-12.

## Contexto

O aplicativo só tinha a paleta e os componentes de demonstração do template. O tema estava dividido entre um arquivo de cores, um hook com versão separada para web e componentes que aceitavam qualquer cor. Na web, o tema escuro nunca era aplicado.

As próximas telas precisam de uma identidade definida, de contraste verificado e de componentes acessíveis que funcionem em Android, iOS e web.

## Alternativas

1. **Biblioteca de componentes** (React Native Paper, Tamagui, UI Kitten). Traz muitos componentes prontos, mas impõe uma linguagem visual, pesa no bundle e cria dependência das versões dela.
2. **Estilo por classes utilitárias** (NativeWind). É produtivo, mas adiciona uma etapa de build e uma segunda forma de escrever estilos, e ainda exige criar os componentes.
3. **Cores semânticas do sistema operacional.** É a opção mais nativa, mas a aparência muda entre plataformas e não expressa a marca.
4. **Tokens e componentes próprios com os recursos do React Native.** Exige escrever e manter o básico, com controle total da aparência e nenhuma dependência.

## Decisão

Adotar a **alternativa 4**:

- Tokens primitivos alimentam dois temas tipados, claro e escuro. Componentes usam só tokens semânticos.
- O tema chega por React Context e segue a preferência do aparelho. Não há biblioteca de estado nem persistência.
- Estilos usam `StyleSheet`, elevação usa `boxShadow`, e as fontes são as do sistema.
- Ícones vêm do `expo-symbols`, já instalado: SF Symbols no iOS e Material Symbols no Android e na web.
- Os componentes ficam em `src/shared/ui`, em arquivos planos com o teste ao lado.
- O contraste dos dois temas é verificado por teste automático.

Os detalhes estão em [design-system.md](../../apps/mobile/docs/architecture/design-system.md).

## Justificativa

- O conjunto inicial é pequeno, e o React Native já oferece o que ele precisa.
- A identidade pede sobriedade, e adaptar uma biblioteca com linguagem própria daria mais trabalho do que criar onze componentes simples.
- Papéis semânticos permitem ajustar um tema sem tocar em tela nenhuma.

## Consequências

**Positivas**

- Nenhuma dependência nova.
- Uma cor sem contraste suficiente reprova os testes.
- Mudanças visuais se concentram em um lugar.

**Negativas**

- Componentes complexos, como seletor de data ou folha deslizante, terão de ser avaliados caso a caso.
- A acessibilidade de cada componente é responsabilidade do projeto.
- Na web, quem usa o tema escuro vê o claro por um instante, até o JavaScript carregar.

**Riscos**

- A base nasceu antes das telas reais, e algum componente pode precisar mudar com o primeiro uso.

## Quando rever

- Se vários componentes complexos forem necessários de uma vez.
- Se a pessoa puder escolher o tema, o que exige persistência.
