import {
  Pressable,
  type PressableProps,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';

import { borderRadius, borderWidth } from '@/shared/theme/tokens/borders';
import { opacity } from '@/shared/theme/tokens/opacity';
import { sizes } from '@/shared/theme/tokens/sizes';
import { useTheme } from '@/shared/theme/useTheme';

import { Icon, type IconName } from './Icon';

export type IconButtonProps = Omit<
  PressableProps,
  'children' | 'style' | 'accessibilityLabel' | 'aria-label'
> & {
  icon: IconName;
  /** Required: without text, this is the only description of the action. */
  accessibilityLabel: string;
  style?: StyleProp<ViewStyle>;
};

export function IconButton({ icon, accessibilityLabel, style, ...props }: IconButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      role="button"
      {...props}
      aria-label={accessibilityLabel}
      style={({ pressed }) => [
        styles.container,
        { outlineColor: colors.focus },
        pressed && styles.pressed,
        style,
      ]}
    >
      <Icon name={icon} color={props.disabled ? 'textMuted' : 'primary'} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: sizes.touchTarget,
    height: sizes.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.roundedFull,
    outlineOffset: borderWidth.thick,
  },
  pressed: {
    opacity: opacity.pressed,
  },
});
