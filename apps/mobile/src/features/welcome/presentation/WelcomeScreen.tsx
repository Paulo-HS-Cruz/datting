import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { borderRadius, borderWidth } from '@/shared/theme/tokens/borders';
import { spacing } from '@/shared/theme/tokens/spacing';
import { useTheme } from '@/shared/theme/useTheme';
import { AppText } from '@/shared/ui/AppText';
import { Button } from '@/shared/ui/Button';
import { Screen } from '@/shared/ui/Screen';

export function WelcomeScreen() {
  return (
    <Screen contentStyle={styles.content}>
      {/* The brand name looks like a heading, but the title below is the heading of the page. */}
      <AppText variant="heading3" color="primary" role="none">
        Datting
      </AppText>

      <MeetingCircles />

      <View style={styles.texts}>
        <AppText variant="heading1">Bons encontros começam juntos.</AppText>
        <AppText variant="bodyLarge" color="textSecondary">
          Descubram experiências que combinam com vocês dois.
        </AppText>
      </View>

      {__DEV__ ? (
        <Link href="/design-system" asChild>
          <Button variant="outline" label="Abrir catálogo (só em desenvolvimento)" />
        </Link>
      ) : null}
    </Screen>
  );
}

/** Two people, and what they have in common. Decorative. */
function MeetingCircles() {
  const { colors } = useTheme();

  return (
    <View aria-hidden style={styles.circles}>
      <View style={[styles.circle, { backgroundColor: colors.secondary }]} />
      <View style={[styles.circle, styles.secondCircle, { borderColor: colors.primary }]} />
    </View>
  );
}

const CIRCLE_SIZE = 2 * spacing[64];

const styles = StyleSheet.create({
  content: {
    justifyContent: 'space-between',
    gap: spacing[32],
  },
  texts: {
    gap: spacing[16],
  },
  circles: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: borderRadius.roundedFull,
  },
  secondCircle: {
    marginLeft: -spacing[48],
    borderWidth: borderWidth.thick,
  },
});
