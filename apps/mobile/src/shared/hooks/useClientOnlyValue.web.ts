import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// The server snapshot is used during server rendering and hydration, meaning
// we can use this to determine if we're on the server or not.
export function useClientOnlyValue<S, C>(server: S, client: C): S | C {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return isClient ? client : server;
}
