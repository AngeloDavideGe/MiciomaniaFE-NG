import { getLocalStorage, setLocalStorage } from './storage.function';

export type ThemeMode = 'dark' | 'light';

export function setTheme(keyStorage: string, theme?: ThemeMode): ThemeMode {
  const savedTheme = theme || getLocalStorage<ThemeMode>(keyStorage, 'dark');

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  if (typeof localStorage !== 'undefined') {
    setLocalStorage(keyStorage, savedTheme);
  }

  return savedTheme;
}
