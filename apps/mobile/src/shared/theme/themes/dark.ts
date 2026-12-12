import { palette } from '../tokens/colors';
import type { Theme } from '../types';

export const darkTheme: Theme = {
  name: 'dark',
  colors: {
    // Higher surfaces get lighter, because shadows barely show on a dark background.
    background: palette.charcoalDeep,
    surface: palette.charcoal,
    surfaceElevated: palette.charcoalRaised,

    primary: palette.terracottaLight,
    primaryForeground: palette.charcoal,
    secondary: palette.brown,
    secondaryForeground: palette.cream,

    textPrimary: palette.cream,
    textSecondary: palette.sandSoft,
    textMuted: palette.sandMuted,

    border: palette.sandDim,
    divider: palette.brownDeep,

    success: palette.greenLight,
    warning: palette.amberLight,
    error: palette.redLight,
    info: palette.blueLight,

    disabled: palette.brownDeep,
    focus: palette.terracottaLight,
  },
  elevation: { raised: '0 8px 24px rgba(0, 0, 0, 0.32)' },
};
