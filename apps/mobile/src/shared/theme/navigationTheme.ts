import { DarkTheme, DefaultTheme, type Theme as NavigationTheme } from 'expo-router';

import type { Theme } from './types';

/** Gives Expo Router the app colors, for the parts it draws itself, such as headers. */
export function toNavigationTheme({ name, colors }: Theme): NavigationTheme {
  const base = name === 'dark' ? DarkTheme : DefaultTheme;

  return {
    ...base,
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.background,
      text: colors.textPrimary,
      border: colors.divider,
      notification: colors.error,
    },
  };
}
