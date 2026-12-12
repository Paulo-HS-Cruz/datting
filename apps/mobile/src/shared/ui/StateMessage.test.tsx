import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { EmptyState } from '@/shared/ui/EmptyState';
import { ErrorState } from '@/shared/ui/ErrorState';

describe.each([
  ['EmptyState', EmptyState],
  ['ErrorState', ErrorState],
])('%s', (_name, State) => {
  it('shows the title and the description, without an action by default', async () => {
    await render(<State title="Título" description="Descrição" />, { wrapper: ThemeProvider });

    expect(screen.getByRole('heading', { name: 'Título' })).toBeOnTheScreen();
    expect(screen.getByText('Descrição')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  });

  it('runs the optional action when its button is pressed', async () => {
    const onPress = jest.fn();
    const user = userEvent.setup();
    await render(<State title="Título" action={{ label: 'Tentar de novo', onPress }} />, {
      wrapper: ThemeProvider,
    });

    await user.press(screen.getByRole('button', { name: 'Tentar de novo' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
