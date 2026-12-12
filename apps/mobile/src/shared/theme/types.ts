export type ThemeName = 'light' | 'dark';

/** Every theme defines all of these roles, so switching themes never leaves a color missing. */
export type SemanticColors = {
  background: string;
  surface: string;
  surfaceElevated: string;

  primary: string;
  primaryForeground: string;
  secondary: string;
  secondaryForeground: string;

  textPrimary: string;
  textSecondary: string;
  textMuted: string;

  /** Outline of interactive elements: at least 3:1 against every background. */
  border: string;
  /** Decorative separation only. It is too subtle to carry meaning. */
  divider: string;

  success: string;
  warning: string;
  error: string;
  info: string;

  /** Fill of a disabled control. Its text uses `textMuted`. */
  disabled: string;
  focus: string;
};

/** The colors meant for text. The others do not guarantee enough contrast. */
export type TextColorName = Extract<
  keyof SemanticColors,
  | 'textPrimary'
  | 'textSecondary'
  | 'textMuted'
  | 'primary'
  | 'primaryForeground'
  | 'secondaryForeground'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
>;

export type Theme = {
  name: ThemeName;
  colors: SemanticColors;
  /** `boxShadow` values, which Android, iOS and web render alike. */
  elevation: { raised: string };
};
