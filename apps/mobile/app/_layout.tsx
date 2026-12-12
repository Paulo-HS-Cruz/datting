import { Stack, ThemeProvider as NavigationThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { toNavigationTheme } from '@/shared/theme/navigationTheme';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { useTheme } from '@/shared/theme/useTheme';

export {
  // Catch any errors thrown by the Layout component.
  ErrorBoundary,
} from 'expo-router';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootNavigator />
    </ThemeProvider>
  );
}

function RootNavigator() {
  const theme = useTheme();

  return (
    <NavigationThemeProvider value={toNavigationTheme(theme)}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        {/* The title names the back button that other screens show on iOS. */}
        <Stack.Screen name="(public)" options={{ title: 'Datting' }} />
        {/* `__DEV__` is false in production builds, where this route stops existing. */}
        <Stack.Protected guard={__DEV__} redirectTo="(public)">
          <Stack.Screen
            name="design-system"
            options={{ headerShown: true, title: 'Catálogo do Design System' }}
          />
        </Stack.Protected>
      </Stack>
      <StatusBar style="auto" />
    </NavigationThemeProvider>
  );
}
