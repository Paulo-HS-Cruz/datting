import { Text, type TextProps } from 'react-native';

import { typography, type TypographyVariant } from '@/shared/theme/tokens/typography';
import type { TextColorName } from '@/shared/theme/types';
import { useTheme } from '@/shared/theme/useTheme';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
  color?: TextColorName;
  align?: 'left' | 'center' | 'right';
};

// `aria-level` only exists on the web, where it picks the tag from `h1` to `h3`.
const headingProps: Partial<Record<TypographyVariant, object>> = {
  display: { role: 'heading', 'aria-level': 1 },
  heading1: { role: 'heading', 'aria-level': 1 },
  heading2: { role: 'heading', 'aria-level': 2 },
  heading3: { role: 'heading', 'aria-level': 3 },
};

/** Display and heading variants are announced as headings. Pass another `role` to change that. */
export function AppText({
  variant = 'body',
  color = 'textPrimary',
  align,
  style,
  ...props
}: AppTextProps) {
  const { colors } = useTheme();

  return (
    <Text
      {...(props.role ? undefined : headingProps[variant])}
      {...props}
      style={[typography[variant], { color: colors[color], textAlign: align }, style]}
    />
  );
}
