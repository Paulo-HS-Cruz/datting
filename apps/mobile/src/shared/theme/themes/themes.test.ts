import { darkTheme } from '@/shared/theme/themes/dark';
import { lightTheme } from '@/shared/theme/themes/light';
import type { SemanticColors } from '@/shared/theme/types';

type ColorName = keyof SemanticColors;

const BACKGROUNDS: ColorName[] = ['background', 'surface', 'surfaceElevated'];

// Text needs 4.5:1 (WCAG 2.2, 1.4.3). Control outlines and focus need 3:1 (1.4.11).
const TEXT_ON_BACKGROUNDS: ColorName[] = [
  'textPrimary',
  'textSecondary',
  'textMuted',
  'primary',
  'success',
  'warning',
  'error',
  'info',
];
const TEXT_ON_FILLS: [text: ColorName, fill: ColorName][] = [
  ['primaryForeground', 'primary'],
  ['secondaryForeground', 'secondary'],
  ['textMuted', 'disabled'],
];
const OUTLINES: ColorName[] = ['border', 'focus'];

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [darker, lighter] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (lighter + 0.05) / (darker + 0.05);
}

const onEveryBackground = (names: ColorName[]) =>
  names.flatMap((name) => BACKGROUNDS.map((background) => [name, background] as const));

describe('contrast calculation', () => {
  it('matches the WCAG reference values', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21);
    expect(contrast('#FFFFFF', '#FFFFFF')).toBeCloseTo(1);
    expect(contrast('#777777', '#FFFFFF')).toBeCloseTo(4.48, 2);
  });
});

describe.each([lightTheme, darkTheme])('$name theme', ({ colors }) => {
  it.each([...onEveryBackground(TEXT_ON_BACKGROUNDS), ...TEXT_ON_FILLS])(
    'keeps %s readable on %s',
    (text, background) => {
      expect(contrast(colors[text], colors[background])).toBeGreaterThanOrEqual(4.5);
    },
  );

  it.each(onEveryBackground(OUTLINES))('keeps %s visible on %s', (outline, background) => {
    expect(contrast(colors[outline], colors[background])).toBeGreaterThanOrEqual(3);
  });
});
