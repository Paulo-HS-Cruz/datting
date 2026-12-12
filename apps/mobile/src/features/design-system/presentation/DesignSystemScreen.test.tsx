import { render, screen, userEvent } from '@testing-library/react-native';

import { DesignSystemScreen } from '@/features/design-system/presentation/DesignSystemScreen';
import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { darkTheme } from '@/shared/theme/themes/dark';

describe('DesignSystemScreen', () => {
  it('previews the theme that is chosen', async () => {
    const user = userEvent.setup();
    await render(<DesignSystemScreen />, { wrapper: ThemeProvider });
    expect(screen.getByRole('radio', { name: 'Sistema' })).toBeChecked();
    expect(screen.queryByText(darkTheme.colors.background)).not.toBeOnTheScreen();

    await user.press(screen.getByRole('radio', { name: 'Escuro' }));

    expect(screen.getByRole('radio', { name: 'Escuro' })).toBeChecked();
    expect(screen.getByText(darkTheme.colors.background)).toBeOnTheScreen();
  });
});
