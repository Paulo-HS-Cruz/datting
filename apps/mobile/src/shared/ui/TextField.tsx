import { type ComponentProps, useId, useState } from 'react';
import {
  Platform,
  type StyleProp,
  StyleSheet,
  TextInput,
  type TextInputProps,
  View,
  type ViewStyle,
} from 'react-native';

import { useClientOnlyValue } from '@/shared/hooks/useClientOnlyValue';
import { borderRadius, borderWidth } from '@/shared/theme/tokens/borders';
import { sizes } from '@/shared/theme/tokens/sizes';
import { spacing } from '@/shared/theme/tokens/spacing';
import { typography } from '@/shared/theme/tokens/typography';
import { useTheme } from '@/shared/theme/useTheme';

import { AppText } from './AppText';
import { Icon } from './Icon';

export type TextFieldProps = Omit<
  TextInputProps,
  'style' | 'editable' | 'accessibilityLabel' | 'aria-label' | 'accessibilityHint'
> &
  Pick<ComponentProps<typeof TextInput>, 'ref'> & {
    /** Shown above the field and announced as its name. */
    label: string;
    helperText?: string;
    /** Replaces the helper text and marks the field as invalid. */
    errorMessage?: string;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
  };

/** Shows the messages it receives. Deciding what is valid belongs to whoever uses the field. */
export function TextField({
  label,
  helperText,
  errorMessage,
  disabled = false,
  style,
  onFocus,
  onBlur,
  ...props
}: TextFieldProps) {
  const { colors } = useTheme();
  const [focused, setFocused] = useState(false);
  // The server and the browser generate different ids, so the id only exists after hydration.
  const messageId = useClientOnlyValue(undefined, useId());

  const hasError = Boolean(errorMessage);
  const message = errorMessage || helperText;
  const highlighted = hasError || focused;
  const borderColor = hasError ? colors.error : focused ? colors.focus : colors.border;

  // React Native has no `aria-invalid` or `aria-describedby`, and the web has no hint.
  const messageProps = Platform.select({
    web: {
      'aria-invalid': hasError,
      'aria-describedby': message ? messageId : undefined,
    },
    default: { accessibilityHint: message },
  });

  return (
    <View style={[styles.container, style]}>
      <AppText variant="label" color="textSecondary">
        {label}
      </AppText>
      <TextInput
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.primary}
        {...props}
        {...messageProps}
        aria-label={label}
        aria-disabled={disabled}
        editable={!disabled}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        style={[
          styles.input,
          highlighted && styles.highlighted,
          {
            color: disabled ? colors.textMuted : colors.textPrimary,
            backgroundColor: disabled ? colors.disabled : colors.surface,
            borderColor: disabled && !hasError ? colors.disabled : borderColor,
          },
        ]}
      />
      {/* Always rendered, because screen readers only announce changes inside a live region that already exists. */}
      <View aria-live="polite" id={messageId}>
        {message ? (
          <View style={styles.message}>
            {hasError ? <Icon name={ERROR_ICON} color="error" size="iconSmall" /> : null}
            <AppText
              variant="bodySmall"
              color={hasError ? 'error' : 'textMuted'}
              style={styles.messageText}
            >
              {message}
            </AppText>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const ERROR_ICON = { ios: 'exclamationmark.circle', android: 'error', web: 'error' } as const;

const styles = StyleSheet.create({
  container: {
    gap: spacing[4],
  },
  input: {
    minHeight: sizes.touchTarget,
    paddingVertical: spacing[12],
    paddingHorizontal: spacing[16],
    borderWidth: borderWidth.thin,
    borderRadius: borderRadius.roundedMedium,
    borderCurve: 'continuous',
    // No `lineHeight`: iOS misplaces the text of a single-line input that has one.
    fontSize: typography.body.fontSize,
    // The border already shows focus, so the browser outline would repeat it.
    outlineWidth: 0,
  },
  // The padding gives back what the border takes, so the field keeps its size.
  highlighted: {
    borderWidth: borderWidth.thick,
    paddingVertical: spacing[12] - (borderWidth.thick - borderWidth.thin),
    paddingHorizontal: spacing[16] - (borderWidth.thick - borderWidth.thin),
  },
  message: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[4],
  },
  messageText: {
    flexShrink: 1,
  },
});
