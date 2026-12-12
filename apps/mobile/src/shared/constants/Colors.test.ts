import Colors from '@/shared/constants/Colors';

describe('Colors', () => {
  it('defines the same color names for the light and dark themes', () => {
    expect(Object.keys(Colors.dark).sort()).toEqual(Object.keys(Colors.light).sort());
  });

  it.each(['light', 'dark'] as const)('keeps text distinct from the %s background', (theme) => {
    expect(Colors[theme].text).not.toBe(Colors[theme].background);
  });
});
