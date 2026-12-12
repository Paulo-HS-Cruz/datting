import { render, screen, userEvent } from '@testing-library/react-native';
import * as WebBrowser from 'expo-web-browser';

import { ExternalLink } from '@/shared/components/ExternalLink';

// The in-app browser is native UI, so it is replaced at the module boundary.
jest.mock('expo-web-browser', () => ({ openBrowserAsync: jest.fn() }));

describe('ExternalLink', () => {
  it('opens the URL in the in-app browser when pressed', async () => {
    const user = userEvent.setup();
    await render(<ExternalLink href="https://expo.dev">Expo website</ExternalLink>);

    await user.press(screen.getByRole('link', { name: 'Expo website' }));

    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledTimes(1);
    expect(WebBrowser.openBrowserAsync).toHaveBeenCalledWith('https://expo.dev');
  });

  it('does not open the browser before it is pressed', async () => {
    await render(<ExternalLink href="https://expo.dev">Expo website</ExternalLink>);

    expect(WebBrowser.openBrowserAsync).not.toHaveBeenCalled();
  });
});
