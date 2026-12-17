'use client';

import { useSyncExternalStore } from 'react';

/** Light / dark state of the first page, switched by pulling the lamp cord. Shared by the hero and the top bar. */
export type HeroTheme = 'light' | 'dark';

let theme: HeroTheme = 'light';
const listeners = new Set<() => void>();

export function toggleHeroTheme() {
  theme = theme === 'light' ? 'dark' : 'light';
  listeners.forEach((l) => l());
}

export function useHeroTheme(): HeroTheme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => {
        listeners.delete(cb);
      };
    },
    () => theme,
    () => 'light'
  );
}
