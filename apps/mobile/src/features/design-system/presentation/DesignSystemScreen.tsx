import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { borderRadius, borderWidth } from '@/shared/theme/tokens/borders';
import { sizes } from '@/shared/theme/tokens/sizes';
import { spacing } from '@/shared/theme/tokens/spacing';
import { typography, type TypographyVariant } from '@/shared/theme/tokens/typography';
import type { SemanticColors, ThemeName } from '@/shared/theme/types';
import { useTheme } from '@/shared/theme/useTheme';
import { AppText } from '@/shared/ui/AppText';
import { Button, type ButtonVariant } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Divider } from '@/shared/ui/Divider';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';
import { IconButton } from '@/shared/ui/IconButton';
import { LoadingState } from '@/shared/ui/LoadingState';
import { Screen } from '@/shared/ui/Screen';
import { Surface } from '@/shared/ui/Surface';
import { TextField } from '@/shared/ui/TextField';

const THEME_OPTIONS: { label: string; name?: ThemeName }[] = [
  { label: 'Sistema' },
  { label: 'Claro', name: 'light' },
  { label: 'Escuro', name: 'dark' },
];

const BUTTON_VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'outline', 'ghost'];
const HEART_ICON = { ios: 'heart', android: 'favorite', web: 'favorite' } as const;

/** Development tool that shows the whole Design System in one place. */
export function DesignSystemScreen() {
  const [themeName, setThemeName] = useState<ThemeName>();

  return (
    <ThemeProvider name={themeName}>
      <Screen contentStyle={styles.content}>
        <AppText color="textSecondary">
          Ferramenta de desenvolvimento. Os botões desta tela são demonstrações.
        </AppText>

        <Section title="Tema">
          <View role="radiogroup" aria-label="Tema" style={styles.row}>
            {THEME_OPTIONS.map(({ label, name }) => (
              <Button
                key={label}
                role="radio"
                aria-checked={themeName === name}
                variant={themeName === name ? 'primary' : 'outline'}
                label={label}
                onPress={() => setThemeName(name)}
              />
            ))}
          </View>
        </Section>

        <Colors />
        <Typography />
        <Buttons />
        <TextFields />

        <Section title="Superfícies">
          <Surface style={styles.surface}>
            <AppText>Surface</AppText>
          </Surface>
          <Surface elevated style={styles.surface}>
            <AppText>Surface elevada</AppText>
          </Surface>
          <Card>
            <AppText variant="heading3">Card</AppText>
            <Divider />
            <AppText color="textSecondary">Agrupa conteúdo que forma uma unidade.</AppText>
          </Card>
        </Section>

        <Section title="Estados">
          <Card>
            <LoadingState message="Carregando exemplo…" />
          </Card>
          <Card>
            <EmptyState
              title="Nada por aqui"
              description="Exemplo de conteúdo vazio."
              action={{ label: 'Ação de exemplo', onPress: noop }}
            />
          </Card>
          <Card>
            <ErrorState
              title="Algo deu errado"
              description="Exemplo de falha com recuperação."
              action={{ label: 'Tentar de novo', onPress: noop }}
            />
          </Card>
        </Section>
      </Screen>
    </ThemeProvider>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <AppText variant="heading2">{title}</AppText>
      {children}
    </View>
  );
}

function Colors() {
  const { colors } = useTheme();
  const names = Object.keys(colors) as (keyof SemanticColors)[];

  return (
    <Section title="Cores semânticas">
      {names.map((name) => (
        <View key={name} style={styles.swatchRow}>
          <View
            style={[styles.swatch, { backgroundColor: colors[name], borderColor: colors.border }]}
          />
          <AppText variant="label">{name}</AppText>
          <AppText variant="caption" color="textMuted">
            {colors[name]}
          </AppText>
        </View>
      ))}
    </Section>
  );
}

function Typography() {
  const variants = Object.keys(typography) as TypographyVariant[];

  return (
    <Section title="Tipografia">
      {variants.map((variant) => (
        // The samples are not headings of this screen.
        <AppText key={variant} variant={variant} role="none">
          {variant}
        </AppText>
      ))}
    </Section>
  );
}

function Buttons() {
  return (
    <Section title="Botões">
      {BUTTON_VARIANTS.map((variant) => (
        <View key={variant} style={styles.row}>
          <Button variant={variant} label={variant} onPress={noop} />
          <Button variant={variant} label="disabled" disabled onPress={noop} />
          <Button variant={variant} label="loading" loading onPress={noop} />
        </View>
      ))}
      <View style={styles.row}>
        <IconButton icon={HEART_ICON} accessibilityLabel="Favoritar (exemplo)" onPress={noop} />
        <IconButton
          icon={HEART_ICON}
          accessibilityLabel="Favoritar desabilitado (exemplo)"
          disabled
          onPress={noop}
        />
      </View>
    </Section>
  );
}

function TextFields() {
  const [value, setValue] = useState('');

  return (
    <Section title="Campos de texto">
      <TextField
        label="Com ajuda"
        placeholder="Digite algo"
        helperText="O texto fica só nesta tela."
        value={value}
        onChangeText={setValue}
      />
      <TextField label="Com erro" defaultValue="abc" errorMessage="Exemplo de mensagem de erro." />
      <TextField label="Desabilitado" value="Não editável" disabled />
      <TextField label="Senha" defaultValue="segredo" secureTextEntry />
    </Section>
  );
}

function noop() {}

const styles = StyleSheet.create({
  content: {
    gap: spacing[40],
  },
  section: {
    gap: spacing[16],
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing[12],
  },
  swatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
  },
  swatch: {
    width: sizes.iconLarge,
    height: sizes.iconLarge,
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.roundedSmall,
    borderCurve: 'continuous',
  },
  surface: {
    padding: spacing[20],
  },
});
