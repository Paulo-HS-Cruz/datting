import { StyleSheet } from 'react-native';

import { borderWidth } from '@/shared/theme/tokens/borders';
import { spacing } from '@/shared/theme/tokens/spacing';
import { useTheme } from '@/shared/theme/useTheme';

import { Surface, type SurfaceProps } from './Surface';

/** A surface with padding and an outline, for content that forms one unit. */
export function Card({ style, ...props }: SurfaceProps) {
  const { colors } = useTheme();

  return <Surface {...props} style={[styles.container, { borderColor: colors.divider }, style]} />;
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[8],
    padding: spacing[20],
    borderWidth: borderWidth.thin,
  },
});
