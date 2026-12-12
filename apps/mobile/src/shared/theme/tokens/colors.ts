/**
 * Raw color values. Components never import them: they read semantic colors from `useTheme()`.
 * Only the themes decide which raw value plays each role.
 */
export const palette = {
  // Brand identity.
  charcoal: '#25211F',
  cream: '#F5EFE8',
  terracotta: '#A86F63',
  sand: '#B5A18A',
  white: '#FFFFFF',
  deepTerracotta: '#805046',

  // Support tones, derived from the brand hues where the six colors above lack contrast.
  terracottaLight: '#D9A598',
  sandPale: '#E3D9CC',
  sandSoft: '#CFC3B7',
  sandMuted: '#B0A295',
  sandDim: '#94857A',
  sandDeep: '#8C7B69',
  brownSoft: '#695D55',
  brown: '#51473F',
  brownDeep: '#403833',
  charcoalRaised: '#322C29',
  charcoalDeep: '#191614',

  // Feedback tones: the dark one is for light backgrounds, the light one for dark backgrounds.
  green: '#3D6B4F',
  greenLight: '#93C2A3',
  amber: '#855A14',
  amberLight: '#E2B366',
  red: '#B3261E',
  redLight: '#FF9384',
  blue: '#3A607F',
  blueLight: '#9DC1DE',
} as const;
