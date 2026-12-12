import { StyleSheet, View } from 'react-native';

import { borderWidth } from '@/shared/theme/tokens/borders';
import { useTheme } from '@/shared/theme/useTheme';

export function Divider() {
  const { colors } = useTheme();

  return <View role="separator" style={[styles.line, { backgroundColor: colors.divider }]} />;
}

const styles = StyleSheet.create({
  line: {
    height: borderWidth.thin,
    alignSelf: 'stretch',
  },
});
