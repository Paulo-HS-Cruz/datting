import { render, screen } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { LoadingState } from '@/shared/ui/LoadingState';

describe('LoadingState', () => {
  it('says what is loading', async () => {
    await render(<LoadingState message="Carregando lugares…" />, { wrapper: ThemeProvider });

    expect(screen.getByText('Carregando lugares…')).toBeOnTheScreen();
  });
});
