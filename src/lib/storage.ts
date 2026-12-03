import type { Decisions } from './decisions';

export const STORAGE_KEY = 'konicek.decisions';

/** localStorage, or undefined where the browser forbids touching it. */
export function browserStorage(): Storage | undefined {
  try {
    return globalThis.localStorage;
  } catch {
    return undefined;
  }
}

/** Saved decisions. Missing or damaged data means a fresh start, never a crash. */
export function loadDecisions(
  storage: Pick<Storage, 'getItem'> | undefined,
): Decisions {
  try {
    const data: unknown = JSON.parse(storage?.getItem(STORAGE_KEY) ?? '{}');
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      return {};
    }
    return Object.fromEntries(
      Object.entries(data).filter(
        ([, value]) => value === 'like' || value === 'pass',
      ),
    );
  } catch {
    return {};
  }
}

export function saveDecisions(
  storage: Pick<Storage, 'setItem'> | undefined,
  decisions: Decisions,
): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(decisions));
  } catch {
    // Full or blocked storage: the app keeps working, it just forgets on reload.
  }
}
