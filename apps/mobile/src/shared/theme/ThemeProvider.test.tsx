import { act, render, renderHook, screen } from '@testing-library/react-native';
import { Appearance, Text } from 'react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { darkTheme } from '@/shared/theme/themes/dark';
import { lightTheme } from '@/shared/theme/themes/light';
import { useTheme } from '@/shared/theme/useTheme';

type Preference = ReturnType<typeof Appearance.getColorScheme>;

function setDevicePreference(preference: Preference) {
  return jest.spyOn(Appearance, 'getColorScheme').mockReturnValue(preference);
}

function ThemeName() {
  return <Text>{useTheme().name}</Text>;
}

describe('ThemeProvider', () => {
  it.each([
    ['light', lightTheme],
    ['dark', darkTheme],
  ] as const)('uses the %s theme when the device prefers it', async (preference, theme) => {
    setDevicePreference(preference);

    const { result } = await renderHook(() => useTheme(), { wrapper: ThemeProvider });

    expect(result.current).toBe(theme);
  });

  it('uses the light theme when the device reports no preference', async () => {
    setDevicePreference(null);

    const { result } = await renderHook(() => useTheme(), { wrapper: ThemeProvider });

    expect(result.current).toBe(lightTheme);
  });

  it('follows the device when the preference changes while the app is open', async () => {
    let notify = () => {};
    jest.spyOn(Appearance, 'addChangeListener').mockImplementation((listener) => {
      notify = () => listener({ colorScheme: 'dark' });
      return { remove: () => {} };
    });
    const preference = setDevicePreference('light');
    await render(<ThemeName />, { wrapper: ThemeProvider });
    expect(screen.getByText('light')).toBeOnTheScreen();

    await act(() => {
      preference.mockReturnValue('dark');
      notify();
    });

    expect(screen.getByText('dark')).toBeOnTheScreen();
  });

  it('lets a forced theme win over the device preference', async () => {
    setDevicePreference('light');

    await render(
      <ThemeProvider name="dark">
        <ThemeName />
      </ThemeProvider>,
    );

    expect(screen.getByText('dark')).toBeOnTheScreen();
  });
});

describe('useTheme', () => {
  it('fails with a clear message outside the provider', async () => {
    // React also logs the error that this test expects.
    jest.spyOn(console, 'error').mockImplementation(() => {});

    await expect(renderHook(() => useTheme())).rejects.toThrow(
      'useTheme must be used inside <ThemeProvider>.',
    );
  });
});
