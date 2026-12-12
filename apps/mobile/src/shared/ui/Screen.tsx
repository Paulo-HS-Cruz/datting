import { HeaderHeightContext } from 'expo-router/react-navigation';
import { type ReactNode, use } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type StyleProp,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { type Edge, SafeAreaView } from 'react-native-safe-area-context';

import { sizes } from '@/shared/theme/tokens/sizes';
import { spacing } from '@/shared/theme/tokens/spacing';
import { useTheme } from '@/shared/theme/useTheme';

type ScreenProps = {
  children: ReactNode;
  /** Layout of the content, such as `gap` or `justifyContent`. */
  contentStyle?: StyleProp<ViewStyle>;
};

const ALL_EDGES: Edge[] = ['top', 'right', 'bottom', 'left'];
const EDGES_BELOW_HEADER: Edge[] = ['right', 'bottom', 'left'];

/**
 * The frame of every screen: background, safe area, side spacing and a readable width.
 * It scrolls whenever the content does not fit, which large fonts can cause on any screen.
 */
export function Screen({ children, contentStyle }: ScreenProps) {
  const { colors } = useTheme();
  // Zero when the navigator shows no header, undefined outside a navigator.
  const headerHeight = use(HeaderHeightContext) ?? 0;

  return (
    <SafeAreaView
      edges={headerHeight > 0 ? EDGES_BELOW_HEADER : ALL_EDGES}
      style={[styles.fill, { backgroundColor: colors.background }]}
    >
      {/* Only Android needs it: the app draws behind the keyboard there. iOS adjusts the scroll view. */}
      <KeyboardAvoidingView
        behavior="padding"
        enabled={Platform.OS === 'android'}
        keyboardVerticalOffset={headerHeight}
        style={styles.fill}
      >
        <ScrollView
          automaticallyAdjustKeyboardInsets
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={[styles.content, contentStyle]}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: sizes.contentMaxWidth,
    alignSelf: 'center',
    padding: spacing[24],
  },
});
