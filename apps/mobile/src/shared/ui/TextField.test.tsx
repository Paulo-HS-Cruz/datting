import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '@/shared/theme/ThemeProvider';
import { TextField } from '@/shared/ui/TextField';

describe('TextField', () => {
  it('shows its label and uses it as the accessible name of the input', async () => {
    await render(<TextField label="Cidade" placeholder="Ex.: Recife" />, {
      wrapper: ThemeProvider,
    });

    expect(screen.getByText('Cidade')).toBeOnTheScreen();
    expect(screen.getByLabelText('Cidade')).toBe(screen.getByPlaceholderText('Ex.: Recife'));
  });

  it('reports what the person types', async () => {
    const onChangeText = jest.fn();
    const user = userEvent.setup();
    await render(<TextField label="Cidade" onChangeText={onChangeText} />, {
      wrapper: ThemeProvider,
    });

    await user.type(screen.getByLabelText('Cidade'), 'Rio');

    expect(onChangeText).toHaveBeenLastCalledWith('Rio');
  });

  it('shows the helper text and gives it to screen readers', async () => {
    await render(<TextField label="Cidade" helperText="Onde vocês moram" />, {
      wrapper: ThemeProvider,
    });

    expect(screen.getByText('Onde vocês moram')).toBeOnTheScreen();
    expect(screen.getByLabelText('Cidade')).toHaveProp('accessibilityHint', 'Onde vocês moram');
  });

  it('replaces the helper text with the error message', async () => {
    await render(
      <TextField label="Cidade" helperText="Onde vocês moram" errorMessage="Informe a cidade" />,
      { wrapper: ThemeProvider },
    );

    expect(screen.getByText('Informe a cidade')).toBeOnTheScreen();
    expect(screen.queryByText('Onde vocês moram')).not.toBeOnTheScreen();
    expect(screen.getByLabelText('Cidade')).toHaveProp('accessibilityHint', 'Informe a cidade');
  });

  it('does not accept text while disabled', async () => {
    const onChangeText = jest.fn();
    const user = userEvent.setup();
    await render(<TextField label="Cidade" disabled onChangeText={onChangeText} />, {
      wrapper: ThemeProvider,
    });

    const input = screen.getByLabelText('Cidade');
    expect(input).toBeDisabled();
    await user.type(input, 'Rio');

    expect(onChangeText).not.toHaveBeenCalled();
  });

  it('still calls the focus and blur handlers it receives', async () => {
    const onFocus = jest.fn();
    const onBlur = jest.fn();
    const user = userEvent.setup();
    await render(<TextField label="Cidade" onFocus={onFocus} onBlur={onBlur} />, {
      wrapper: ThemeProvider,
    });

    await user.type(screen.getByLabelText('Cidade'), 'Rio');

    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(onBlur).toHaveBeenCalledTimes(1);
  });
});
