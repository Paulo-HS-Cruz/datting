import { render, renderHook, screen } from '@testing-library/react-native';
import * as ReactNative from 'react-native';

import { Text, useThemeColor } from '@/shared/components/Themed';
import Colors from '@/shared/constants/Colors';

function setDeviceColorScheme(scheme: 'light' | 'dark') {
  jest.spyOn(ReactNative, 'useColorScheme').mockReturnValue(scheme);
}

describe('useThemeColor', () => {
  it.each(['light', 'dark'] as const)(
    'returns the palette color on a %s device',
    async (scheme) => {
      setDeviceColorScheme(scheme);

      const { result } = await renderHook(() => useThemeColor({}, 'background'));

      expect(result.current).toBe(Colors[scheme].background);
    },
  );

  it('prefers the color passed for the active theme', async () => {
    setDeviceColorScheme('dark');

    const { result } = await renderHook(() =>
      useThemeColor({ light: 'red', dark: 'blue' }, 'background'),
    );

    expect(result.current).toBe('blue');
  });

  it('falls back to the palette when only the other theme has a color', async () => {
    setDeviceColorScheme('dark');

    const { result } = await renderHook(() => useThemeColor({ light: 'red' }, 'background'));

    expect(result.current).toBe(Colors.dark.background);
  });
});

describe('Text', () => {
  it('shows its content in the theme text color', async () => {
    setDeviceColorScheme('dark');

    await render(<Text>Hello</Text>);

    expect(screen.getByText('Hello')).toHaveStyle({ color: Colors.dark.text });
  });

  it('lets an explicit style override the theme color', async () => {
    await render(<Text style={{ color: 'green' }}>Hello</Text>);

    expect(screen.getByText('Hello')).toHaveStyle({ color: 'green' });
  });
});
