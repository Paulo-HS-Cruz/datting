import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { Button } from '@/shared/ui/Button';

describe('Button', () => {
  it('runs its action when pressed', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<Button label="Continuar" onPress={onPress} />, { wrapper: ThemeProvider });

    const button = screen.getByRole('button', { name: 'Continuar' });
    expect(button).toBeEnabled();
    expect(button).not.toBeBusy();
    await user.press(button);

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses and reports its state while disabled', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<Button label="Continuar" disabled onPress={onPress} />, {
      wrapper: ThemeProvider,
    });

    const button = screen.getByRole('button', { name: 'Continuar' });
    expect(button).toBeDisabled();
    await user.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });

  it('ignores presses but keeps its name while loading', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<Button label="Continuar" loading onPress={onPress} />, {
      wrapper: ThemeProvider,
    });

    const button = screen.getByRole('button', { name: 'Continuar' });
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
    await user.press(button);

    expect(onPress).not.toHaveBeenCalled();
  });
});
