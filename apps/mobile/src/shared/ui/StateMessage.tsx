import { StyleSheet, View, type ViewProps } from 'react-native';

import { spacing } from '@/shared/theme/tokens/spacing';
import type { TextColorName } from '@/shared/theme/types';

import { AppText } from './AppText';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';

export type StateMessageContent = {
  title: string;
  description?: string;
  action?: { label: string; onPress: () => void };
};

type StateMessageProps = StateMessageContent &
  Pick<ViewProps, 'role' | 'aria-live'> & {
    icon: IconName;
    iconColor: TextColorName;
  };

/** The layout that `EmptyState` and `ErrorState` share. Screens use those two instead. */
export function StateMessage({
  title,
  description,
  action,
  icon,
  iconColor,
  ...props
}: StateMessageProps) {
  return (
    <View {...props} style={styles.container}>
      <Icon name={icon} color={iconColor} size="iconLarge" />
      <View style={styles.texts}>
        <AppText variant="heading3" align="center">
          {title}
        </AppText>
        {description ? (
          <AppText color="textSecondary" align="center">
            {description}
          </AppText>
        ) : null}
      </View>
      {action ? <Button variant="outline" label={action.label} onPress={action.onPress} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing[20],
    padding: spacing[24],
  },
  texts: {
    gap: spacing[8],
  },
});
