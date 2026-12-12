import { use } from 'react';

import { ThemeContext } from './ThemeProvider';
import type { Theme } from './types';

export function useTheme(): Theme {
  const theme = use(ThemeContext);

  if (!theme) {
    throw new Error('useTheme must be used inside <ThemeProvider>.');
  }

  return theme;
}
