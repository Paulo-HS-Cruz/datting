import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { spacing } from '@/shared/theme/tokens/spacing';
import { useTheme } from '@/shared/theme/useTheme';

import { AppText } from './AppText';

type LoadingStateProps = {
  /** Says what is loading, because the spinner alone means nothing to a screen reader. */
  message: string;
};

export function LoadingState({ message }: LoadingStateProps) {
  const { colors } = useTheme();

  return (
    <View role="status" aria-live="polite" style={styles.container}>
      <ActivityIndicator aria-hidden size="large" color={colors.primary} />
      <AppText color="textSecondary" align="center">
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing[16],
    padding: spacing[24],
  },
});
