import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { IconButton } from '@/shared/ui/IconButton';

const ICON = { ios: 'heart', android: 'favorite', web: 'favorite' } as const;

describe('IconButton', () => {
  it('is announced by its label and runs its action when pressed', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<IconButton icon={ICON} accessibilityLabel="Favoritar" onPress={onPress} />, {
      wrapper: ThemeProvider,
    });

    await user.press(screen.getByRole('button', { name: 'Favoritar' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses while disabled', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(
      <IconButton icon={ICON} accessibilityLabel="Favoritar" disabled onPress={onPress} />,
      { wrapper: ThemeProvider },
    );

    const button = screen.getByRole('button', { name: 'Favoritar' });
    expect(button).toBeDisabled();
    await user.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });
});
