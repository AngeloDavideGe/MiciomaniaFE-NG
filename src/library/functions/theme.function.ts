import { getLocalStorage, setLocalStorage } from './storage.function';

const THEME_STORAGE_KEY = 'miciomania-theme';

export type ThemeMode = 'dark' | 'light';

export function setTheme(theme?: ThemeMode): ThemeMode {
  const savedTheme = getLocalStorage<unknown>(THEME_STORAGE_KEY, 'dark');
  const activeTheme: ThemeMode =
    theme ?? (savedTheme === 'light' ? 'light' : 'dark');

  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', activeTheme);
  }

  if (typeof localStorage !== 'undefined') {
    setLocalStorage(THEME_STORAGE_KEY, activeTheme);
  }

  return activeTheme;
}
