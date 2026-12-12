import type { TextStyle } from 'react-native';

type TypographyStyle = Required<
  Pick<TextStyle, 'fontSize' | 'fontWeight' | 'lineHeight' | 'letterSpacing'>
>;

/**
 * No `fontFamily`: each platform uses its own system font.
 * Sizes grow with the font size chosen in the device settings.
 */
export const typography = {
  display: { fontSize: 40, fontWeight: '600', lineHeight: 48, letterSpacing: -0.8 },
  heading1: { fontSize: 32, fontWeight: '600', lineHeight: 40, letterSpacing: -0.5 },
  heading2: { fontSize: 24, fontWeight: '600', lineHeight: 32, letterSpacing: -0.2 },
  heading3: { fontSize: 20, fontWeight: '600', lineHeight: 28, letterSpacing: 0 },
  bodyLarge: { fontSize: 18, fontWeight: '400', lineHeight: 28, letterSpacing: 0 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24, letterSpacing: 0 },
  bodySmall: { fontSize: 14, fontWeight: '400', lineHeight: 20, letterSpacing: 0 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16, letterSpacing: 0.2 },
  label: { fontSize: 14, fontWeight: '500', lineHeight: 20, letterSpacing: 0.1 },
  button: { fontSize: 16, fontWeight: '600', lineHeight: 24, letterSpacing: 0 },
} as const satisfies Record<string, TypographyStyle>;

export type TypographyVariant = keyof typeof typography;
