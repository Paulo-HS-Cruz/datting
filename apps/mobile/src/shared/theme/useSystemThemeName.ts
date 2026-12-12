import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

import type { ThemeName } from './types';

function subscribe(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => subscription.remove();
}

// The device may report no preference. Light is the main identity, so it is the default.
const getThemeName = (): ThemeName => (Appearance.getColorScheme() === 'dark' ? 'dark' : 'light');

// The web server cannot know the preference. Using the same value while hydrating keeps the first
// browser render equal to the HTML. `useColorScheme` from React Native lacks this step.
const getServerThemeName = (): ThemeName => 'light';

export function useSystemThemeName(): ThemeName {
  return useSyncExternalStore(subscribe, getThemeName, getServerThemeName);
}
