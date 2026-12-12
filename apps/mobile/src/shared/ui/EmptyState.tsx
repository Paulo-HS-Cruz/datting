import type { IconName } from './Icon';
import { StateMessage, type StateMessageContent } from './StateMessage';

type EmptyStateProps = StateMessageContent & { icon?: IconName };

const DEFAULT_ICON = { ios: 'tray', android: 'inbox', web: 'inbox' } as const;

/** Nothing to show, and nothing went wrong. Use `action` when the person can change that. */
export function EmptyState({ icon = DEFAULT_ICON, ...content }: EmptyStateProps) {
  return <StateMessage {...content} icon={icon} iconColor="textMuted" />;
}
