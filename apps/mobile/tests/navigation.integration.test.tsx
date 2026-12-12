import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

// Renders the real routes from `app/`. Tests cannot live there: Expo Router treats its files as routes.
const APP_DIR = './app';

describe('app navigation', () => {
  it('starts on the first tab', async () => {
    await renderRouter(APP_DIR);

    expect(screen).toHavePathname('/');
    expect(screen.getByRole('heading', { name: 'Tab One' })).toBeOnTheScreen();
  });

  it('switches to the second tab when its button is pressed', async () => {
    const user = userEvent.setup();
    await renderRouter(APP_DIR);

    // Queried by text because the role differs: `button` on iOS, `tab` on Android.
    await user.press(screen.getByText('Tab Two'));

    expect(screen).toHavePathname('/two');
    expect(screen.getByRole('heading', { name: 'Tab Two' })).toBeOnTheScreen();
  });

  it('opens the modal from the information button in the header', async () => {
    const user = userEvent.setup();
    await renderRouter(APP_DIR);

    await user.press(screen.getByRole('link', { name: 'Information' }));

    expect(screen).toHavePathname('/modal');
  });

  it('leads back home from an unknown URL', async () => {
    const user = userEvent.setup();
    await renderRouter(APP_DIR, { initialUrl: '/unknown' });
    expect(screen.getByText("This screen doesn't exist.")).toBeOnTheScreen();

    await user.press(screen.getByRole('link', { name: 'Go to home screen!' }));

    expect(screen).toHavePathname('/');
  });
});
