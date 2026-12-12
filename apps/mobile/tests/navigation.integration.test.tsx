import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';

// Renders the real routes from `app/`. Tests cannot live there: Expo Router treats its files as routes.
const APP_DIR = './app';

const CATALOG_LINK = { name: 'Abrir catálogo (só em desenvolvimento)' };

describe('app navigation', () => {
  it('starts on the welcome screen', async () => {
    await renderRouter(APP_DIR);

    expect(screen).toHavePathname('/welcome');
    expect(
      screen.getByRole('heading', { name: 'Bons encontros começam juntos.' }),
    ).toBeOnTheScreen();
    expect(
      screen.getByText('Descubram experiências que combinam com vocês dois.'),
    ).toBeOnTheScreen();
  });

  it('leads back to the start from an unknown URL', async () => {
    const user = userEvent.setup();
    await renderRouter(APP_DIR, { initialUrl: '/unknown' });
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeOnTheScreen();

    await user.press(screen.getByRole('link', { name: 'Voltar ao início' }));

    expect(screen).toHavePathname('/welcome');
  });
});

describe('design system catalog', () => {
  it('opens from the welcome screen in development', async () => {
    const user = userEvent.setup();
    await renderRouter(APP_DIR);

    await user.press(screen.getByRole('link', CATALOG_LINK));

    expect(screen).toHavePathname('/design-system');
    expect(await screen.findByRole('heading', { name: 'Cores semânticas' })).toBeOnTheScreen();
  });

  describe('in production', () => {
    beforeEach(() => {
      Object.assign(globalThis, { __DEV__: false });
    });

    afterEach(() => {
      Object.assign(globalThis, { __DEV__: true });
    });

    it('has no link on the welcome screen', async () => {
      await renderRouter(APP_DIR);

      expect(screen).toHavePathname('/welcome');
      expect(screen.queryByRole('link', CATALOG_LINK)).not.toBeOnTheScreen();
    });

    it('sends its URL to the welcome screen', async () => {
      await renderRouter(APP_DIR, { initialUrl: '/design-system' });

      expect(screen).toHavePathname('/welcome');
      expect(screen.queryByRole('heading', { name: 'Cores semânticas' })).not.toBeOnTheScreen();
    });
  });
});
