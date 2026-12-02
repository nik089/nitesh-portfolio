import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * True in the browser, false during server render and hydration.
 * Use it for browser-only UI (portals, theme toggles) without a setState-in-effect.
 */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
