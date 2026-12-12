import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';

import { borderRadius, borderWidth } from '@/shared/theme/tokens/borders';
import { opacity } from '@/shared/theme/tokens/opacity';
import { sizes } from '@/shared/theme/tokens/sizes';
import { spacing } from '@/shared/theme/tokens/spacing';
import type { SemanticColors, TextColorName } from '@/shared/theme/types';
import { useTheme } from '@/shared/theme/useTheme';

import { AppText } from './AppText';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

type VariantColors = {
  text: TextColorName;
  fill?: keyof SemanticColors;
  border?: keyof SemanticColors;
};

const variants: Record<ButtonVariant, VariantColors> = {
  primary: { text: 'primaryForeground', fill: 'primary' },
  secondary: { text: 'secondaryForeground', fill: 'secondary' },
  outline: { text: 'primary', border: 'border' },
  ghost: { text: 'primary' },
};

export type ButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: ButtonVariant;
  /** Shows progress and ignores presses until it is false again. */
  loading?: boolean;
  /** For layout, such as margin or width. Colors come from `variant`. */
  style?: StyleProp<ViewStyle>;
};

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  ...props
}: ButtonProps) {
  const { colors } = useTheme();
  const { fill, border, text } = variants[variant];
  const textColor = disabled ? 'textMuted' : text;

  return (
    <Pressable
      role="button"
      {...props}
      disabled={disabled || loading}
      aria-busy={loading}
      style={({ pressed }) => [
        styles.container,
        {
          backgroundColor: fill && colors[disabled ? 'disabled' : fill],
          borderColor: border ? colors[disabled ? 'disabled' : border] : 'transparent',
          // The browser draws this outline only for keyboard focus.
          outlineColor: colors.focus,
        },
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? <ActivityIndicator aria-hidden color={colors[textColor]} /> : null}
      <AppText variant="button" color={textColor} align="center" style={styles.label}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: sizes.touchTarget,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
    paddingVertical: spacing[8],
    paddingHorizontal: spacing[24],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.roundedFull,
    outlineOffset: borderWidth.thick,
  },
  pressed: {
    opacity: opacity.pressed,
  },
  label: {
    flexShrink: 1,
  },
});
