export const borderWidth = {
  thin: 1,
  /** Marks focus and errors, so the state does not depend on color alone. */
  thick: 2,
} as const;

/** Pair every value except `roundedFull` with `borderCurve: 'continuous'`. */
export const borderRadius = {
  roundedSmall: 8,
  roundedMedium: 12,
  roundedLarge: 20,
  roundedFull: 9999,
} as const;
