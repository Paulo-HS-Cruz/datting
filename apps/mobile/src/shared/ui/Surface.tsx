import { StyleSheet, View, type ViewProps } from 'react-native';

import { borderRadius } from '@/shared/theme/tokens/borders';
import { useTheme } from '@/shared/theme/useTheme';

export type SurfaceProps = ViewProps & {
  /** Lifts the surface above its surroundings. */
  elevated?: boolean;
};

/** A plain area that stands out from the screen background. */
export function Surface({ elevated = false, style, ...props }: SurfaceProps) {
  const { colors, elevation } = useTheme();

  return (
    <View
      {...props}
      style={[
        styles.container,
        elevated
          ? { backgroundColor: colors.surfaceElevated, boxShadow: elevation.raised }
          : { backgroundColor: colors.surface },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.roundedLarge,
    borderCurve: 'continuous',
  },
});
