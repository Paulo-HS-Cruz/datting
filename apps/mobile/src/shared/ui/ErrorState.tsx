import { StateMessage, type StateMessageContent } from './StateMessage';

const ICON = { ios: 'exclamationmark.triangle', android: 'warning', web: 'warning' } as const;

/** Something failed. Use `action` to offer a way out, such as trying again. */
export function ErrorState(content: StateMessageContent) {
  return (
    <StateMessage {...content} icon={ICON} iconColor="error" role="alert" aria-live="assertive" />
  );
}
