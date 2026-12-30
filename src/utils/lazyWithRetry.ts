import { lazy, type ComponentType } from 'react';

const RELOAD_KEY = '4fu-chunk-reload';

/**
 * Wraps React.lazy dynamic imports with a retry and a single session-guarded
 * reload fallback so stale Vite dev/preview module hashes or transient fetch
 * hiccups recover cleanly instead of producing a white screen.
 */
export function lazyWithRetry<T extends ComponentType<unknown>>(
  importer: () => Promise<{ default: T }>
) {
  return lazy(async () => {
    try {
      const mod = await importer();
      try {
        window.sessionStorage.removeItem(RELOAD_KEY);
      } catch {
        // Ignore restricted storage.
      }
      return mod;
    } catch (firstError) {
      // Retry once immediately in case of a transient network interruption.
      try {
        return await importer();
      } catch {
        // Guard against reload loops: allow at most one automatic hard reload per session.
        let alreadyReloaded = false;
        try {
          alreadyReloaded = window.sessionStorage.getItem(RELOAD_KEY) === '1';
          if (!alreadyReloaded) {
            window.sessionStorage.setItem(RELOAD_KEY, '1');
          }
        } catch {
          alreadyReloaded = true;
        }
        if (!alreadyReloaded && typeof window !== 'undefined') {
          window.location.reload();
          // Return a never-resolving promise while the browser navigates.
          return new Promise<{ default: T }>(() => {});
        }
        throw firstError;
      }
    }
  });
}
