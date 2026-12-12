import { createContext, type ReactNode } from 'react';

import { darkTheme } from './themes/dark';
import { lightTheme } from './themes/light';
import type { Theme, ThemeName } from './types';
import { useSystemThemeName } from './useSystemThemeName';

const themes: Record<ThemeName, Theme> = { light: lightTheme, dark: darkTheme };

export const ThemeContext = createContext<Theme | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
  /** Forces a theme. Leave it out to follow the device. */
  name?: ThemeName;
};

export function ThemeProvider({ children, name }: ThemeProviderProps) {
  const systemName = useSystemThemeName();

  return <ThemeContext value={themes[name ?? systemName]}>{children}</ThemeContext>;
}
