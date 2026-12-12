import { render, screen } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { lightTheme } from '@/shared/theme/themes/light';
import { AppText } from '@/shared/ui/AppText';

describe('AppText', () => {
  it('uses the body style and the primary text color by default', async () => {
    await render(<AppText>Olá</AppText>, { wrapper: ThemeProvider });

    expect(screen.getByText('Olá')).toHaveStyle({
      fontSize: 16,
      color: lightTheme.colors.textPrimary,
    });
  });

  it('applies the variant, color and alignment it receives', async () => {
    await render(
      <AppText variant="caption" color="error" align="center">
        Olá
      </AppText>,
      { wrapper: ThemeProvider },
    );

    expect(screen.getByText('Olá')).toHaveStyle({
      fontSize: 12,
      color: lightTheme.colors.error,
      textAlign: 'center',
    });
  });

  it('announces heading variants as headings, and other variants as plain text', async () => {
    await render(
      <>
        <AppText variant="heading1">Título</AppText>
        <AppText variant="heading1" role="none">
          Marca
        </AppText>
        <AppText>Texto</AppText>
      </>,
      { wrapper: ThemeProvider },
    );

    expect(screen.getAllByRole('heading')).toEqual([screen.getByText('Título')]);
  });
});
