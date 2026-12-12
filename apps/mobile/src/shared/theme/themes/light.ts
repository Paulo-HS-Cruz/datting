import { palette } from '../tokens/colors';
import type { Theme } from '../types';

export const lightTheme: Theme = {
  name: 'light',
  colors: {
    background: palette.cream,
    surface: palette.white,
    surfaceElevated: palette.white,

    // Terracotta has only 3.6:1 against cream, so text and buttons use the deep tone.
    primary: palette.deepTerracotta,
    primaryForeground: palette.white,
    secondary: palette.sand,
    secondaryForeground: palette.charcoal,

    textPrimary: palette.charcoal,
    textSecondary: palette.brown,
    textMuted: palette.brownSoft,

    border: palette.sandDeep,
    divider: palette.sandPale,

    success: palette.green,
    warning: palette.amber,
    error: palette.red,
    info: palette.blue,

    disabled: palette.sandPale,
    focus: palette.terracotta,
  },
  elevation: { raised: '0 1px 2px rgba(37, 33, 31, 0.06), 0 8px 24px rgba(37, 33, 31, 0.08)' },
};
